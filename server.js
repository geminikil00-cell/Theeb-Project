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

  const requestUrl = new URL(req.url || "/", "http://localhost");
  const pathname = requestUrl.pathname;

  // 1. GET /api/subscribers
  if (method === 'GET' && pathname === '/api/subscribers') {
      const q = requestUrl.searchParams.get('q') || '';
      const tenantId = requestUrl.searchParams.get('tenant_id') || 'default_gym';
      
      if (q.length < 2) {
          res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
          res.end(JSON.stringify([]));
          return;
      }
      
      const supabaseUrl = process.env.SUPABASE_URL;
      const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
      
      try {
          const subsRes = await fetch(`${supabaseUrl}/rest/v1/subscribers?select=id,name,phone,status,tenant_id&tenant_id=eq.${tenantId}&or=(name.ilike.*${encodeURIComponent(q)}*,phone.ilike.*${encodeURIComponent(q)}*)&limit=15`, {
              headers: {
                  'apikey': supabaseKey,
                  'Authorization': 'Bearer ' + supabaseKey
              }
          });
          if (!subsRes.ok) {
              const errText = await subsRes.text();
              throw new Error(`Supabase subscribers error: ${errText}`);
          }
          const subscribers = await subsRes.json();
          
          let subscriptions = [];
          if (subscribers.length > 0) {
              const subIdsQuery = subscribers.map(s => `subscriber_id.eq.${s.id}`).join(',');
              const subscriptionsRes = await fetch(`${supabaseUrl}/rest/v1/subscriptions?select=*&status=eq.فعال&tenant_id=eq.${tenantId}&or=(${subIdsQuery})`, {
                  headers: {
                      'apikey': supabaseKey,
                      'Authorization': 'Bearer ' + supabaseKey
                  }
              });
              if (subscriptionsRes.ok) {
                  subscriptions = await subscriptionsRes.json();
              }
          }
          
          const results = subscribers.map(subscriber => {
              const activeSubs = subscriptions.filter(sub => String(sub.subscriber_id) === String(subscriber.id));
              activeSubs.sort((a, b) => String(b.to_date || '').localeCompare(String(a.to_date || '')));
              const activeSub = activeSubs[0] || null;
              
              return {
                  id: subscriber.id,
                  name: subscriber.name,
                  phone: subscriber.phone,
                  status: subscriber.status,
                  has_active_subscription: !!activeSub,
                  subscription_details: activeSub ? {
                      id: activeSub.id,
                      membership_name: activeSub.membership_name,
                      membership_id: activeSub.membership_id,
                      from_date: activeSub.from_date,
                      to_date: activeSub.to_date,
                      total_visits: activeSub.total_visits,
                      remaining_visits: activeSub.remaining_visits,
                      used_visits: activeSub.used_visits
                  } : null
              };
          });
          
          res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
          res.end(JSON.stringify(results));
      } catch (err) {
          console.error("Error in GET /api/subscribers:", err);
          res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
          res.end(JSON.stringify({ error: err.message }));
      }
      return;
  }

  // 2. POST /api/checkin
  if (method === 'POST' && pathname === '/api/checkin') {
      let body = '';
      req.on('data', chunk => {
          body += chunk.toString();
      });
      req.on('end', async () => {
          try {
              const data = JSON.parse(body || '{}');
              const subscriberId = data.subscriberId;
              const tenantId = data.tenantId || 'default_gym';
              
              if (!subscriberId) {
                  res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
                  res.end(JSON.stringify({ error: "معرف المشترك مطلوب" }));
                  return;
              }
              
              const supabaseUrl = process.env.SUPABASE_URL;
              const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
              
              // Fetch Subscriber
              const subRes = await fetch(`${supabaseUrl}/rest/v1/subscribers?select=*&id=eq.${subscriberId}&tenant_id=eq.${tenantId}`, {
                  headers: {
                      'apikey': supabaseKey,
                      'Authorization': 'Bearer ' + supabaseKey
                  }
              });
              if (!subRes.ok) {
                  throw new Error(`Failed to fetch subscriber details`);
              }
              const subscribers = await subRes.json();
              if (subscribers.length === 0) {
                  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
                  res.end(JSON.stringify({ error: "المشترك غير موجود" }));
                  return;
              }
              const subscriber = subscribers[0];
              
              // Fetch Active Subscriptions
              const subsRes = await fetch(`${supabaseUrl}/rest/v1/subscriptions?select=*&subscriber_id=eq.${subscriberId}&status=eq.فعال&tenant_id=eq.${tenantId}`, {
                  headers: {
                      'apikey': supabaseKey,
                      'Authorization': 'Bearer ' + supabaseKey
                  }
              });
              if (!subsRes.ok) {
                  throw new Error(`Failed to fetch subscriptions`);
              }
              const subscriptions = await subsRes.json();
              
              const now = new Date();
              const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
              
              const activeSubs = subscriptions.filter(sub => {
                  if (!sub.from_date || !sub.to_date) return true;
                  const fromD = new Date(sub.from_date);
                  const toD = new Date(sub.to_date);
                  fromD.setHours(0,0,0,0);
                  toD.setHours(0,0,0,0);
                  
                  const graceEnd = new Date(toD.getTime());
                  graceEnd.setDate(graceEnd.getDate() + 1);
                  graceEnd.setHours(5,0,0,0);
                  
                  return today.getTime() >= fromD.getTime() && now.getTime() <= graceEnd.getTime();
              });
              
              if (activeSubs.length === 0) {
                  res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
                  res.end(JSON.stringify({ error: "لا يوجد اشتراك فعال لهذا المشترك" }));
                  return;
              }
              
              activeSubs.sort((a, b) => String(b.to_date || '').localeCompare(String(a.to_date || '')));
              const activeSub = activeSubs[0];
              
              const isVisitBased = (activeSub.total_visits != null && Number(activeSub.total_visits) > 0) || (activeSub.remaining_visits != null);
              if (isVisitBased) {
                  const totalVisits = Number(activeSub.total_visits || 0);
                  const remainingVisits = Number(activeSub.remaining_visits != null ? activeSub.remaining_visits : totalVisits);
                  if (remainingVisits <= 0) {
                      res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
                      res.end(JSON.stringify({ error: "لا يمكن تسجيل الدخول: لا توجد زيارات متبقية لهذا الاشتراك." }));
                      return;
                  }
                  
                  const nextRemaining = Math.max(remainingVisits - 1, 0);
                  const nextUsed = Math.max(Number(activeSub.used_visits || 0) + 1, 0);
                  
                  const updateRes = await fetch(`${supabaseUrl}/rest/v1/subscriptions?id=eq.${activeSub.id}&tenant_id=eq.${tenantId}`, {
                      method: 'PATCH',
                      headers: {
                          'apikey': supabaseKey,
                          'Authorization': 'Bearer ' + supabaseKey,
                          'Content-Type': 'application/json'
                      },
                      body: JSON.stringify({
                          remaining_visits: nextRemaining,
                          used_visits: nextUsed
                      })
                  });
                  if (!updateRes.ok) {
                      throw new Error(`Failed to update visits on subscription`);
                  }
              }
              
              const localNowStr = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().replace('T', ' ').substring(0, 19);
              const subDateStr = `(${activeSub.from_date} - ${activeSub.to_date})`;
              
              const checkinBody = {
                  name: subscriber.name,
                  date: localNowStr,
                  subDate: subDateStr,
                  membership: activeSub.membership_name || '',
                  status: 'فعال',
                  exit_date: '',
                  by: 'الفرع (النظام)',
                  added_by: 'الفرع (النظام)',
                  created_by: 'الفرع (النظام)',
                  tenant_id: tenantId
              };
              
              const checkinRes = await fetch(`${supabaseUrl}/rest/v1/checkins`, {
                  method: 'POST',
                  headers: {
                      'apikey': supabaseKey,
                      'Authorization': 'Bearer ' + supabaseKey,
                      'Content-Type': 'application/json',
                      'Prefer': 'return=representation'
                  },
                  body: JSON.stringify(checkinBody)
              });
              
              if (!checkinRes.ok) {
                  const errText = await checkinRes.text();
                  throw new Error(`Failed to create checkin: ${errText}`);
              }
              
              const createdCheckins = await checkinRes.json();
              
              res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
              res.end(JSON.stringify({ success: true, checkin: createdCheckins[0] || checkinBody }));
          } catch (err) {
              console.error("Error in POST /api/checkin:", err);
              res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
              res.end(JSON.stringify({ error: err.message }));
          }
      });
      return;
  }

  if (!['GET', 'HEAD'].includes(method)) {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
    return;
  }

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