import test from "node:test";
import assert from "node:assert/strict";
import { validateInquiry } from "../src/validation.js";

const valid = {
  inquiryType: "buyer",
  contactName: "Budi",
  businessName: "Toko Sumber Rejeki",
  phone: "+628123456789",
  city: "Surakarta"
};

test("accepts a valid buyer enquiry and trims user input", () => {
  const result = validateInquiry({ ...valid, contactName: "  Budi  " });
  assert.equal(result.ok, true);
  assert.equal(result.value.contactName, "Budi");
});

test("accepts supplier enquiries", () => {
  assert.equal(validateInquiry({ ...valid, inquiryType: "supplier" }).ok, true);
});

test("rejects unknown enquiry types", () => {
  const result = validateInquiry({ ...valid, inquiryType: "admin" });
  assert.equal(result.ok, false);
});

test("rejects missing required fields", () => {
  const result = validateInquiry({ ...valid, phone: "" });
  assert.equal(result.ok, false);
});

test("rejects malformed phone numbers", () => {
  const result = validateInquiry({ ...valid, phone: "call me maybe" });
  assert.equal(result.ok, false);
});

test("rejects non-object payloads", () => {
  assert.equal(validateInquiry(null).ok, false);
  assert.equal(validateInquiry([]).ok, false);
});

test("bounds free-text fields to prevent oversized submissions", () => {
  const result = validateInquiry({ ...valid, message: "x".repeat(2000) });
  assert.equal(result.ok, true);
  assert.equal(result.value.message.length, 1200);
});
