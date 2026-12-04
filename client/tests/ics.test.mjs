import { test } from "node:test";
import assert from "node:assert/strict";
import { buildCalendar, foldLine } from "../src/lib/ics.ts";

const launch = (id, abbrev, net) => ({
  id,
  name: "Falcon 9 | A, B; C",
  net,
  last_updated: "2026-12-01T00:00:00Z",
  net_precision: { abbrev },
  status: { name: "Go for Launch" },
  rocket: { configuration: { name: "Falcon 9" } },
  mission: { name: "A, B; C" },
  launch_service_provider: { name: "SpaceX" },
  pad: { name: "SLC-40", location: { id: 12, name: "Cape" } },
});
const build = (list) => buildCalendar(list, { siteUrl: "https://jigu.dev", name: "일정" });

test("정밀도에 따라 시각, 종일 일정, 제외", () => {
  const ics = build([
    launch("a", "MIN", "2026-12-04T18:30:00Z"),
    launch("b", "DAY", "2026-12-31T20:00:00Z"),
    launch("c", "M", "2026-12-31T00:00:00Z"),
  ]);
  assert.match(ics, /DTSTART:20261204T183000Z\r\nDTEND:20261204T193000Z/);
  assert.match(ics, /DTSTART;VALUE=DATE:20270101\r\nDTEND;VALUE=DATE:20270102/);
  assert.equal(ics.match(/BEGIN:VEVENT/g).length, 2);
});

test("특수문자 이스케이프와 75옥텟 접기", () => {
  const ics = build([launch("a", "MIN", "2026-12-04T18:30:00Z")]);
  assert.ok(ics.replace(/\r\n /g, "").includes("A\\, B\; C"));
  for (const line of ics.split("\r\n")) assert.ok(Buffer.byteLength(line) <= 75, line);
  const long = "가".repeat(80);
  assert.equal(foldLine(long).replace(/\r\n /g, ""), long);
});
