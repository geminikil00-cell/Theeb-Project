import { useCallback, useEffect, useMemo, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase, SUPERUSER_EMAIL, SUPERUSER_PASSWORD } from "@/lib/supabase";
import type { AppUserRow } from "@/types/database";
import type { AppUserProfile } from "@/types/models";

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

function fallbackProfile(user: User): AppUserProfile {
  const email = user.email ?? "";
  const isSuperuser = email.toLowerCase() === SUPERUSER_EMAIL;

  return {
    id: user.id,
    email,
    fullName: (user.user_metadata.full_name as string | undefined) ?? email,
    role: isSuperuser ? "superuser" : "staff",
    createdAt: new Date().toISOString(),
    lastLoginAt: null
  };
}

export function useAuth(): {
  session: Session | null;
  profile: AppUserProfile | null;
  isLoading: boolean;
  isSuperuser: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
} {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<AppUserProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadProfile = useCallback(async (user: User | null): Promise<void> => {
    if (!user) {
      setProfile(null);
      return;
    }

    const { data, error } = await supabase
      .from("app_users")
      .select("id,email,full_name,role,created_at,last_login_at")
      .eq("id", user.id)
      .maybeSingle<AppUserRow>();

    if (error) {
      throw error;
    }

    setProfile(data ? toProfile(data) : fallbackProfile(user));
  }, []);

  useEffect(() => {
    let mounted = true;

    const initialize = async (): Promise<void> => {
      try {
        await supabase.functions.invoke("bootstrap-superuser", {
          body: {
            email: SUPERUSER_EMAIL,
            password: SUPERUSER_PASSWORD
          }
        });
      } catch {
        // Non-fatal: app can still authenticate existing users.
      }

      const { data, error } = await supabase.auth.getSession();
      if (!mounted) return;

      if (error) {
        setSession(null);
        setProfile(null);
        setIsLoading(false);
        return;
      }

      setSession(data.session);
      await loadProfile(data.session?.user ?? null).catch(() => {
        setProfile(null);
      });
      if (mounted) setIsLoading(false);
    };

    void initialize();

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      void loadProfile(nextSession?.user ?? null).catch(() => {
        setProfile(null);
      });
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [loadProfile]);

  const signIn = useCallback(async (email: string, password: string): Promise<void> => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  }, []);

  const signOut = useCallback(async (): Promise<void> => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }, []);

  const isSuperuser = useMemo(() => {
    if (!session?.user.email) return false;
    return session.user.email.toLowerCase() === SUPERUSER_EMAIL || profile?.role === "superuser";
  }, [profile?.role, session?.user.email]);

  return { session, profile, isLoading, isSuperuser, signIn, signOut };
}
