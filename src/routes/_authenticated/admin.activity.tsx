import { useState } from "react";
import { supabase } from "@/integrations/supabase/browser";
import { useCachedData } from "@/lib/query";
import { useSeo } from "@/lib/seo";
import { AdminViewToggle, type AdminViewMode } from "@/components/admin/AdminViewToggle";
export function ActivityAdminPage() {
  useSeo("Activity Log", "Recent F-Solutions Ltd administrator actions.");
  const [view, setView] = useState<AdminViewMode>("cards");
  const {
    data = [],
    isPending,
    error,
  } = useCachedData({
    key: "admin:activity",
    queryFn: async (signal) => {
      const r = await supabase
        .from("activity_logs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200)
        .abortSignal(signal);
      if (r.error) throw r.error;
      return r.data;
    },
  });
  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-primary-deep">Activity Log</h1>
        <AdminViewToggle label="Activity log" view={view} onChange={setView} />
      </div>
      {error && (
        <p role="alert" className="mt-5 text-destructive">
          Could not load activity.
        </p>
      )}
      {isPending ? (
        <p className="mt-6">Loading…</p>
      ) : (
        <div
          className={
            view === "cards"
              ? "mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
              : "mt-6 divide-y divide-border"
          }
        >
          {data.map((r) => (
            <article
              key={r.id}
              className={
                view === "cards"
                  ? "rounded-lg border border-border p-4"
                  : "flex flex-wrap justify-between gap-3 py-4"
              }
            >
              <div>
                <p className="font-semibold">
                  {r.action}{" "}
                  <span className="font-normal text-muted-foreground">
                    {r.entity?.replace(/_/g, " ")}
                  </span>
                </p>
                <p className="mt-1 wrap-break-word text-sm text-muted-foreground">{r.details}</p>
              </div>
              <time className="text-sm text-muted-foreground">
                {new Date(r.created_at).toLocaleString()}
              </time>
            </article>
          ))}
          {!data.length && <p className="py-8 text-muted-foreground">No activity recorded yet.</p>}
        </div>
      )}
    </section>
  );
}
