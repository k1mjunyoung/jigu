import { test } from "node:test";
import assert from "node:assert/strict";
import { agencies, DEFAULT_FILTER, filterLaunches, remaining } from "../src/lib/home-view.ts";
import { companyLaunches } from "../src/lib/space-companies.ts";

const launch = (id, net, extra = {}) => ({
  id, net, netPrecision: "MIN", statusId: 1, statusName: "x",
  providerId: 121, providerName: "SpaceX", providerCountryCode: "US", ...extra,
});
const now = Date.parse("2026-12-05T00:00:00Z");
const ids = (list) => list.map((l) => l.id);

test("표는 기관, 기간, 날짜 미정으로 거른다", () => {
  const list = [
    launch("soon", "2026-12-06T00:00:00Z"),
    launch("later", "2026-12-25T00:00:00Z", { providerName: "CAS Space", providerCountryCode: "CN" }),
    launch("month", "2026-12-31T00:00:00Z", { netPrecision: "M" }),
  ];
  assert.deepEqual(ids(filterLaunches(list, DEFAULT_FILTER, now)), ["soon", "later"]);
  assert.deepEqual(ids(filterLaunches(list, { ...DEFAULT_FILTER, hideUndated: false }, now)), ["soon", "later", "month"]);
  assert.deepEqual(ids(filterLaunches(list, { ...DEFAULT_FILTER, agency: "china" }, now)), ["later"]);
  assert.deepEqual(ids(filterLaunches(list, { ...DEFAULT_FILTER, period: "week" }, now)), ["soon"]);
});

test("남은 시간은 떠난 발사면 날짜 차이로 알려준다", () => {
  assert.equal(remaining(launch("a", "2026-12-06T00:00:00Z"), now), "1일 00:00:00");
  assert.equal(remaining(launch("b", "2026-12-03T00:00:00Z", { statusId: 3 }), now), "2일 전");
  assert.equal(remaining(launch("c", "2026-12-31T00:00:00Z", { netPrecision: "M" }), now), "미정");
  assert.equal(remaining(launch("d", "2026-12-06T00:00:00Z"), null), "");
});

test("기관은 예정이 많은 순서로 센다", () => {
  const rocketLab = { providerId: 147, providerName: "Rocket Lab" };
  const result = agencies(
    [launch("a", "2026-12-06T00:00:00Z", rocketLab), launch("b", "2026-12-07T00:00:00Z"), launch("c", "2026-12-08T00:00:00Z")],
    [launch("d", "2026-12-01T00:00:00Z", rocketLab)],
  );
  assert.deepEqual(result.map((a) => [a.id, a.upcoming, a.recent]), [[121, 2, 0], [147, 1, 1]]);
});

test("기업의 다음 발사는 이미 떠난 발사를 건너뛴다", () => {
  const upcoming = [
    launch("deployed", "2026-12-04T12:00:00Z", { statusId: 9 }),
    launch("other", "2026-12-05T06:00:00Z", { providerName: "Rocket Lab" }),
    launch("next", "2026-12-06T00:00:00Z"),
  ];
  const previous = [launch("older", "2026-12-01T00:00:00Z", { statusId: 3 })];
  const result = companyLaunches("SpaceX", upcoming, previous, now);
  assert.equal(result.next.id, "next");
  assert.equal(result.last.id, "deployed");
});

test("날짜가 정해지지 않은 발사는 다음 발사로 내세우지 않는다", () => {
  const result = companyLaunches("SpaceX", [launch("month", "2026-12-31T00:00:00Z", { netPrecision: "M" })], [], now);
  assert.deepEqual(result, { next: null, last: null });
});
