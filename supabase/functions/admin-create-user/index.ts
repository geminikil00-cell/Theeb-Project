import { corsHeaders } from "../_shared/cors.ts";
import { admin, requireUserIdFromAuthHeader } from "../_shared/admin.ts";

interface CreateUserPayload {
  email?: string;
  password?: string;
  fullName?: string;
  role?: "staff" | "manager";
}

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (request.method !== "POST") {
    return new Response(JSON.stringify({ success: false, error: "Method not allowed." }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  }

  try {
    const requesterId = await requireUserIdFromAuthHeader(request);

    const requesterRoleResponse = await admin
      .from("app_users")
      .select("role,email")
      .eq("id", requesterId)
      .maybeSingle<{ role: string; email: string }>();

    if (requesterRoleResponse.error || !requesterRoleResponse.data) {
      throw requesterRoleResponse.error ?? new Error("Requester profile not found.");
    }

    const requester = requesterRoleResponse.data;
    const isSuperuser = requester.role === "superuser" || requester.email === "superuser@stepfitness.com";
    if (!isSuperuser) {
      return new Response(JSON.stringify({ success: false, error: "Only superuser can create users." }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    const payload = (await request.json()) as CreateUserPayload;
    const email = payload.email?.trim().toLowerCase();
    const password = payload.password?.trim();
    const fullName = payload.fullName?.trim() ?? "";
    const role = payload.role ?? "staff";

    if (!email || !email.includes("@")) {
      return new Response(JSON.stringify({ success: false, error: "Valid email is required." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    if (!password || password.length < 6) {
      return new Response(JSON.stringify({ success: false, error: "Password must be at least 6 characters." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    if (role !== "staff" && role !== "manager") {
      return new Response(JSON.stringify({ success: false, error: "Role must be staff or manager." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    const createAuthResponse = await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        full_name: fullName,
        role
      }
    });

    if (createAuthResponse.error || !createAuthResponse.data.user) {
      throw createAuthResponse.error ?? new Error("Supabase auth user was not created.");
    }

    const newUser = createAuthResponse.data.user;

    const appUserInsertResponse = await admin.from("app_users").insert({
      id: newUser.id,
      email,
      full_name: fullName || email,
      role
    });

    if (appUserInsertResponse.error) {
      throw appUserInsertResponse.error;
    }

    return new Response(
      JSON.stringify({
        success: true,
        user: {
          id: newUser.id,
          email,
          fullName: fullName || email,
          role,
          createdAt: new Date().toISOString(),
          lastLoginAt: null
        }
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : "Unknown create user error."
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      }
    );
  }
});
