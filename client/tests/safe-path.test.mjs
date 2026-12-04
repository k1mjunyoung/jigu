import { test } from "node:test";
import assert from "node:assert/strict";
import { safeNextPath } from "../src/lib/safe-path.ts";

test("로그인 뒤에는 사이트 안의 경로로만 돌아간다", () => {
  assert.equal(safeNextPath("/launch/abc"), "/launch/abc");
  for (const bad of [undefined, "", "https://evil.test", "//evil.test", "/\\evil.test", "/\tevil", "javascript:alert(1)"]) {
    assert.equal(safeNextPath(bad), "/", String(bad));
  }
});
