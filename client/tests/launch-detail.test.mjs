import { test } from "node:test";
import assert from "node:assert/strict";
import { detailView, headline } from "../src/lib/launch-detail.ts";

const launch = (extra = {}, details = {}) => ({
  net: "2026-12-06T00:00:00Z", netPrecision: "MIN", statusId: 1, statusName: "x",
  webcastLive: false, missionOrbit: null, missionDescription: null,
  details: { videos: [], links: [], timeline: [], ...details },
  ...extra,
});
const video = (url, extra = {}) => ({ url, title: null, source: null, publisher: null, live: false, ...extra });
const now = Date.parse("2026-12-05T00:00:00Z");

test("화면 안에서 재생할 영상과 밖에서 여는 영상을 나눈다", () => {
  const view = detailView(launch({}, {
    videos: [video("https://x.com/i/broadcasts/abc", { publisher: "X" }), video("https://youtu.be/NvnQjmfnhHM")],
    links: [{ url: "https://example.com", title: "임무", source: null }],
  }));
  assert.deepEqual(view.players, [{ embedId: "NvnQjmfnhHM", name: "영상 2" }]);
  assert.deepEqual(view.outside, [{ url: "https://x.com/i/broadcasts/abc", name: "X" }]);
  assert.deepEqual(view.links.map((l) => l.kind), ["영상", "영상", "정보"]);
});

test("영상 하나라도 생중계면 생중계다", () => {
  assert.equal(detailView(launch()).live, false);
  assert.equal(detailView(launch({}, { videos: [video("https://youtu.be/NvnQjmfnhHM", { live: true })] })).live, true);
});

test("자리표시 글은 없는 값으로 본다", () => {
  const empty = detailView(launch({ missionOrbit: "Unknown", missionDescription: "Details TBD." }));
  assert.equal(empty.orbit, null);
  assert.equal(empty.description, null);
  assert.equal(detailView(launch({ missionOrbit: "Low Earth Orbit" })).orbit, "Low Earth Orbit");
});

test("머리의 큰 글은 발사의 진행에 따라 다르다", () => {
  assert.deepEqual(headline(launch(), now), { value: "1일 00:00:00", caption: "발사까지" });
  assert.deepEqual(headline(launch({ netPrecision: "DAY", net: "2026-12-10T00:00:00Z" }), now), { value: "5일 뒤", caption: "발사 예정" });
  assert.deepEqual(headline(launch({ statusId: 3, net: "2026-12-04T00:00:00Z" }), now), { value: "성공", caption: "어제" });
  assert.deepEqual(headline(launch({ statusId: 2, netPrecision: "Y", net: "2026-12-31T00:00:00Z" }), now), { value: "2026년 중", caption: "일정 미정" });
});
