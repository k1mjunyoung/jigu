"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, useTransition } from "react";
import { addComment, deleteComment } from "@/app/actions/comments";
import { formatLaunchTime } from "@/lib/format-time";
import type { ActionResult, Comment } from "@/types/member";
import { useSession } from "./session-provider";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Textarea } from "./ui/textarea";

const MAX_LENGTH = 1000;

export function Comments({ launchId }: { launchId: string }) {
  const { member, loading, refresh } = useSession();
  const [comments, setComments] = useState<Comment[] | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/launches/${launchId}/comments`);
      if (!res.ok) throw new Error(String(res.status));
      setComments(await res.json());
      setLoadFailed(false);
    } catch {
      setLoadFailed(true);
    }
  }, [launchId]);

  useEffect(() => {
    load();
  }, [load]);

  function run(action: () => Promise<ActionResult>, onSuccess?: () => void) {
    setError(null);
    startTransition(async () => {
      const result = await action();
      if (result.ok) {
        onSuccess?.();
        await load();
      } else {
        setError(result.error);
        await refresh(); // 세션이 만료됐으면 로그인 안내로 바뀐다.
      }
    });
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">
          댓글{comments ? ` ${comments.length}` : ""}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 text-sm">
        {member ? (
          <form
            className="flex flex-col gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              run(
                () => addComment(launchId, draft),
                () => setDraft(""),
              );
            }}
          >
            <Textarea
              aria-label="댓글"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={MAX_LENGTH}
              rows={3}
              placeholder="댓글을 입력하세요"
            />
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground tabular-nums">
                {draft.length}/{MAX_LENGTH}
              </span>
              <Button type="submit" size="sm" disabled={pending || !draft.trim()}>
                등록
              </Button>
            </div>
          </form>
        ) : (
          !loading && (
            <p className="text-muted-foreground">
              <Link
                href={`/login?next=${encodeURIComponent(`/launch/${launchId}`)}`}
                className="underline underline-offset-4"
              >
                로그인
              </Link>
              하면 댓글을 쓸 수 있습니다.
            </p>
          )
        )}
        {error && (
          <p role="alert" className="text-red-500">
            {error}
          </p>
        )}
        {loadFailed && (
          <p className="text-muted-foreground">댓글을 불러오지 못했습니다.</p>
        )}
        {comments?.length === 0 && (
          <p className="text-muted-foreground">아직 댓글이 없습니다.</p>
        )}
        <ul className="flex flex-col gap-4">
          {comments?.map((comment) => (
            <li key={comment.id} className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <span>
                  <span className="font-bold">{comment.nickname}</span>
                  <span className="text-muted-foreground ml-2 text-xs">
                    {formatLaunchTime(comment.createdAt, "MIN")}
                  </span>
                </span>
                {member?.id === comment.authorId && (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="sm" disabled={pending}>
                        삭제
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>댓글을 삭제할까요?</AlertDialogTitle>
                        <AlertDialogDescription>
                          삭제한 댓글은 되돌릴 수 없습니다.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>취소</AlertDialogCancel>
                        <AlertDialogAction
                          variant="destructive"
                          onClick={() => run(() => deleteComment(comment.id))}
                        >
                          삭제
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </div>
              <p className="whitespace-pre-line break-words">{comment.content}</p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
