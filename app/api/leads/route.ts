import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  createQuickQuoteHandler,
  getQuoteEmailConfig,
  quickQuoteEmail,
} from "@/lib/quick-quote";

const handleLead = createQuickQuoteHandler({
  config: () => getQuoteEmailConfig(process.env),
  send: async (lead, config) => {
    const resend = new Resend(config.apiKey);
    const { data, error } = await resend.emails.send({
      from: config.from,
      to: [config.to],
      subject: "New Montréal quick quote request",
      ...quickQuoteEmail(lead),
    });
    return error || !data?.id ? undefined : { id: data.id };
  },
});
export async function POST(request: Request) {
  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 3000)
      return NextResponse.json({ error: "Request too large" }, { status: 413 });
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const result = await handleLead(body);
  return NextResponse.json(
    result.status === 200 ? { ok: true } : { error: result.error },
    { status: result.status },
  );
}
