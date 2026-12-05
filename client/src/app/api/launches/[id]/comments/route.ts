import { API_URL } from "@/lib/api";

// 댓글은 바로 보여야 하므로 캐시하지 않는다.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const res = await fetch(
    `${API_URL}/api/launches/${encodeURIComponent(id)}/comments`,
    { cache: "no-store" },
  );
  if (!res.ok) return new Response("댓글을 불러오지 못했습니다.", { status: 502 });
  return Response.json(await res.json());
}
