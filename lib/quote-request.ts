import { z } from "zod";

import {
  quoteServices,
  propertyTypes,
  quoteFields,
  type QuoteField,
  type QuoteState,
} from "./quote-options.ts";
export type { QuoteState } from "./quote-options.ts";
const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().max(254).pipe(z.email()),
  phone: z.string().trim().max(30),
  city: z.enum(["Montréal", "Toronto (GTA)", "Other"]),
  service: z.enum(quoteServices),
  propertyType: z.enum(propertyTypes).optional(),
  details: z.string().trim().max(2000),
  companyWebsite: z.string().trim().max(200),
});
export type QuoteData = Omit<z.infer<typeof schema>, "companyWebsite">;
export type QuoteEmailConfig = { apiKey: string; from: string; to: string };

export function getQuoteEmailConfig(
  env: Record<string, string | undefined>,
): QuoteEmailConfig | undefined {
  if (env.QUOTE_EMAIL_ENABLED !== "true") return undefined;
  const {
    RESEND_API_KEY: apiKey,
    QUOTE_FROM_EMAIL: from,
    QUOTE_TO_EMAIL: to,
  } = env;
  if (
    !apiKey?.trim() ||
    !z.email().safeParse(from).success ||
    !z.email().safeParse(to).success
  )
    return undefined;
  return { apiKey, from: from!, to: to! };
}

/** Injectable delivery makes success/failure tests completely independent of an email provider. */
export function createQuoteHandler({
  config,
  send,
  now = Date.now,
}: {
  config: () => QuoteEmailConfig | undefined;
  send: (
    quote: QuoteData,
    config: QuoteEmailConfig,
  ) => Promise<{ id?: string } | undefined>;
  now?: () => number;
}) {
  // Per-process guard: caps repeated attempts and concurrent duplicates without storing request contents.
  // Deployments with multiple instances should add a shared edge/provider rate limiter before launch.
  const attempts = new Map<
    string,
    { start: number; count: number; pending: boolean }
  >();
  const windowMs = 10 * 60 * 1000;
  return async (locale: string, formData: FormData): Promise<QuoteState> => {
    if (locale !== "en" && locale !== "fr")
      return { status: "error", message: "invalid" };
    const raw = Object.fromEntries(
      [...quoteFields, "companyWebsite"].map((field) => [
        field,
        formData.get(field) ?? "",
      ]),
    );
    const parsed = schema.safeParse({
      ...raw,
      propertyType: raw.propertyType || undefined,
    });
    if (!parsed.success) {
      const fieldErrors: QuoteState["fieldErrors"] = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as QuoteField;
        if (quoteFields.includes(field))
          fieldErrors[field] = field === "email" ? "invalidEmail" : "invalid";
      }
      return { status: "error", message: "invalid", fieldErrors };
    }
    const { companyWebsite, ...quote } = parsed.data;
    // Never claim successful delivery for a discarded request.
    if (companyWebsite) return { status: "error", message: "invalid" };
    const emailConfig = config();
    if (!emailConfig) return { status: "error", message: "unavailable" };
    const time = now();
    for (const [key, entry] of attempts)
      if (!entry.pending && time - entry.start >= windowMs)
        attempts.delete(key);
    const key = quote.email.toLowerCase();
    const previous = attempts.get(key);
    if (
      previous?.pending ||
      (previous && previous.count >= 3) ||
      (!previous && attempts.size >= 1000)
    ) {
      return { status: "error", message: "rateLimited" };
    }
    const entry = {
      start: previous?.start ?? time,
      count: (previous?.count ?? 0) + 1,
      pending: true,
    };
    attempts.set(key, entry);
    try {
      const result = await send(quote, emailConfig);
      return result?.id
        ? { status: "success", message: "success" }
        : { status: "error", message: "sendError" };
    } catch {
      return { status: "error", message: "error" };
    } finally {
      entry.pending = false;
    }
  };
}
