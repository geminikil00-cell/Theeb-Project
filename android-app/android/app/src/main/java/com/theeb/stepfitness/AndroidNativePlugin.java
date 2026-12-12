package com.theeb.stepfitness;

import android.content.ActivityNotFoundException;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.view.View;
import android.view.ViewGroup;
import android.view.ViewParent;
import android.webkit.DownloadListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.FileProvider;
import com.getcapacitor.Plugin;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.atomic.AtomicBoolean;

@CapacitorPlugin(name = "AndroidNative")
public class AndroidNativePlugin extends Plugin {

    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private WebView activePrintWebView;

    @Override
    public void load() {
        WebView webView = getBridge() != null ? getBridge().getWebView() : null;
        if (webView != null) {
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
        super.load();
    }

    @Override
    protected void handleOnDestroy() {
        cleanupActivePrintWebView();
        super.handleOnDestroy();
    }

    private void cleanupActivePrintWebView() {
        if (activePrintWebView != null) {
            ViewParent parent = activePrintWebView.getParent();
            if (parent instanceof ViewGroup) {
                ((ViewGroup) parent).removeView(activePrintWebView);
            }
            activePrintWebView.stopLoading();
            activePrintWebView.destroy();
            activePrintWebView = null;
        }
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
        AppCompatActivity activity = getActivity();
        if (activity == null || url == null) return false;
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
            activity.startActivity(intent);
            return true;
        } catch (ActivityNotFoundException | SecurityException e) {
            return false;
        }
    }

    private void startPrint(WebView targetWebView, String jobName) {
        AppCompatActivity activity = getActivity();
        if (activity == null || targetWebView == null || activity.isFinishing() || activity.isDestroyed()) return;
        try {
            PrintManager printManager = (PrintManager) activity.getSystemService(Context.PRINT_SERVICE);
            if (printManager == null) {
                Toast.makeText(activity, "خدمة الطباعة غير متاحة على هذا الجهاز", Toast.LENGTH_SHORT).show();
                return;
            }
            String safeJob = sanitizeJobName(jobName, "StepFitness");
            PrintDocumentAdapter printAdapter = targetWebView.createPrintDocumentAdapter(safeJob);
            PrintAttributes attributes = new PrintAttributes.Builder()
                .setMediaSize(PrintAttributes.MediaSize.ISO_A4)
                .build();
            printManager.print(safeJob, printAdapter, attributes);
        } catch (Exception e) {
            Toast.makeText(activity, "تعذر فتح شاشة الطباعة", Toast.LENGTH_SHORT).show();
        }
    }

    public class AndroidNativeBridge {

        @JavascriptInterface
        public String getAppVersion() {
            try {
                AppCompatActivity activity = getActivity();
                if (activity == null) return "1.4";
                PackageInfo info = activity.getPackageManager().getPackageInfo(activity.getPackageName(), 0);
                return info != null && info.versionName != null ? info.versionName : "1.4";
            } catch (Exception e) {
                return "1.4";
            }
        }

        @JavascriptInterface
        public void printPage(final String jobName) {
            final AppCompatActivity activity = getActivity();
            if (activity == null) return;
            mainHandler.post(() -> {
                WebView webView = getBridge() != null ? getBridge().getWebView() : null;
                startPrint(webView, jobName);
            });
        }

        @JavascriptInterface
        public void printHtml(final String html, final String jobName) {
            final AppCompatActivity activity = getActivity();
            if (activity == null || html == null || html.trim().isEmpty()) return;
            mainHandler.post(() -> {
                if (activity.isFinishing() || activity.isDestroyed()) return;
                cleanupActivePrintWebView();

                final WebView printView = new WebView(activity);
                activePrintWebView = printView;

                // Attach as an invisible 1x1 view so Chromium layout/print engine runs reliably on all OEM WebViews
                printView.setVisibility(View.INVISIBLE);
                printView.setAlpha(0f);
                printView.setClickable(false);
                printView.setFocusable(false);
                View rootView = activity.findViewById(android.R.id.content);
                if (rootView instanceof ViewGroup) {
                    ((ViewGroup) rootView).addView(printView, new FrameLayout.LayoutParams(1, 1));
                }

                WebSettings settings = printView.getSettings();
                settings.setJavaScriptEnabled(false);
                settings.setDefaultTextEncodingName("UTF-8");
                settings.setDomStorageEnabled(false);
                settings.setAllowFileAccess(false);

                final AtomicBoolean printed = new AtomicBoolean(false);
                final Runnable triggerPrint = () -> {
                    if (printView != activePrintWebView) return;
                    if (!printed.compareAndSet(false, true)) return;
                    startPrint(printView, jobName);
                };

                printView.setWebViewClient(new WebViewClient() {
                    @Override
                    public void onPageFinished(WebView view, String url) {
                        mainHandler.postDelayed(triggerPrint, 200);
                    }
                });

                // Safety timeout in case external stylesheet fonts hang on slow connections
                mainHandler.postDelayed(triggerPrint, 2500);

                printView.loadDataWithBaseURL("https://localhost/", html, "text/html", "UTF-8", null);
            });
        }

        @JavascriptInterface
        public String exportCsv(final String csvContent, final String fileName) {
            AppCompatActivity activity = getActivity();
            if (activity == null) return "error:no_activity";
            try {
                String safeName = sanitizeFileName(fileName, "export.csv");
                String normalized = csvContent == null ? "" : csvContent;
                if (!normalized.startsWith("\uFEFF")) {
                    normalized = "\uFEFF" + normalized;
                }
                byte[] bytes = normalized.getBytes(StandardCharsets.UTF_8);

                boolean savedToDownloads = false;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentResolver resolver = activity.getContentResolver();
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

                File exportDir = new File(activity.getCacheDir(), "exports");
                if (!exportDir.exists()) {
                    exportDir.mkdirs();
                }
                File cacheFile = new File(exportDir, safeName);
                try (FileOutputStream fos = new FileOutputStream(cacheFile)) {
                    fos.write(bytes);
                    fos.flush();
                }

                Uri contentUri = FileProvider.getUriForFile(
                    activity,
                    activity.getPackageName() + ".fileprovider",
                    cacheFile
                );

                final boolean finalSaved = savedToDownloads;
                mainHandler.post(() -> {
                    if (activity.isFinishing() || activity.isDestroyed()) return;
                    Intent shareIntent = new Intent(Intent.ACTION_SEND);
                    shareIntent.setType("text/csv");
                    shareIntent.putExtra(Intent.EXTRA_STREAM, contentUri);
                    shareIntent.putExtra(Intent.EXTRA_SUBJECT, safeName);
                    shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    Intent chooser = Intent.createChooser(shareIntent, safeName);
                    chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    activity.startActivity(chooser);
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
