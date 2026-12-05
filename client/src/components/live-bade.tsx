import { Badge } from "./ui/badge";

export function LiveBadge() {
  return (
    <Badge variant="outline">
      <span className="animate-pulse h-2 w-2 rounded-full bg-red-500 mr-1" />
      LIVE
    </Badge>
  );
}
