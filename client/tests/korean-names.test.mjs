import { test } from "node:test";
import assert from "node:assert/strict";
import { koAgency, koLocation, koRocket } from "../src/lib/korean-names.ts";

test("발사체는 계열 이름을 바꾸고 형식 번호를 남긴다", () => {
  assert.equal(koRocket("Falcon 9"), "팰컨 9");
  assert.equal(koRocket("Long March 2D"), "창정 2D");
  assert.equal(koRocket("Vega-C"), "베가-C");
  assert.equal(koRocket("Soyuz 2.1b/Fregat-M"), "소유즈 2.1b/Fregat-M");
});

test("표에 없는 이름은 원문을 유지한다", () => {
  assert.equal(koRocket("Mir"), "Mir");
  assert.equal(koRocket("Vegas"), "Vegas");
  assert.equal(koAgency("Unknown Co"), "Unknown Co");
  assert.equal(koLocation(99999, "Somewhere"), "Somewhere");
  assert.equal(koLocation(null, null), "정보 없음");
  assert.equal(koRocket(null), "정보 없음");
});
