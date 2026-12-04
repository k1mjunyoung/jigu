"use client";

import { useEffect, useState } from "react";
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

  const onChangeSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const onSubmit = () => {
    if (!search || q === search) return;
    router.push(`/search?q=${search}`);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      onSubmit();
    }
  };

  return (
    <div className="flex w-full items-center space-x-2">
      <Input
        value={search}
        onChange={onChangeSearch}
        onKeyDown={onKeyDown}
        placeholder="발사체, 기관, 임무 검색"
        aria-label="발사 검색"
      />
      <Button
        variant="outline"
        onClick={onSubmit}
        aria-label="검색"
        className="cursor-pointer w-20"
      >
        <MagnifyingGlassIcon />
      </Button>
    </div>
  );
}
