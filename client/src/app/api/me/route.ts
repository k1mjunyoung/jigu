import { getMember } from "@/lib/session";

export async function GET() {
  return Response.json({ member: await getMember() });
}
