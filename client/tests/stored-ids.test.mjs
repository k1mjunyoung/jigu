import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { readIds, updateIds } from "../src/lib/use-stored-ids.ts";

const data = new Map();
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, String(value)) },
});
const add = (id) => (prev) => [id, ...prev.filter((x) => x !== id)];

beforeEach(() => data.clear());

test("다른 탭이 그 사이에 기록한 발사를 지우지 않는다", () => {
  updateIds("recent", add("a"));
  data.set("recent", JSON.stringify(["b", "a"])); // 다른 탭이 저장소에 쓴다.
  assert.deepEqual(updateIds("recent", add("c")), ["c", "b", "a"]);
  assert.deepEqual(readIds("recent"), ["c", "b", "a"]);
});

test("깨진 값은 빈 목록으로 보고, 한도를 넘으면 오래된 것부터 버린다", () => {
  data.set("recent", "{깨짐");
  assert.deepEqual(readIds("recent"), []);
  for (const id of ["a", "b", "c"]) updateIds("recent", add(id), 2);
  assert.deepEqual(readIds("recent"), ["c", "b"]);
});

test("저장이 거부돼도 던지지 않는다", (t) => {
  t.mock.method(localStorage, "setItem", () => { throw new Error("blocked"); });
  assert.deepEqual(updateIds("recent", add("a")), ["a"]);
});
