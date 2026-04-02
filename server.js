const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const DIST_DIR = path.join(__dirname, "dist");
const PORT = Number(process.env.PORT) || 8080;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function getSafePath(urlPath) {
  const normalizedPath = path.posix.normalize(urlPath).replace(/^(\.\.(\/|\\|$))+/, "");
  return normalizedPath === "/" ? "/index.html" : normalizedPath;
}

async function readFileFromDist(urlPath) {
  const safePath = getSafePath(urlPath);
  const filePath = path.join(DIST_DIR, safePath);
  const resolved = path.resolve(filePath);

  if (!resolved.startsWith(path.resolve(DIST_DIR))) {
    return { statusCode: 403, body: "Forbidden", contentType: "text/plain; charset=utf-8" };
  }

  try {
    const body = await fs.readFile(resolved);
    const ext = path.extname(resolved).toLowerCase();
    return {
      statusCode: 200,
      body,
      contentType: MIME_TYPES[ext] || "application/octet-stream",
    };
  } catch {
    if (safePath !== "/index.html") {
      try {
        const fallback = await fs.readFile(path.join(DIST_DIR, "index.html"));
        return {
          statusCode: 200,
          body: fallback,
          contentType: "text/html; charset=utf-8",
        };
      } catch {
        return {
          statusCode: 500,
          body: "Build output not found. Run `npm run build` first.",
          contentType: "text/plain; charset=utf-8",
        };
      }
    }

    return {
      statusCode: 500,
      body: "Build output not found. Run `npm run build` first.",
      contentType: "text/plain; charset=utf-8",
    };
  }
}

const server = http.createServer(async (req, res) => {
  const method = req.method;
  if (!method) {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bad Request");
    return;
  }

  if (!["GET", "HEAD"].includes(method)) {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
    return;
  }

  const requestUrl = new URL(req.url || "/", "http://localhost");
  const response = await readFileFromDist(requestUrl.pathname);
  res.writeHead(response.statusCode, { "Content-Type": response.contentType });
  res.end(method === "HEAD" ? undefined : response.body);
});

server.listen(PORT, () => {
  process.stdout.write(`Server listening on port ${PORT}\n`);
});
