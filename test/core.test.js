import test from "node:test";
import assert from "node:assert/strict";
import { validateLead, createLeadPreview } from "../src/core.js";

test("accepts a complete valid enquiry", () => {
  assert.deepEqual(validateLead({ name: "Jane Doe", email: "jane@example.com", details: "Please test my site" }), { valid: true, errors: [] });
});

test("rejects a missing or one-character name", () => {
  assert.equal(validateLead({ name: "J", email: "jane@example.com", details: "Please test my site" }).valid, false);
});

test("rejects malformed email addresses", () => {
  assert.match(validateLead({ name: "Jane", email: "not-an-email", details: "Please test my site" }).errors.join(" "), /valid email/);
});

test("rejects details shorter than ten characters", () => {
  assert.match(validateLead({ name: "Jane", email: "jane@example.com", details: "Too short" }).errors.join(" "), /at least 10/);
});

test("trims whitespace before validation", () => {
  assert.equal(validateLead({ name: "  Jane  ", email: " jane@example.com ", details: "  Please test this  " }).valid, true);
});

test("creates a plain-text preview for a valid enquiry", () => {
  assert.equal(createLeadPreview({ name: "Jane", email: "jane@example.com", details: "Please test this" }), "Name: Jane\nEmail: jane@example.com\nDetails: Please test this");
});

test("refuses to create a preview from invalid data", () => {
  assert.throws(() => createLeadPreview({ name: "J", email: "bad", details: "x" }), TypeError);
});
