import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import type { AppUserRow } from "@/types/database";
import type { AppUserProfile, CreateUserInput } from "@/types/models";

const usersQueryKey = ["app-users"] as const;

function toProfile(row: AppUserRow): AppUserProfile {
  return {
    id: row.id,
    email: row.email,
    fullName: row.full_name ?? row.email,
    role: row.role,
    createdAt: row.created_at,
    lastLoginAt: row.last_login_at
  };
}

async function fetchUsers(): Promise<AppUserProfile[]> {
  const { data, error } = await supabase
    .from("app_users")
    .select("id,email,full_name,role,created_at,last_login_at")
    .order("created_at", { ascending: false })
    .returns<AppUserRow[]>();

  if (error) throw error;
  return (data ?? []).map(toProfile);
}

interface CreateUserEdgeResult {
  success: boolean;
  user: {
    id: string;
    email: string;
    fullName: string;
    role: "manager" | "staff";
    createdAt: string;
    lastLoginAt: string | null;
  };
}

async function createUser(payload: CreateUserInput): Promise<void> {
  const { data, error } = await supabase.functions.invoke<CreateUserEdgeResult>("admin-create-user", {
    body: payload
  });

  if (error) {
    throw error;
  }

  if (!data?.success) {
    throw new Error("Edge function did not create the user.");
  }
}

export function useUsersQuery(enabled: boolean): ReturnType<typeof useQuery<AppUserProfile[]>> {
  return useQuery({
    queryKey: usersQueryKey,
    queryFn: fetchUsers,
    enabled
  });
}

export function useCreateUserMutation(): ReturnType<typeof useMutation<void, Error, CreateUserInput>> {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUser,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: usersQueryKey });
    }
  });
}
