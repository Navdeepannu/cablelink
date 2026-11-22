import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createQuickQuoteHandler,
  quickQuoteEmail,
} from "../lib/quick-quote.ts";
const config = {
  apiKey: "mock-key",
  from: "sender@example.test",
  to: "owner@example.test",
};
const input = {
  service: "cabling",
  city: "Montreal",
  postalCode: "H2X 1Y4",
  phone: "5145550100",
  website: "",
};
// Local transport mocks only: no SDK, email delivery or external requests.
test("quick quote is unavailable without explicit configuration", async () => {
  const submit = createQuickQuoteHandler({
    config: () => undefined,
    send: async () => {
      throw Error("must not send");
    },
  });
  assert.equal((await submit(input)).status, 503);
});
test("quick quote rejects outside coverage, invalid payloads and bots before delivery", async () => {
  let calls = 0;
  const submit = createQuickQuoteHandler({
    config: () => config,
    send: async () => {
      calls++;
      return { id: "mock" };
    },
  });
  for (const override of [
    { city: "Toronto" },
    { city: "Mississauga" },
    { city: "Brampton" },
    { service: "unknown" },
    { postalCode: "invalid" },
    { phone: "123" },
    { website: "bot" },
  ])
    assert.equal((await submit({ ...input, ...override })).status, 400);
  assert.equal(calls, 0);
});
test("quick quote normalizes Montreal and needs a provider receipt", async () => {
  const submit = createQuickQuoteHandler({
    config: () => config,
    send: async (lead) => {
      assert.equal(lead.city, "Montréal");
      assert.equal(lead.postalCode, "H2X 1Y4");
      return { id: "mock" };
    },
  });
  assert.equal((await submit(input)).status, 200);
  for (const send of [
    async () => undefined,
    async () => ({}),
    async () => {
      throw Error("mock");
    },
  ])
    assert.equal(
      (await createQuickQuoteHandler({ config: () => config, send })(input))
        .status,
      502,
    );
});
test("quick quote limits repeat and concurrent delivery and expires the limit", async () => {
  let now = 0,
    calls = 0;
  const submit = createQuickQuoteHandler({
    config: () => config,
    now: () => now,
    send: async () => {
      calls++;
      return { id: "mock" };
    },
  });
  for (let i = 0; i < 3; i++) assert.equal((await submit(input)).status, 200);
  assert.equal((await submit(input)).status, 429);
  assert.equal(calls, 3);
  now = 600001;
  assert.equal((await submit(input)).status, 200);
  let resolve!: (value: { id: string }) => void;
  const concurrent = createQuickQuoteHandler({
    config: () => config,
    send: () =>
      new Promise((r) => {
        resolve = r;
      }),
  });
  const first = concurrent(input);
  assert.equal((await concurrent(input)).status, 429);
  resolve({ id: "mock" });
  await first;
});
test("quick quote email contains all fields and escapes customer values", () => {
  const email = quickQuoteEmail({
    service: "cabling",
    city: "Montréal",
    postalCode: "H2X 1Y4",
    phone: "<script>bad</script>",
  });
  assert.ok(email.text.includes("Montréal") && email.text.includes("H2X 1Y4"));
  assert.ok(email.html.includes("&lt;script&gt;"));
  assert.ok(!email.html.includes("<script>"));
});
