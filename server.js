const http = require("node:http");
const fs = require("node:fs/promises");
const fsSync = require("node:fs");
const path = require("node:path");

const DIST_DIR = path.join(__dirname, "dist");
const PORT = Number(process.env.PORT) || 8080;

function parseDotEnv(filePath) {
  try {
    const raw = fsSync.readFileSync(filePath, "utf8");
    const lines = raw.split(/\r?\n/);
    const out = {};
    lines.forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return;
      const eq = trimmed.indexOf("=");
      if (eq === -1) return;
      const key = trimmed.slice(0, eq).trim();
      let value = trimmed.slice(eq + 1).trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      if (!(key in process.env)) process.env[key] = value;
      out[key] = value;
    });
    return out;
  } catch {
    return {};
  }
}

parseDotEnv(path.join(__dirname, ".env"));
parseDotEnv(path.join(__dirname, "..", ".env"));
parseDotEnv(path.join(DIST_DIR, ".env"));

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

  if (!['GET', 'HEAD'].includes(method)) {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
    return;
  }

  const requestUrl = new URL(req.url || "/", "http://localhost");

  if (requestUrl.pathname === "/env.js") {
    const publicEnv = {
      SUPABASE_URL: process.env.SUPABASE_URL || "",
      SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY || "",
      SUPABASE_TABLE_SUBSCRIBERS: process.env.SUPABASE_TABLE_SUBSCRIBERS || "subscribers",
      SUPABASE_TABLE_CHECKINS: process.env.SUPABASE_TABLE_CHECKINS || "checkins",
      SUPABASE_TABLE_MEMBERSHIPS: process.env.SUPABASE_TABLE_MEMBERSHIPS || "membership_types",
      SUPABASE_TABLE_EXPENSES: process.env.SUPABASE_TABLE_EXPENSES || "expenses",
      SUPABASE_TABLE_EMPLOYEES: process.env.SUPABASE_TABLE_EMPLOYEES || "employees",
      SUPABASE_TABLE_PAYMENTS: process.env.SUPABASE_TABLE_PAYMENTS || "payments",
      SUPABASE_TABLE_DEBTS: process.env.SUPABASE_TABLE_DEBTS || "debts",
      SUPABASE_TABLE_DEFINITIONS: process.env.SUPABASE_TABLE_DEFINITIONS || "definitions",
      SUPABASE_TABLE_SETTINGS: process.env.SUPABASE_TABLE_SETTINGS || "app_settings",
      SUPABASE_TABLE_USERS: process.env.SUPABASE_TABLE_USERS || "app_users",
      SUPABASE_TABLE_SYSTEM_CONFIG: process.env.SUPABASE_TABLE_SYSTEM_CONFIG || "system_config"
    };
    const payload = "window.__ENV__ = " + JSON.stringify(publicEnv) + ";";
    res.writeHead(200, { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-store" });
    res.end(payload);
    return;
  }

  if (requestUrl.pathname === "/favicon.ico") {
    res.writeHead(302, { Location: "/favicon.svg", "Cache-Control": "public, max-age=86400" });
    res.end();
    return;
  }

  const response = await readFileFromDist(requestUrl.pathname);
  res.writeHead(response.statusCode, { "Content-Type": response.contentType, "Cache-Control": "no-store" });
  res.end(method === "HEAD" ? undefined : response.body);
});

server.listen(PORT, () => {
  process.stdout.write(`Server listening on port ${PORT}\n`);
});