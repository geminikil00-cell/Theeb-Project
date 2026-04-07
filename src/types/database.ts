export type AppRole = "superuser" | "manager" | "staff";

export interface AppUserRow {
  id: string;
  email: string;
  full_name: string | null;
  role: AppRole;
  created_at: string;
  last_login_at: string | null;
}

export interface SubscriberRow {
  id: string;
  full_name: string;
  phone: string | null;
  status: "active" | "inactive" | "frozen";
  avatar_path: string | null;
  created_at: string;
}
