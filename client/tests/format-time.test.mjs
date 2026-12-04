import { test } from "node:test";
import assert from "node:assert/strict";
import {
  formatCountdown,
  formatLaunchTime,
  formatRelative,
  isDawnInKorea,
} from "../src/lib/format-time.ts";

test("UTC 저녁 발사는 한국 시간 다음 날 새벽으로 표시한다", () => {
  assert.equal(formatLaunchTime("2026-12-04T18:30:00Z", "MIN"), "2026년 12월 5일 (토) 03:30 KST");
  assert.equal(isDawnInKorea("2026-12-04T18:30:00Z", "MIN"), true);
});

test("새벽 경계는 0시 포함, 6시 제외", () => {
  assert.equal(isDawnInKorea("2026-12-04T15:00:00Z", "SEC"), true);
  assert.equal(isDawnInKorea("2026-12-04T21:00:00Z", "SEC"), false);
});

test("정밀도가 낮으면 시각을 만들어내지 않는다", () => {
  assert.equal(formatLaunchTime("2026-12-31T00:00:00Z", "DAY"), "2026년 12월 31일 (목) 시각 미정");
  assert.equal(formatLaunchTime("2026-12-31T23:00:00Z", "M"), "2026년 12월 중");
  assert.equal(formatLaunchTime("2026-12-31T23:00:00Z", "Q4"), "2026년 4분기 중");
  assert.equal(formatLaunchTime("2026-12-31T23:00:00Z", "Y"), "2026년 중");
  assert.equal(isDawnInKorea("2026-12-31T18:00:00Z", "DAY"), false);
  assert.equal(formatRelative("2026-12-31T00:00:00Z", "M", Date.parse("2026-12-01T00:00:00Z")), null);
});

test("상대 시간", () => {
  const now = Date.parse("2026-12-04T12:00:00Z");
  assert.equal(formatRelative("2026-12-04T12:30:00Z", "MIN", now), "30분 뒤");
  assert.equal(formatRelative("2026-12-04T15:10:00Z", "MIN", now), "3시간 뒤");
  assert.equal(formatRelative("2026-12-04T09:00:00Z", "MIN", now), "3시간 전");
  assert.equal(formatRelative("2026-12-05T13:00:00Z", "MIN", now), "내일");
  assert.equal(formatRelative("2026-12-10T12:00:00Z", "DAY", now), "6일 뒤");
  assert.equal(formatRelative("2026-12-04T00:00:00Z", "DAY", now), "오늘");
});

test("카운트다운", () => {
  assert.equal(formatCountdown(3_723_000), "T-01:02:03");
  assert.equal(formatCountdown(-2 * 86_400_000), "T+2일 00:00:00");
  assert.equal(formatCountdown(86_400_000 + 3_723_000), "T-1일 01:02:03");
});
