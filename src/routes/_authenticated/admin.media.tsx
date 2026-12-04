import { useRef, useState } from "react";
import { Copy, ExternalLink, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/browser";
import { useCachedData, useDataCache } from "@/lib/query";
import { useSeo } from "@/lib/seo";
import { uploadMedia, logAction } from "@/lib/admin";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { resolveProductImageUrl } from "@/lib/assets";
import type { Tables } from "@/integrations/supabase/types";
import { AdminViewToggle, type AdminViewMode } from "@/components/admin/AdminViewToggle";

export function MediaAdminPage() {
  useSeo("Media Library", "F-Solutions Ltd administrator image and document library.");
  const cache = useDataCache();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [view, setView] = useState<AdminViewMode>("cards");
  const [remove, setRemove] = useState<Tables<"media"> | null>(null);
  const {
    data: rows = [],
    isPending,
    error,
  } = useCachedData({
    key: "admin:media",
    queryFn: async (signal) => {
      const r = await supabase
        .from("media")
        .select("*")
        .order("created_at", { ascending: false })
        .abortSignal(signal);
      if (r.error) throw r.error;
      return r.data;
    },
  });
  function mediaActions(r: Tables<"media">) {
    return (
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="icon"
          title="Copy file address"
          aria-label={`Copy address for ${r.name}`}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(r.url);
              toast.success("File address copied");
            } catch {
              toast.error("Could not copy address");
            }
          }}
        >
          <Copy />
        </Button>
        <Button asChild variant="outline" size="icon" title="Open file">
          <a href={r.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${r.name}`}>
            <ExternalLink />
          </a>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          title="Delete file"
          aria-label={`Delete ${r.name}`}
          onClick={() => setRemove(r)}
        >
          <Trash2 className="text-destructive" />
        </Button>
      </div>
    );
  }
  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-primary-deep">Media Library</h1>
        <div className="flex items-center gap-2">
          <AdminViewToggle label="Media library" view={view} onChange={setView} />
          <Button disabled={busy} onClick={() => input.current?.click()}>
            <Upload />
            {busy ? "Uploading…" : "Upload files"}
          </Button>
        </div>
        <input
          ref={input}
          className="sr-only"
          aria-label="Upload media files"
          type="file"
          multiple
          accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
          onChange={async (e) => {
            const files = Array.from(e.target.files ?? []);
            if (!files.length) return;
            setBusy(true);
            try {
              for (const file of files) {
                await uploadMedia(file);
                await logAction("Uploaded media", "media", file.name);
              }
              cache.invalidate();
              toast.success("Files uploaded");
            } catch (error) {
              toast.error(error instanceof Error ? error.message : "Upload failed");
            } finally {
              setBusy(false);
              e.target.value = "";
            }
          }}
        />
      </div>
      {error && (
        <p role="alert" className="mt-5 text-destructive">
          Could not load media.
        </p>
      )}
      {isPending ? (
        <p className="mt-6">Loading…</p>
      ) : view === "cards" ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map((r) => (
            <article key={r.id} className="overflow-hidden rounded-lg border border-border">
              <div className="flex aspect-4/3 items-center justify-center bg-muted">
                {/\.(png|jpe?g|webp|gif|avif)$/i.test(r.path) ? (
                  <img
                    src={resolveProductImageUrl(r.url)}
                    alt={r.name}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <p className="px-5 text-center text-sm">{r.name}</p>
                )}
              </div>
              <div className="p-4">
                <p className="truncate font-semibold" title={r.name}>
                  {r.name}
                </p>
                <div className="mt-3">{mediaActions(r)}</div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-6 divide-y divide-border">
          {rows.map((r) => (
            <div key={r.id} className="flex items-center justify-between gap-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                {/\.(png|jpe?g|webp|gif|avif)$/i.test(r.path) ? (
                  <img
                    src={resolveProductImageUrl(r.url)}
                    alt=""
                    className="size-12 rounded-md bg-muted object-cover"
                  />
                ) : (
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-muted text-xs">
                    File
                  </div>
                )}
                <p className="truncate font-semibold" title={r.name}>
                  {r.name}
                </p>
              </div>
              {mediaActions(r)}
            </div>
          ))}
        </div>
      )}
      {!isPending && !rows.length && (
        <p className="py-12 text-center text-muted-foreground">No files uploaded yet.</p>
      )}
      <Dialog
        open={Boolean(remove)}
        onOpenChange={(open) => {
          if (!open && !busy) setRemove(null);
        }}
      >
        <DialogContent>
          <DialogTitle>Delete file?</DialogTitle>
          <DialogDescription>
            Any page using {remove?.name} will lose this file. This cannot be undone.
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
                try {
                  const storage = await supabase.storage.from("media").remove([remove.path]);
                  if (storage.error) throw storage.error;
                  const record = await supabase.from("media").delete().eq("id", remove.id);
                  if (record.error) throw record.error;
                  await logAction("Deleted media", "media", remove.name);
                  cache.invalidate();
                  setRemove(null);
                  toast.success("File deleted");
                } catch (error) {
                  toast.error(error instanceof Error ? error.message : "Could not delete file");
                } finally {
                  setBusy(false);
                }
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
