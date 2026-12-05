import { LoadingRows } from "@/components/loading-rows";

export default function Loading() {
  return (
    <div className="mt-6" role="status" aria-label="검색 중">
      <LoadingRows count={5} />
    </div>
  );
}
