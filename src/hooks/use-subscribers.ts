import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase, SUBSCRIBER_BUCKET } from "@/lib/supabase";
import type { SubscriberRow } from "@/types/database";
import type { CreateSubscriberInput, Subscriber } from "@/types/models";

const subscribersQueryKey = ["subscribers"] as const;

function toSubscriber(row: SubscriberRow): Subscriber {
  const avatarUrl = row.avatar_path
    ? supabase.storage.from(SUBSCRIBER_BUCKET).getPublicUrl(row.avatar_path).data.publicUrl
    : null;

  return {
    id: row.id,
    fullName: row.full_name,
    phone: row.phone ?? "",
    status: row.status,
    createdAt: row.created_at,
    avatarPath: row.avatar_path,
    avatarUrl
  };
}

async function fetchSubscribers(): Promise<Subscriber[]> {
  const { data, error } = await supabase
    .from("subscribers")
    .select("id,full_name,phone,status,avatar_path,created_at")
    .order("created_at", { ascending: false })
    .returns<SubscriberRow[]>();

  if (error) throw error;
  return (data ?? []).map(toSubscriber);
}

async function uploadSubscriberAvatar(file: File): Promise<string> {
  const extension = file.name.split(".").pop() ?? "bin";
  const filePath = `subscribers/${crypto.randomUUID()}.${extension}`;

  const { error } = await supabase.storage.from(SUBSCRIBER_BUCKET).upload(filePath, file, {
    cacheControl: "3600",
    upsert: false
  });

  if (error) throw error;
  return filePath;
}

async function createSubscriber(input: CreateSubscriberInput): Promise<Subscriber> {
  let avatarPath: string | null = null;

  if (input.avatarFile) {
    avatarPath = await uploadSubscriberAvatar(input.avatarFile);
  }

  const { data, error } = await supabase
    .from("subscribers")
    .insert({
      full_name: input.fullName,
      phone: input.phone || null,
      status: input.status,
      avatar_path: avatarPath
    })
    .select("id,full_name,phone,status,avatar_path,created_at")
    .single<SubscriberRow>();

  if (error) throw error;
  return toSubscriber(data);
}

interface DeleteSubscriberFunctionResult {
  success: boolean;
  deletedId: string;
}

async function deleteSubscriber(subscriberId: string): Promise<void> {
  const { data, error } = await supabase.functions.invoke<DeleteSubscriberFunctionResult>(
    "admin-delete-subscriber",
    {
      body: { subscriberId }
    }
  );

  if (!error && data?.success) {
    return;
  }

  const { data: fallbackDeleted, error: fallbackError } = await supabase
    .from("subscribers")
    .delete()
    .eq("id", subscriberId)
    .select("id");

  if (fallbackError) {
    throw fallbackError;
  }

  if (!fallbackDeleted?.length) {
    throw new Error("Subscriber was not deleted on server.");
  }
}

export function useSubscribersQuery(): ReturnType<typeof useQuery<Subscriber[]>> {
  return useQuery({
    queryKey: subscribersQueryKey,
    queryFn: fetchSubscribers
  });
}

export function useCreateSubscriberMutation(): ReturnType<typeof useMutation<Subscriber, Error, CreateSubscriberInput>> {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSubscriber,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: subscribersQueryKey });
    }
  });
}

export function useDeleteSubscriberMutation(): ReturnType<typeof useMutation<void, Error, string>> {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSubscriber,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: subscribersQueryKey });
    }
  });
}
