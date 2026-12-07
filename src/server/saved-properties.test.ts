// SCAFFOLD — compare the agent's file to these cases.
// File: src/server/saved-properties.test.ts
// Match the runner already named by the "test" script in package.json
// (node:test below is only an example). Match the real parameter list of
// savedRowBelongsToUser. Do not copy the function into this file.

import assert from "node:assert/strict";
import test from "node:test";
import { savedRowBelongsToUser } from "./saved-properties";

test("same investor owns the saved row", () => {
  assert.equal(savedRowBelongsToUser("user-a", "user-a"), true);
});

test("a different investor does not own the saved row", () => {
  assert.equal(savedRowBelongsToUser("user-a", "user-b"), false);
});

test("a missing signed-in id does not own the row", () => {
  assert.equal(savedRowBelongsToUser("user-a", null), false);
  assert.equal(savedRowBelongsToUser("user-a", ""), false);
});

test("a missing row user id is not a match", () => {
  assert.equal(savedRowBelongsToUser(null, "user-a"), false);
});

// If the real helper takes a row object instead of two strings, keep the
// same four ideas: same id, different id, missing signed-in id, missing row id.
// Example call shape only: savedRowBelongsToUser({ user_id: "user-a" }, "user-b")

