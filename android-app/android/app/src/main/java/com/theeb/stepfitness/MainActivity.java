package com.theeb.stepfitness;

import android.content.ActivityNotFoundException;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.webkit.DownloadListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.activity.OnBackPressedCallback;
import androidx.core.content.FileProvider;
import com.getcapacitor.BridgeActivity;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.atomic.AtomicBoolean;

public class MainActivity extends BridgeActivity {

    private WebView activePrintWebView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        if (this.bridge != null && this.bridge.getWebView() != null) {
            WebView webView = this.bridge.getWebView();
            webView.addJavascriptInterface(new AndroidNativeBridge(), "AndroidNative");
            webView.setDownloadListener(new DownloadListener() {
                @Override
                public void onDownloadStart(String url, String userAgent, String contentDisposition, String mimetype, long contentLength) {
                    if (url != null && (url.startsWith("http://") || url.startsWith("https://"))) {
                        openUrlExternally(url);
                    }
                }
            });
        }

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView webView = getBridge() != null ? getBridge().getWebView() : null;
                if (webView == null) {
                    moveTaskToBack(true);
                    return;
                }
                webView.evaluateJavascript(
                    "(function(){ if (typeof window.__handleAndroidBack === 'function') { return window.__handleAndroidBack(); } return 'fallback'; })()",
                    value -> {
                        if ("\"handled\"".equals(value)) {
                            return;
                        }
                        if ("\"fallback\"".equals(value) && webView.canGoBack()) {
                            webView.goBack();
                            return;
                        }
                        moveTaskToBack(true);
                    }
                );
            }
        });
    }

    @Override
    public void onDestroy() {
        if (activePrintWebView != null) {
            activePrintWebView.destroy();
            activePrintWebView = null;
        }
        super.onDestroy();
    }

    private String sanitizeJobName(String jobName, String fallback) {
        if (jobName == null) return fallback;
        String trimmed = jobName.trim();
        return trimmed.isEmpty() ? fallback : trimmed;
    }

    private String sanitizeFileName(String fileName, String fallback) {
        String base = (fileName == null || fileName.trim().isEmpty()) ? fallback : fileName.trim();
        base = base.replaceAll("[^a-zA-Z0-9._-]", "_");
        if (!base.toLowerCase().endsWith(".csv")) {
            base = base + ".csv";
        }
        return base;
    }

    private boolean openUrlExternally(String url) {
        if (url == null) return false;
        String trimmed = url.trim();
        if (
            !(trimmed.startsWith("https://") ||
            trimmed.startsWith("http://") ||
            trimmed.startsWith("whatsapp://") ||
            trimmed.startsWith("tel:") ||
            trimmed.startsWith("mailto:"))
        ) {
            return false;
        }
        try {
            Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(trimmed));
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(intent);
            return true;
        } catch (ActivityNotFoundException | SecurityException e) {
            return false;
        }
    }

    private void startPrint(WebView targetWebView, String jobName) {
        if (targetWebView == null || isFinishing() || isDestroyed()) return;
        PrintManager printManager = (PrintManager) getSystemService(Context.PRINT_SERVICE);
        if (printManager == null) return;
        String safeJob = sanitizeJobName(jobName, "StepFitness");
        PrintDocumentAdapter printAdapter = targetWebView.createPrintDocumentAdapter(safeJob);
        PrintAttributes attributes = new PrintAttributes.Builder()
            .setMediaSize(PrintAttributes.MediaSize.ISO_A4)
            .build();
        printManager.print(safeJob, printAdapter, attributes);
    }

    public class AndroidNativeBridge {

        @JavascriptInterface
        public String getAppVersion() {
            try {
                PackageInfo info = getPackageManager().getPackageInfo(getPackageName(), 0);
                return info != null && info.versionName != null ? info.versionName : "1.2";
            } catch (Exception e) {
                return "1.2";
            }
        }

        @JavascriptInterface
        public void printPage(final String jobName) {
            runOnUiThread(() -> {
                WebView webView = getBridge() != null ? getBridge().getWebView() : null;
                startPrint(webView, jobName);
            });
        }

        @JavascriptInterface
        public void printHtml(final String html, final String jobName) {
            if (html == null || html.trim().isEmpty()) return;
            runOnUiThread(() -> {
                if (isFinishing() || isDestroyed()) return;
                if (activePrintWebView != null) {
                    activePrintWebView.destroy();
                    activePrintWebView = null;
                }
                final WebView printView = new WebView(MainActivity.this);
                activePrintWebView = printView;

                WebSettings settings = printView.getSettings();
                settings.setJavaScriptEnabled(false);
                settings.setDefaultTextEncodingName("UTF-8");
                settings.setDomStorageEnabled(false);
                settings.setAllowFileAccess(false);

                final AtomicBoolean printed = new AtomicBoolean(false);
                printView.setWebViewClient(new WebViewClient() {
                    @Override
                    public void onPageFinished(WebView view, String url) {
                        if (!printed.compareAndSet(false, true)) return;
                        view.postDelayed(() -> {
                            if (view == activePrintWebView) {
                                startPrint(view, jobName);
                            }
                        }, 150);
                    }
                });

                printView.loadDataWithBaseURL("https://localhost/", html, "text/html", "UTF-8", null);
            });
        }

        @JavascriptInterface
        public String exportCsv(final String csvContent, final String fileName) {
            try {
                String safeName = sanitizeFileName(fileName, "export.csv");
                String normalized = csvContent == null ? "" : csvContent;
                if (!normalized.startsWith("\uFEFF")) {
                    normalized = "\uFEFF" + normalized;
                }
                byte[] bytes = normalized.getBytes(StandardCharsets.UTF_8);

                boolean savedToDownloads = false;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentResolver resolver = getContentResolver();
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                    values.put(MediaStore.Downloads.MIME_TYPE, "text/csv");
                    values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/StepFitness");
                    Uri downloadUri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                    if (downloadUri != null) {
                        try (OutputStream out = resolver.openOutputStream(downloadUri)) {
                            if (out != null) {
                                out.write(bytes);
                                out.flush();
                                savedToDownloads = true;
                            }
                        }
                    }
                }

                File exportDir = new File(getCacheDir(), "exports");
                if (!exportDir.exists()) {
                    exportDir.mkdirs();
                }
                File cacheFile = new File(exportDir, safeName);
                try (FileOutputStream fos = new FileOutputStream(cacheFile)) {
                    fos.write(bytes);
                    fos.flush();
                }

                Uri contentUri = FileProvider.getUriForFile(
                    MainActivity.this,
                    getPackageName() + ".fileprovider",
                    cacheFile
                );

                final boolean finalSaved = savedToDownloads;
                runOnUiThread(() -> {
                    if (isFinishing() || isDestroyed()) return;
                    Intent shareIntent = new Intent(Intent.ACTION_SEND);
                    shareIntent.setType("text/csv");
                    shareIntent.putExtra(Intent.EXTRA_STREAM, contentUri);
                    shareIntent.putExtra(Intent.EXTRA_SUBJECT, safeName);
                    shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    Intent chooser = Intent.createChooser(shareIntent, safeName);
                    chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    startActivity(chooser);
                });

                return finalSaved ? "saved_and_shared" : "shared";
            } catch (Exception e) {
                return "error:" + (e.getMessage() != null ? e.getMessage() : "export_failed");
            }
        }

        @JavascriptInterface
        public boolean openExternalUrl(final String url) {
            return openUrlExternally(url);
        }
    }
}
