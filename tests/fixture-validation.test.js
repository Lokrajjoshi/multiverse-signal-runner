import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { validateSignalResponse } from "../src/validate-signal.js";

test("the documented signal fixture satisfies the API contract", async () => {
  const fixture = JSON.parse(
    await readFile(new URL("../examples/signal-response.json", import.meta.url), "utf8")
  );

  assert.deepEqual(validateSignalResponse(fixture), { valid: true, errors: [] });
});
