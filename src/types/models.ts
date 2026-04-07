import type { AppRole } from "@/types/database";

export interface AppUserProfile {
  id: string;
  email: string;
  fullName: string;
  role: AppRole;
  createdAt: string;
  lastLoginAt: string | null;
}

export interface Subscriber {
  id: string;
  fullName: string;
  phone: string;
  status: "active" | "inactive" | "frozen";
  createdAt: string;
  avatarPath: string | null;
  avatarUrl: string | null;
}

export interface CreateSubscriberInput {
  fullName: string;
  phone: string;
  status: "active" | "inactive" | "frozen";
  avatarFile: File | null;
}

export interface CreateUserInput {
  email: string;
  password: string;
  fullName: string;
  role: Exclude<AppRole, "superuser">;
}
