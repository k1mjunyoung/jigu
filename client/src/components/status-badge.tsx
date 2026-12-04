import { launchStatus } from "@/lib/launch-status";
import { Badge } from "./ui/badge";

export function StatusBadge({ id, name }: { id: number; name: string }) {
  const { label, variant } = launchStatus(id, name);
  return <Badge variant={variant}>{label}</Badge>;
}
