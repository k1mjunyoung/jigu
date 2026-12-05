"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";

export default function Searchbar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState("");

  const q = searchParams.get("q");

  useEffect(() => {
    setSearch(q || "");
  }, [q]);

  // form으로 보내야 한글을 조합하는 중의 Enter가 두 번 처리되지 않는다.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const term = search.trim();
    if (!term || term === q) return;
    router.push(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <form role="search" onSubmit={onSubmit} className="flex w-full items-center space-x-2">
      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="발사체, 기관, 임무 검색"
        aria-label="발사 검색"
      />
      <Button type="submit" variant="outline" aria-label="검색" className="cursor-pointer w-20">
        <MagnifyingGlassIcon />
      </Button>
    </form>
  );
}
