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

export function StatusBadge({ name }: { name: string }) {
  return (
    <Badge variant={statusVariantMap[name] ?? "default"}>
      {name}
    </Badge>
  );
}
