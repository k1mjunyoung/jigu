import { test } from "node:test";
import assert from "node:assert/strict";
import { matchesQuery, readQuery } from "../src/lib/search.ts";

const launch = {
  name: "Falcon 9 Block 5 | CHORUS",
  rocketName: "Falcon 9 Block 5",
  providerName: "SpaceX",
  missionName: "CHORUS",
  locationId: 12,
  locationName: "Cape Canaveral SFS, FL, USA",
};

test("영어와 한국어 이름, 대소문자를 가리지 않고 찾는다", () => {
  for (const q of ["falcon", "팰컨", "스페이스X", "chorus", "canaveral"])
    assert.equal(matchesQuery(launch, q), true, q);
  assert.equal(matchesQuery(launch, "소유즈"), false);
});

test("이름이 없는 항목은 '정보 없음'으로 찾아지지 않는다", () => {
  const unknown = { ...launch, rocketName: null, providerName: null, locationName: null };
  assert.equal(matchesQuery(unknown, "정보 없음"), false);
});

test("검색어는 앞뒤 공백을 버리고, 여러 번 오면 첫 값을 쓴다", () => {
  assert.equal(readQuery("  팰컨 "), "팰컨");
  assert.equal(readQuery(["a", "b"]), "a");
  assert.equal(readQuery(undefined), "");
  assert.equal(readQuery("   "), "");
});
