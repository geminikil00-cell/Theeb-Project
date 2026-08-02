export async function onRequest({ env }) {
  const publicEnv = {
    SUPABASE_URL: env.SUPABASE_URL || "",
    SUPABASE_ANON_KEY: env.SUPABASE_ANON_KEY || "",
    SUPABASE_TABLE_SUBSCRIBERS: env.SUPABASE_TABLE_SUBSCRIBERS || "subscribers",
    SUPABASE_TABLE_CHECKINS: env.SUPABASE_TABLE_CHECKINS || "checkins",
    SUPABASE_TABLE_MEMBERSHIPS: env.SUPABASE_TABLE_MEMBERSHIPS || "membership_types",
    SUPABASE_TABLE_EXPENSES: env.SUPABASE_TABLE_EXPENSES || "expenses",
    SUPABASE_TABLE_EMPLOYEES: env.SUPABASE_TABLE_EMPLOYEES || "employees",
    SUPABASE_TABLE_PAYMENTS: env.SUPABASE_TABLE_PAYMENTS || "payments",
    SUPABASE_TABLE_DEBTS: env.SUPABASE_TABLE_DEBTS || "debts",
    SUPABASE_TABLE_DEFINITIONS: env.SUPABASE_TABLE_DEFINITIONS || "definitions",
    SUPABASE_TABLE_SETTINGS: env.SUPABASE_TABLE_SETTINGS || "app_settings",
    SUPABASE_TABLE_USERS: env.SUPABASE_TABLE_USERS || "app_users",
    SUPABASE_TABLE_SYSTEM_CONFIG: env.SUPABASE_TABLE_SYSTEM_CONFIG || "system_config",
  };

  const payload = "window.__ENV__ = " + JSON.stringify(publicEnv) + ";";

  return new Response(payload, {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
