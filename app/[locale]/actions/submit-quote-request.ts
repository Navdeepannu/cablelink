"use server";

import { Resend } from "resend";
import { createQuoteRequestEmail } from "@/lib/emails/quote-request";
import {
  createQuoteHandler,
  getQuoteEmailConfig,
  type QuoteState,
} from "@/lib/quote-request";

export type { QuoteState } from "@/lib/quote-request";

const handleQuote = createQuoteHandler({
  config: () => getQuoteEmailConfig(process.env),
  send: async (quote, config) => {
    const resend = new Resend(config.apiKey);
    const { html, text } = createQuoteRequestEmail(quote);
    const { data, error } = await resend.emails.send({
      from: config.from,
      to: [config.to],
      replyTo: quote.email,
      subject: `New quote request — ${quote.service}`,
      html,
      text,
    });
    if (error || !data?.id) return undefined;
    return { id: data.id };
  },
});

export async function submitQuoteRequest(
  locale: string,
  _previousState: QuoteState,
  formData: FormData,
): Promise<QuoteState> {
  return handleQuote(locale, formData);
}
