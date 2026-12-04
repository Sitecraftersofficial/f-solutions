import { Grid2X2, List } from "lucide-react";
import { Button } from "@/components/ui/button";

export type AdminViewMode = "cards" | "list";

export function AdminViewToggle({
  label,
  view,
  onChange,
}: {
  label: string;
  view: AdminViewMode;
  onChange: (view: AdminViewMode) => void;
}) {
  return (
    <div className="flex items-center" role="group" aria-label={`${label} view`}>
      <Button
        type="button"
        size="icon"
        variant={view === "cards" ? "secondary" : "ghost"}
        aria-label={`Show ${label.toLowerCase()} as cards`}
        aria-pressed={view === "cards"}
        onClick={() => onChange("cards")}
      >
        <Grid2X2 />
      </Button>
      <Button
        type="button"
        size="icon"
        variant={view === "list" ? "secondary" : "ghost"}
        aria-label={`Show ${label.toLowerCase()} as a list`}
        aria-pressed={view === "list"}
        onClick={() => onChange("list")}
      >
        <List />
      </Button>
    </div>
  );
}
