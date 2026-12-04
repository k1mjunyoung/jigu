import { test } from "node:test";
import assert from "node:assert/strict";
import { formatTimelineOffset } from "../src/lib/format-time.ts";
import { youtubeId } from "../src/lib/videos.ts";
import { detailRevalidate } from "../src/lib/detail-policy.ts";

test("타임라인 오프셋", () => {
  assert.equal(formatTimelineOffset("-PT38M"), "T-00:38:00");
  assert.equal(formatTimelineOffset("P0DT0H8M32S"), "T+00:08:32");
  assert.equal(formatTimelineOffset("-P1DT2H"), "T-26:00:00");
  assert.equal(formatTimelineOffset("soon"), "soon");
});

test("유튜브 영상 id", () => {
  assert.equal(youtubeId("https://www.youtube.com/watch?v=NvnQjmfnhHM"), "NvnQjmfnhHM");
  assert.equal(youtubeId("https://youtu.be/NvnQjmfnhHM?t=3"), "NvnQjmfnhHM");
  assert.equal(youtubeId("https://www.youtube.com/live/NvnQjmfnhHM"), "NvnQjmfnhHM");
  assert.equal(youtubeId("https://x.com/i/broadcasts/1vAxRDdAjNPGl"), null);
});

test("가까운 발사만 상세 API를 부른다", () => {
  const now = Date.parse("2026-12-04T00:00:00Z");
  assert.equal(detailRevalidate("2026-12-04T12:00:00Z", now), 3600);
  assert.equal(detailRevalidate("2026-12-08T00:00:00Z", now), 21600);
  assert.equal(detailRevalidate("2026-12-20T00:00:00Z", now), null);
  assert.equal(detailRevalidate("2026-12-01T00:00:00Z", now), null);
});
