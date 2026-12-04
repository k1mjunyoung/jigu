import { LaunchStatus } from "@/types/launch";
import { Badge } from "./ui/badge";

const statusVariantMap: Record<
  string,
  "default" | "secondary" | "destructive" | "success" | "warning" | "blue"
> = {
  "To Be Determined": "secondary",
  "To Be Confirmed": "secondary",
  "Go for Launch": "default",
  "Launch Successful": "success",
  "Launch Failure": "destructive",
};

export function StatusBadge({ status }: { status: LaunchStatus }) {
  return (
    <Badge variant={statusVariantMap[status.name] ?? "default"}>
      {status.name}
    </Badge>
  );
}
