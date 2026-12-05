import assert from "node:assert/strict";
import { test } from "node:test";
import { photoAttempts, thumbnailAttempts } from "../src/lib/launch-image.ts";

const original = "https://thespacedevs-prod.nyc3.digitaloceanspaces.com/media/images/a.jpg";
const thumb = "https://thespacedevs-prod.nyc3.digitaloceanspaces.com/media/images/a_thumb.jpg";
const outside = "https://example.com/a.jpg";

test("작은 칸은 작은 사진을 그대로 받고, 실패하면 원본을 줄여서 받는다", () => {
  assert.deepEqual(thumbnailAttempts({ thumbnailUrl: thumb, imageUrl: original }), [
    { src: thumb, unoptimized: true },
    { src: original, unoptimized: false },
  ]);
});

test("작은 칸은 허용 목록 안의 원본을 그대로 받지 않는다", () => {
  // 작은 사진 필드가 없는 이전 서버의 응답도 같다.
  for (const launch of [{ thumbnailUrl: null, imageUrl: original }, { imageUrl: original }])
    assert.deepEqual(thumbnailAttempts(launch), [{ src: original, unoptimized: false }]);
  assert.deepEqual(thumbnailAttempts({ thumbnailUrl: null, imageUrl: null }), []);
});

test("큰 칸은 줄인 사진이 실패하면 원본을 받는다", () => {
  assert.deepEqual(photoAttempts(original), [
    { src: original, unoptimized: false },
    { src: original, unoptimized: true },
  ]);
  assert.deepEqual(photoAttempts(outside), [{ src: outside, unoptimized: true }]);
  assert.deepEqual(photoAttempts(null), []);
});
