import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

const valid = {
  inquiryType: "buyer",
  contactName: "Budi",
  businessName: "Toko Sumber Rejeki",
  phone: "+628123456789",
  city: "Surakarta"
};

test("health endpoint reports the API ready without touching D1", async () => {
  const response = await worker.fetch(new Request("https://marlentis.test/api/health"), {});
  assert.equal(response.status, 200);
  assert.equal((await response.json()).service, "marlentis-api");
});

test("inquiry endpoint returns 503 when D1 is not configured", async () => {
  const response = await worker.fetch(new Request("https://marlentis.test/api/inquiries", {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(valid)
  }), {});
  assert.equal(response.status, 503);
});

test("inquiry endpoint rejects malformed JSON", async () => {
  const response = await worker.fetch(new Request("https://marlentis.test/api/inquiries", {
    method: "POST", headers: { "content-type": "application/json" }, body: "{"
  }), { DB: {} });
  assert.equal(response.status, 400);
});

test("valid inquiry is persisted with a generated id", async () => {
  let boundValues;
  const DB = {
    prepare(sql) {
      assert.match(sql, /INSERT INTO inquiries/);
      return {
        bind(...values) {
          boundValues = values;
          return { async run() { return { success: true }; } };
        }
      };
    }
  };
  const response = await worker.fetch(new Request("https://marlentis.test/api/inquiries", {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(valid)
  }), { DB });
  assert.equal(response.status, 201);
  assert.equal((await response.json()).ok, true);
  assert.equal(boundValues[1], "buyer");
  assert.equal(boundValues[2], "Budi");
  assert.equal(boundValues[5], "Surakarta");
  assert.equal(typeof boundValues[0], "string");
});

test("unknown API routes return 404 JSON", async () => {
  const response = await worker.fetch(new Request("https://marlentis.test/api/unknown"), {});
  assert.equal(response.status, 404);
});
