// server/member, server/comment의 응답 형태.
export interface Member {
  id: number;
  nickname: string;
}

export interface Comment {
  id: number;
  authorId: number;
  nickname: string;
  content: string;
  createdAt: string;
}

export type ActionResult = { ok: true } | { ok: false; error: string };
