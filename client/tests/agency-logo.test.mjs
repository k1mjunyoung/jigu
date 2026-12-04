import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { AGENCY_LOGOS, agencyInitials, agencyLogo } from "../src/lib/agency-logo.ts";

test("등록한 로고는 모두 public에 파일이 있다", () => {
  for (const path of Object.values(AGENCY_LOGOS))
    assert.ok(existsSync(new URL(`../public${path}`, import.meta.url)), path);
});

test("로고가 있는 기관만 경로를 돌려준다", () => {
  assert.equal(agencyLogo(121), "/agency/spacex.svg");
  assert.equal(agencyLogo(999999), null);
  assert.equal(agencyLogo(null), null);
});

test("로고가 없는 기관의 약자는 영문과 숫자 두 글자다", () => {
  assert.equal(agencyInitials("DBA Space", "Deep Blue Aerospace"), "DB");
  assert.equal(agencyInitials(null, "i-Space"), "IS");
  assert.equal(agencyInitials("", ""), null);
  assert.equal(agencyInitials(null, null), null);
});
