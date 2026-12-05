import { test } from "node:test";
import assert from "node:assert/strict";
import { koAgency, koLocation, koProviderCountry, koRocket, koSite } from "../src/lib/korean-names.ts";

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

test("표의 발사장 이름은 뒤의 괄호를 뺀다", () => {
  assert.equal(koSite(12, "Cape Canaveral SFS, FL, USA"), "케이프 커내버럴 우주군 기지");
  assert.equal(koSite(10, "x"), "로켓 랩 제1발사장");
  assert.equal(koSite(3, "Sea Launch"), "해상 발사");
  assert.equal(koSite(99999, "Somewhere"), "Somewhere");
});

test("기관 국가는 국기와 한국어 이름으로 보여준다", () => {
  assert.deepEqual(koProviderCountry("SpaceX", "US"), { flag: "🇺🇸", name: "미국" });
  assert.deepEqual(koProviderCountry("Agency for Defense Development", "KR"), { flag: "🇰🇷", name: "한국" });
  assert.deepEqual(koProviderCountry("European Space Agency", "FR"), { flag: "🇪🇺", name: "유럽" });
  assert.equal(koProviderCountry("Unknown Co", null), null);
  assert.equal(koProviderCountry("Unknown Co", "usa"), null);
});
