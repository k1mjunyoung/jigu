import Link from "next/link";
import { Button } from "./ui/button";

export function HomeLink() {
  return (
    <Button asChild variant="outline" size="lg" className="px-4">
      <Link href="/">발사 일정 보기</Link>
    </Button>
  );
}
