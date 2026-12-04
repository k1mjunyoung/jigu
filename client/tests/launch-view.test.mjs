import { test } from "node:test";
import assert from "node:assert/strict";
import { formatClock, formatDay } from "../src/lib/format-time.ts";
import { isOptimizable } from "../src/lib/image-hosts.ts";
import { countdownText, groupByDay, isScheduled, pickNextLaunch, rowStatusLabel } from "../src/lib/launch-view.ts";

const launch = (id, net, netPrecision = "MIN", statusId = 1) => ({ id, net, netPrecision, statusId, statusName: "x" });
const now = Date.parse("2026-12-04T16:00:00Z");

test("큰 카운트다운은 떠난 발사와 시각이 지난 발사를 건너뛴다", () => {
  const list = [
    launch("deployed", "2026-12-04T12:55:00Z", "MIN", 9),
    launch("overdue", "2026-12-04T15:00:00Z", "MIN", 1),
    launch("next", "2026-12-04T20:17:00Z"),
    launch("later", "2026-12-06T15:54:00Z"),
  ];
  assert.equal(pickNextLaunch(list, now).id, "next");
  // 현재 시각을 모르면 상태만 본다.
  assert.equal(pickNextLaunch(list, null).id, "overdue");
});

test("큰 카운트다운은 날짜가 정해진 발사를 먼저 고른다", () => {
  const month = launch("month", "2026-12-31T00:00:00Z", "M", 2);
  const day = launch("day", "2026-12-04T00:00:00Z", "DAY", 8);
  assert.equal(pickNextLaunch([month, day], now).id, "day");
  assert.equal(pickNextLaunch([month], now).id, "month");
  assert.equal(pickNextLaunch([launch("done", "2026-12-01T00:00:00Z", "MIN", 3)], now), null);
});

test("한국 날짜로 묶고 날짜 미정은 마지막에 둔다", () => {
  const groups = groupByDay([
    launch("a", "2026-12-04T12:55:00Z"),
    launch("b", "2026-12-04T20:17:00Z"),
    launch("m", "2026-12-31T00:00:00Z", "M"),
    launch("c", "2027-01-02T03:00:00Z", "HR"),
  ]);
  assert.deepEqual(
    groups.map((g) => [g.day, g.launches.map((l) => l.id).join()]),
    [["2026-12-04", "a"], ["2026-12-05", "b"], ["2027-01-02", "c"], [null, "m"]],
  );
  assert.equal(formatDay("2026-12-05"), "2026년 12월 5일 (토)");
});

test("목록의 시각 칸은 아는 만큼만 보여준다", () => {
  assert.equal(formatClock("2026-12-04T20:17:00Z", "MIN"), "05:17");
  assert.equal(formatClock("2026-12-09T23:00:00Z", "HR"), "08시경");
  assert.equal(formatClock("2026-12-09T00:00:00Z", "DAY"), "미정");
  assert.equal(formatClock("2026-12-31T00:00:00Z", "M"), "");
});

test("상태는 한국어로, 분리 직후 하루는 방금 발사로 보여준다", () => {
  const deployed = launch("d", "2026-12-04T12:55:00Z", "MIN", 9);
  assert.equal(rowStatusLabel(deployed, now), "방금 발사");
  assert.equal(rowStatusLabel(deployed, now + 86_400_000), "탑재체 분리");
  assert.equal(rowStatusLabel(launch("g", "2026-12-05T00:00:00Z"), now), "발사 확정");
  assert.equal(rowStatusLabel({ ...deployed, statusId: 99, statusName: "New" }, now), "New");
});

test("허용한 원본만 줄여서 보낸다", () => {
  assert.equal(isOptimizable("https://thespacedevs-prod.nyc3.digitaloceanspaces.com/media/images/a.jpg"), true);
  assert.equal(isOptimizable("http://thespacedevs-prod.nyc3.digitaloceanspaces.com/media/images/a.jpg"), false);
  assert.equal(isOptimizable("https://example.com/media/a.jpg"), false);
  assert.equal(isOptimizable("not a url"), false);
});

test("결과가 났거나 날짜가 없는 발사에는 카운트다운이 없다", () => {
  assert.equal(isScheduled(launch("a", "2026-12-05T00:00:00Z")), true);
  assert.equal(isScheduled(launch("b", "2026-12-04T00:00:00Z", "MIN", 9)), true);
  for (const done of [3, 4, 7]) assert.equal(isScheduled(launch("c", "2026-12-01T00:00:00Z", "MIN", done)), false);
  assert.equal(isScheduled(launch("d", "2026-12-31T00:00:00Z", "M", 2)), false);
});

test("카운트다운은 남은 시간, 지난 시간, 날짜 거리로 보여준다", () => {
  assert.equal(countdownText(launch("a", "2026-12-04T20:17:00Z"), now), "04:17:00");
  assert.equal(countdownText(launch("b", "2026-12-04T12:00:00Z", "MIN", 9), now), "T+04:00:00");
  assert.equal(countdownText(launch("c", "2026-12-09T23:00:00Z", "HR"), now), "5일 뒤");
});
