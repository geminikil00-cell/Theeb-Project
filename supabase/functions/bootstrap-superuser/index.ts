import { corsHeaders } from "../_shared/cors.ts";
import { admin } from "../_shared/admin.ts";

const superuserEmail = Deno.env.get("SUPERUSER_EMAIL") ?? "superuser@stepfitness.com";
const superuserPassword = Deno.env.get("SUPERUSER_PASSWORD") ?? "00pp00pp";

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
    const usersResponse = await admin.auth.admin.listUsers({ page: 1, perPage: 1000 });
    if (usersResponse.error) throw usersResponse.error;

    const existing = usersResponse.data.users.find(
      (user) => user.email?.toLowerCase() === superuserEmail.toLowerCase()
    );

    let userId = existing?.id ?? null;

    if (!userId) {
      const createResponse = await admin.auth.admin.createUser({
        email: superuserEmail,
        password: superuserPassword,
        email_confirm: true,
        user_metadata: {
          full_name: "Superuser",
          role: "superuser"
        }
      });

      if (createResponse.error || !createResponse.data.user) {
        throw createResponse.error ?? new Error("Failed to create superuser.");
      }

      userId = createResponse.data.user.id;
    }

    const upsertResponse = await admin.from("app_users").upsert(
      {
        id: userId,
        email: superuserEmail,
        full_name: "Superuser",
        role: "superuser"
      },
      { onConflict: "id" }
    );

    if (upsertResponse.error) {
      throw upsertResponse.error;
    }

    return new Response(JSON.stringify({ success: true, superuserId: userId }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : "Unknown bootstrap error."
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      }
    );
  }
});
