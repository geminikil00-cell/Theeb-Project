import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  useCreateSubscriberMutation,
  useDeleteSubscriberMutation,
  useSubscribersQuery
} from "@/hooks/use-subscribers";
import type { CreateSubscriberInput, Subscriber } from "@/types/models";

const statusOptions: Array<Subscriber["status"]> = ["active", "inactive", "frozen"];

function statusVariant(status: Subscriber["status"]): "success" | "warning" | "danger" {
  if (status === "active") return "success";
  if (status === "inactive") return "warning";
  return "danger";
}

export function SubscriberPanel(): JSX.Element {
  const subscribersQuery = useSubscribersQuery();
  const createMutation = useCreateSubscriberMutation();
  const deleteMutation = useDeleteSubscriberMutation();

  const [form, setForm] = useState<CreateSubscriberInput>({
    fullName: "",
    phone: "",
    status: "active",
    avatarFile: null
  });

  const isBusy = createMutation.isPending || deleteMutation.isPending;

  const errorMessage = useMemo(() => {
    if (subscribersQuery.error) return subscribersQuery.error.message;
    if (createMutation.error) return createMutation.error.message;
    if (deleteMutation.error) return deleteMutation.error.message;
    return null;
  }, [createMutation.error, deleteMutation.error, subscribersQuery.error]);

  const handleCreate = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (!form.fullName.trim()) return;

    createMutation.mutate(form, {
      onSuccess: () => {
        setForm({
          fullName: "",
          phone: "",
          status: "active",
          avatarFile: null
        });
      }
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Subscribers</CardTitle>
          <CardDescription>
            Data is fetched with TanStack Query and stored in Supabase tables/storage.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-3 md:grid-cols-4" onSubmit={handleCreate}>
            <Input
              placeholder="Full name"
              value={form.fullName}
              onChange={(event) => {
                setForm((prev) => ({ ...prev, fullName: event.target.value }));
              }}
            />
            <Input
              placeholder="Phone"
              value={form.phone}
              onChange={(event) => {
                setForm((prev) => ({ ...prev, phone: event.target.value }));
              }}
            />
            <select
              className="h-10 rounded-md border border-input bg-white px-3 py-2 text-sm"
              value={form.status}
              onChange={(event) => {
                setForm((prev) => ({
                  ...prev,
                  status: event.target.value as Subscriber["status"]
                }));
              }}
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <Input
              accept="image/*"
              type="file"
              onChange={(event) => {
                const file = event.target.files?.[0] ?? null;
                setForm((prev) => ({ ...prev, avatarFile: file }));
              }}
            />
            <Button className="md:col-span-4" disabled={isBusy} type="submit">
              {createMutation.isPending ? "Adding subscriber..." : "Add subscriber"}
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
          <CardTitle>Subscriber List</CardTitle>
          <CardDescription>
            Deletion only succeeds when Supabase confirms the row was removed.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {subscribersQuery.isLoading ? (
            <p className="text-sm text-slate-500">Loading subscribers...</p>
          ) : null}

          {!subscribersQuery.isLoading && !subscribersQuery.data?.length ? (
            <p className="text-sm text-slate-500">No subscribers yet.</p>
          ) : null}

          {subscribersQuery.data?.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead>
                  <tr className="border-b text-slate-500">
                    <th className="py-2">Name</th>
                    <th className="py-2">Phone</th>
                    <th className="py-2">Status</th>
                    <th className="py-2">Created</th>
                    <th className="py-2">Avatar</th>
                    <th className="py-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {subscribersQuery.data.map((subscriber) => (
                    <tr className="border-b" key={subscriber.id}>
                      <td className="py-2 font-medium">{subscriber.fullName}</td>
                      <td className="py-2 text-slate-600">{subscriber.phone || "-"}</td>
                      <td className="py-2">
                        <Badge variant={statusVariant(subscriber.status)}>{subscriber.status}</Badge>
                      </td>
                      <td className="py-2 text-slate-600">
                        {new Date(subscriber.createdAt).toLocaleString()}
                      </td>
                      <td className="py-2">
                        {subscriber.avatarUrl ? (
                          <a className="text-blue-600 underline" href={subscriber.avatarUrl} target="_blank" rel="noreferrer">
                            Preview
                          </a>
                        ) : (
                          <span className="text-slate-500">-</span>
                        )}
                      </td>
                      <td className="py-2 text-right">
                        <Button
                          disabled={deleteMutation.isPending}
                          size="sm"
                          variant="destructive"
                          onClick={() => {
                            deleteMutation.mutate(subscriber.id);
                          }}
                        >
                          Delete
                        </Button>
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
