import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createQuoteHandler,
  getQuoteEmailConfig,
} from "../lib/quote-request.ts";
import { createQuoteRequestEmail } from "../lib/emails/quote-request.ts";

const config = {
  apiKey: "mock-key",
  from: "sender@example.test",
  to: "owner@example.test",
};
function form(overrides: Record<string, string> = {}) {
  const data = new FormData();
  for (const [key, value] of Object.entries({
    name: "  Test Customer  ",
    email: "customer@example.test",
    city: "Montréal",
    service: "Structured Cabling",
    phone: "",
    details: "A test request",
    ...overrides,
  }))
    data.set(key, value);
  return data;
}
// All transport functions below are local mocks. No SDK or network is used.
test("email is disabled unless explicitly enabled and fully configured", () => {
  assert.equal(getQuoteEmailConfig({}), undefined);
  const env = {
    RESEND_API_KEY: "mock-key",
    QUOTE_FROM_EMAIL: config.from,
    QUOTE_TO_EMAIL: config.to,
  };
  assert.equal(getQuoteEmailConfig(env), undefined);
  assert.deepEqual(
    getQuoteEmailConfig({ ...env, QUOTE_EMAIL_ENABLED: "true" }),
    config,
  );
  assert.equal(
    getQuoteEmailConfig({
      ...env,
      QUOTE_EMAIL_ENABLED: "true",
      QUOTE_FROM_EMAIL: "invalid",
    }),
    undefined,
  );
});
test("disabled submissions do not call transport or report success", async () => {
  let calls = 0;
  const submit = createQuoteHandler({
    config: () => undefined,
    send: async () => {
      calls++;
      return { id: "mock" };
    },
  });
  assert.deepEqual(await submit("fr", form()), {
    status: "error",
    message: "unavailable",
  });
  assert.equal(calls, 0);
});
test("invalid inputs, enum tampering, files, and unsupported locale are rejected before delivery", async () => {
  let calls = 0;
  const submit = createQuoteHandler({
    config: () => config,
    send: async () => {
      calls++;
      return { id: "mock" };
    },
  });
  for (const data of [
    form({ name: "" }),
    form({ email: "bad" }),
    form({ service: "tampered" }),
    form({ city: "tampered" }),
    form({ details: "x".repeat(2001) }),
    form({ propertyType: "tampered" }),
  ])
    assert.equal((await submit("en", data)).status, "error");
  const file = form();
  file.set("name", new Blob(["file"]), "file.txt");
  assert.equal((await submit("en", file)).status, "error");
  assert.equal((await submit("de", form())).status, "error");
  assert.equal(calls, 0);
});
test("honeypot cannot produce false success", async () => {
  const submit = createQuoteHandler({
    config: () => config,
    send: async () => {
      throw new Error("must not send");
    },
  });
  assert.equal(
    (await submit("en", form({ companyWebsite: "bot" }))).status,
    "error",
  );
});
test("success requires a transport receipt; validated values are trimmed", async () => {
  const submit = createQuoteHandler({
    config: () => config,
    send: async (quote) => {
      assert.equal(quote.name, "Test Customer");
      return { id: "mock-receipt" };
    },
  });
  assert.deepEqual(await submit("fr", form()), {
    status: "success",
    message: "success",
  });
});
test("provider failure, missing receipt, and exceptions never report success", async () => {
  for (const send of [
    async () => undefined,
    async () => ({}),
    async () => {
      throw new Error("mock error");
    },
  ]) {
    const submit = createQuoteHandler({ config: () => config, send });
    assert.equal((await submit("en", form())).status, "error");
  }
});
test("repeat attempts are limited and expire", async () => {
  let time = 0,
    calls = 0;
  const submit = createQuoteHandler({
    config: () => config,
    now: () => time,
    send: async () => {
      calls++;
      return { id: "mock" };
    },
  });
  for (let i = 0; i < 3; i++)
    assert.equal((await submit("en", form())).status, "success");
  assert.equal((await submit("en", form())).message, "rateLimited");
  assert.equal(calls, 3);
  time = 600001;
  assert.equal((await submit("en", form())).status, "success");
});
test("concurrent duplicate requests call delivery only once", async () => {
  let resolve!: (result: { id: string }) => void,
    calls = 0;
  const submit = createQuoteHandler({
    config: () => config,
    send: () => {
      calls++;
      return new Promise((r) => {
        resolve = r;
      });
    },
  });
  const first = submit("en", form());
  assert.equal((await submit("en", form())).message, "rateLimited");
  resolve({ id: "mock" });
  await first;
  assert.equal(calls, 1);
});
test("email HTML escapes customer content and keeps plain-text details", () => {
  const email = createQuoteRequestEmail({
    name: '<img src=x onerror="bad">',
    email: "customer@example.test",
    phone: "",
    city: "Montréal",
    service: "Structured Cabling",
    details: "<script>bad</script>\nsecond line",
  });
  assert.ok(!email.html.includes("<script>bad"));
  assert.ok(email.html.includes("&lt;script&gt;"));
  assert.ok(email.html.includes("<br />"));
  assert.ok(email.text.includes("<script>bad</script>"));
});
