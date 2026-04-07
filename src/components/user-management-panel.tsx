import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useCreateUserMutation, useUsersQuery } from "@/hooks/use-users";
import type { CreateUserInput } from "@/types/models";

export function UserManagementPanel(): JSX.Element {
  const usersQuery = useUsersQuery(true);
  const createUserMutation = useCreateUserMutation();

  const [form, setForm] = useState<CreateUserInput>({
    email: "",
    password: "",
    fullName: "",
    role: "staff"
  });

  const errorMessage = useMemo(() => {
    if (usersQuery.error) return usersQuery.error.message;
    if (createUserMutation.error) return createUserMutation.error.message;
    return null;
  }, [createUserMutation.error, usersQuery.error]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    createUserMutation.mutate(form, {
      onSuccess: () => {
        setForm({ email: "", password: "", fullName: "", role: "staff" });
      }
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>User Management (Superuser)</CardTitle>
          <CardDescription>
            Creates new auth users via Supabase Edge Function with server-side admin permissions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-3 md:grid-cols-4" onSubmit={handleSubmit}>
            <Input
              placeholder="Full name"
              value={form.fullName}
              onChange={(event) => {
                setForm((prev) => ({ ...prev, fullName: event.target.value }));
              }}
            />
            <Input
              placeholder="Email"
              type="email"
              value={form.email}
              onChange={(event) => {
                setForm((prev) => ({ ...prev, email: event.target.value }));
              }}
            />
            <Input
              placeholder="Password"
              type="password"
              value={form.password}
              onChange={(event) => {
                setForm((prev) => ({ ...prev, password: event.target.value }));
              }}
            />
            <select
              className="h-10 rounded-md border border-input bg-white px-3 py-2 text-sm"
              value={form.role}
              onChange={(event) => {
                setForm((prev) => ({
                  ...prev,
                  role: event.target.value as CreateUserInput["role"]
                }));
              }}
            >
              <option value="staff">staff</option>
              <option value="manager">manager</option>
            </select>
            <Button className="md:col-span-4" disabled={createUserMutation.isPending} type="submit">
              {createUserMutation.isPending ? "Creating user..." : "Create user"}
            </Button>
          </form>

          {errorMessage ? (
            <p className="mt-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {errorMessage}
            </p>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Application Users</CardTitle>
        </CardHeader>
        <CardContent>
          {usersQuery.isLoading ? <p className="text-sm text-slate-500">Loading users...</p> : null}

          {usersQuery.data?.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead>
                  <tr className="border-b text-slate-500">
                    <th className="py-2">Name</th>
                    <th className="py-2">Email</th>
                    <th className="py-2">Role</th>
                    <th className="py-2">Created</th>
                    <th className="py-2">Last login</th>
                  </tr>
                </thead>
                <tbody>
                  {usersQuery.data.map((user) => (
                    <tr className="border-b" key={user.id}>
                      <td className="py-2 font-medium">{user.fullName}</td>
                      <td className="py-2 text-slate-600">{user.email}</td>
                      <td className="py-2">
                        <Badge variant={user.role === "superuser" ? "danger" : "secondary"}>{user.role}</Badge>
                      </td>
                      <td className="py-2 text-slate-600">{new Date(user.createdAt).toLocaleString()}</td>
                      <td className="py-2 text-slate-600">
                        {user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString() : "Never"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
