import { corsHeaders } from "../_shared/cors.ts";
import { admin, requireUserIdFromAuthHeader } from "../_shared/admin.ts";

interface DeleteSubscriberPayload {
  subscriberId?: string;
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

    const requesterResponse = await admin
      .from("app_users")
      .select("role")
      .eq("id", requesterId)
      .maybeSingle<{ role: string }>();

    if (requesterResponse.error || !requesterResponse.data) {
      throw requesterResponse.error ?? new Error("Requester profile not found.");
    }

    const requesterRole = requesterResponse.data.role;
    if (!["superuser", "manager", "staff"].includes(requesterRole)) {
      return new Response(JSON.stringify({ success: false, error: "User role is not allowed." }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    const payload = (await request.json()) as DeleteSubscriberPayload;
    const subscriberId = payload.subscriberId?.trim();

    if (!subscriberId) {
      return new Response(JSON.stringify({ success: false, error: "subscriberId is required." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    const deleteResponse = await admin
      .from("subscribers")
      .delete()
      .eq("id", subscriberId)
      .select("id,avatar_path")
      .returns<Array<{ id: string; avatar_path: string | null }>>();

    if (deleteResponse.error) {
      throw deleteResponse.error;
    }

    const deleted = deleteResponse.data ?? [];
    if (!deleted.length) {
      return new Response(JSON.stringify({ success: false, error: "Subscriber not found." }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    const avatarPath = deleted[0]?.avatar_path;
    if (avatarPath) {
      await admin.storage.from("subscriber-assets").remove([avatarPath]);
    }

    return new Response(
      JSON.stringify({
        success: true,
        deletedId: deleted[0].id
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
        error: error instanceof Error ? error.message : "Unknown delete subscriber error."
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      }
    );
  }
});
