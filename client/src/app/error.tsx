"use client";

import { Notice } from "@/components/notice";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { startTransition, useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
  }, [error]);

  // 서버에서 실패한 화면은 다시 받아와야 하므로 refresh와 reset을 함께 한다.
  const retry = () =>
    startTransition(() => {
      router.refresh();
      reset();
    });

  return (
    <SiteShell>
      <Notice
        title="화면을 불러오지 못했습니다"
        description="일시적인 문제일 수 있습니다. 잠시 뒤 다시 시도해 주세요."
        action={
          <Button variant="outline" size="lg" className="px-4" onClick={retry}>
            다시 시도
          </Button>
        }
      />
    </SiteShell>
  );
}
