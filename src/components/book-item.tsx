import type { BookData } from "@/types/books";
import Link from "next/link";

export default function BookItem({
  id,
  title,
  subTitle,
  description,
  author,
  publisher,
  coverImgUrl,
}: BookData) {
  return (
    <Link href={`/book/${id}`} className="flex gap-[15px] py-5 px-[10px] border-b border-[rgb(220,220,220)]">
      <img src={coverImgUrl} className="w-20" />
      <div>
        <div className="font-bold">{title}</div>
        <div className="break-keep">{subTitle}</div>
        <br />
        <div className="text-muted-foreground">
          {author} | {publisher}
        </div>
      </div>
    </Link>
  );
}
