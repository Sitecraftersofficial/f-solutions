import { useState } from "react";
import { Eye, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/browser";
import { useCachedData, useDataCache } from "@/lib/query";
import { useSeo } from "@/lib/seo";
import { DIVISION_LABEL, type Enquiry } from "@/lib/data";
import { logAction } from "@/lib/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { AdminViewToggle, type AdminViewMode } from "@/components/admin/AdminViewToggle";

export function EnquiriesAdminPage() {
  useSeo("Manage Enquiries", "Private customer enquiries for F-Solutions Ltd administrators.");
  const cache = useDataCache();
  const {
    data: rows = [],
    isPending,
    error,
  } = useCachedData({
    key: "admin:enquiries",
    queryFn: async (signal) => {
      const r = await supabase
        .from("enquiries")
        .select("*")
        .order("created_at", { ascending: false })
        .abortSignal(signal);
      if (r.error) throw r.error;
      return r.data;
    },
  });
  const [q, setQ] = useState("");
  const [view, setView] = useState<AdminViewMode>("cards");
  const [division, setDivision] = useState("");
  const [status, setStatus] = useState("");
  const [editing, setEditing] = useState<Enquiry | null>(null);
  const [remove, setRemove] = useState<Enquiry | null>(null);
  const [busy, setBusy] = useState(false);
  const list = rows.filter(
    (r) =>
      (!division || r.division === division) &&
      (!status || r.status === status) &&
      `${r.full_name} ${r.email} ${r.organization ?? ""} ${r.product_name ?? ""} ${r.message}`
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  return (
    <section>
      <h1 className="text-3xl font-bold text-primary-deep">Enquiries</h1>
      <div className="my-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-3">
          <Input
            className="max-w-md"
            aria-label="Search enquiries"
            placeholder="Search enquiries…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <select
            aria-label="Filter enquiries by division"
            className="h-9 rounded-md border border-input bg-background px-3 text-sm"
            value={division}
            onChange={(e) => setDivision(e.target.value)}
          >
            <option value="">All divisions</option>
            <option value="general">General</option>
            <option value="human_health">Human Health</option>
            <option value="agrovet">Agrovet</option>
          </select>
          <select
            aria-label="Filter enquiries by status"
            className="h-9 rounded-md border border-input bg-background px-3 text-sm"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All statuses</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
        <AdminViewToggle label="Enquiries" view={view} onChange={setView} />
      </div>
      {error && (
        <p role="alert" className="text-destructive">
          Could not load enquiries. Please refresh.
        </p>
      )}
      {isPending ? (
        <p>Loading…</p>
      ) : (
        <>
          {view === "cards" ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((r) => (
                <article key={r.id} className="rounded-lg border border-border p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="wrap-break-word font-semibold">{r.full_name}</h2>
                      <p className="break-all text-sm text-muted-foreground">{r.email}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-secondary px-2 py-1 text-xs capitalize text-secondary-foreground">
                      {r.status.replace(/_/g, " ")}
                    </span>
                  </div>
                  <div className="mt-4 text-sm">
                    <p className="font-medium">{r.product_name || "General enquiry"}</p>
                    <p className="text-muted-foreground">
                      {DIVISION_LABEL[r.division ?? "general"]}
                    </p>
                    <time className="mt-2 block text-muted-foreground">
                      {new Date(r.created_at).toLocaleDateString()}
                    </time>
                  </div>
                  <div className="mt-3 flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`View enquiry from ${r.full_name}`}
                      title="View enquiry"
                      onClick={() => setEditing(r)}
                    >
                      <Eye />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Delete enquiry from ${r.full_name}`}
                      title="Delete enquiry"
                      onClick={() => setRemove(r)}
                    >
                      <Trash2 className="text-destructive" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border bg-muted">
                  <tr>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Product / division</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Date</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((r) => (
                    <tr key={r.id} className="border-b border-border">
                      <td className="p-3">
                        <p className="font-semibold">{r.full_name}</p>
                        <p className="text-muted-foreground">{r.email}</p>
                      </td>
                      <td className="p-3">
                        {r.product_name || "General enquiry"}
                        <p className="text-muted-foreground">
                          {DIVISION_LABEL[r.division ?? "general"]}
                        </p>
                      </td>
                      <td className="p-3">{r.status.replace(/_/g, " ")}</td>
                      <td className="p-3 whitespace-nowrap">
                        {new Date(r.created_at).toLocaleDateString()}
                      </td>
                      <td className="p-3">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={`View enquiry from ${r.full_name}`}
                            title="View enquiry"
                            onClick={() => setEditing(r)}
                          >
                            <Eye />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={`Delete enquiry from ${r.full_name}`}
                            title="Delete enquiry"
                            onClick={() => setRemove(r)}
                          >
                            <Trash2 className="text-destructive" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {!list.length && (
            <p className="py-10 text-center text-muted-foreground">No enquiries match.</p>
          )}
        </>
      )}
      <Dialog
        open={Boolean(editing)}
        onOpenChange={(open) => {
          if (!open && !busy) setEditing(null);
        }}
      >
        <DialogContent className="max-h-[90dvh] max-w-2xl overflow-y-auto">
          <DialogTitle>Customer enquiry</DialogTitle>
          <DialogDescription>{editing?.full_name}</DialogDescription>
          {editing && (
            <>
              <dl className="grid gap-3 text-sm sm:grid-cols-2">
                {[
                  ["Email", editing.email],
                  ["Organization", editing.organization],
                  ["Phone", editing.phone],
                  ["Division", DIVISION_LABEL[editing.division ?? "general"]],
                  ["Product", editing.product_name],
                  ["Quantity", editing.quantity],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="wrap-break-word font-medium">{value || "—"}</dd>
                  </div>
                ))}
              </dl>
              <p className="whitespace-pre-wrap border-y border-border py-4 text-sm">
                {editing.message}
              </p>
              <form
                className="space-y-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  setBusy(true);
                  try {
                    const r = await supabase
                      .from("enquiries")
                      .update({
                        status: editing.status,
                        internal_notes: editing.internal_notes || null,
                      })
                      .eq("id", editing.id);
                    if (r.error) throw r.error;
                    await logAction("Updated enquiry", "enquiries", editing.id);
                    cache.invalidate();
                    setEditing(null);
                    toast.success("Enquiry updated");
                  } catch (error) {
                    toast.error(error instanceof Error ? error.message : "Could not save enquiry");
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                <div>
                  <Label htmlFor="enquiry-status">Status</Label>
                  <select
                    id="enquiry-status"
                    className="mt-2 h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                    value={editing.status}
                    onChange={(e) => setEditing({ ...editing, status: e.target.value })}
                  >
                    <option value="pending">Pending</option>
                    <option value="in_progress">In progress</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="internal-notes">Private internal notes</Label>
                  <Textarea
                    id="internal-notes"
                    className="mt-2"
                    rows={4}
                    value={editing.internal_notes ?? ""}
                    onChange={(e) => setEditing({ ...editing, internal_notes: e.target.value })}
                  />
                </div>
                <Button disabled={busy} type="submit">
                  {busy ? "Saving…" : "Save changes"}
                </Button>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
      <Dialog
        open={Boolean(remove)}
        onOpenChange={(open) => {
          if (!open && !busy) setRemove(null);
        }}
      >
        <DialogContent>
          <DialogTitle>Delete enquiry?</DialogTitle>
          <DialogDescription>
            This removes the enquiry from {remove?.full_name} permanently.
          </DialogDescription>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setRemove(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={busy}
              onClick={async () => {
                if (!remove) return;
                setBusy(true);
                const r = await supabase.from("enquiries").delete().eq("id", remove.id);
                if (r.error) toast.error(r.error.message);
                else {
                  await logAction("Deleted enquiry", "enquiries", remove.id);
                  cache.invalidate();
                  setRemove(null);
                  toast.success("Enquiry deleted");
                }
                setBusy(false);
              }}
            >
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
