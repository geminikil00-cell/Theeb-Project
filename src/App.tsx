import { useMemo, useState } from "react";
import { LoginForm } from "@/components/login-form";
import { SubscriberPanel } from "@/components/subscriber-panel";
import { UserManagementPanel } from "@/components/user-management-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

type Tab = "subscribers" | "users";

export default function App(): JSX.Element {
  const { session, profile, isLoading, isSuperuser, signIn, signOut } = useAuth();
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<Tab>("subscribers");

  const canSeeUserTab = useMemo(() => isSuperuser, [isSuperuser]);

  const handleLogin = async (email: string, password: string): Promise<void> => {
    setAuthError(null);
    setIsSubmitting(true);

    try {
      await signIn(email, password);
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : "Failed to sign in");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="rounded-lg border bg-white px-5 py-4 text-sm text-slate-600 shadow-sm">
          Preparing session...
        </div>
      </div>
    );
  }

  if (!session) {
    return <LoginForm onLogin={handleLogin} isSubmitting={isSubmitting} errorMessage={authError} />;
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">Step Fitness Admin</h1>
            <p className="text-sm text-slate-500">React + Vite + TypeScript + Supabase + Edge Functions</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right text-sm">
              <p className="font-semibold text-slate-700">{profile?.fullName ?? session.user.email}</p>
              <p className="text-slate-500">{session.user.email}</p>
            </div>
            <Badge variant={isSuperuser ? "danger" : "secondary"}>{isSuperuser ? "superuser" : profile?.role}</Badge>
            <Button
              variant="outline"
              onClick={() => {
                void signOut();
              }}
            >
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="mb-5 flex flex-wrap gap-2">
          <Button
            variant={activeTab === "subscribers" ? "default" : "outline"}
            onClick={() => {
              setActiveTab("subscribers");
            }}
          >
            Subscribers
          </Button>

          {canSeeUserTab ? (
            <Button
              variant={activeTab === "users" ? "default" : "outline"}
              onClick={() => {
                setActiveTab("users");
              }}
            >
              User Management
            </Button>
          ) : null}
        </div>

        {activeTab === "subscribers" ? <SubscriberPanel /> : null}
        {activeTab === "users" && canSeeUserTab ? <UserManagementPanel /> : null}
      </main>
    </div>
  );
}
