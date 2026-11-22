import { z } from "zod";
import { getQuoteEmailConfig, type QuoteEmailConfig } from "./quote-request.ts";

const serviceNames = {
  cabling: "Network cabling",
  cctv: "Security cameras & CCTV",
  fiber: "Fiber optic installation",
  network: "Network setup & equipment",
  other: "Other / Not sure",
} as const;
const schema = z.object({
  service: z.enum(["cabling", "cctv", "fiber", "network", "other"]),
  city: z
    .string()
    .trim()
    .max(80)
    .refine(
      (city) =>
        city.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase() ===
        "montreal",
    )
    .transform(() => "Montréal"),
  postalCode: z
    .string()
    .trim()
    .regex(/^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z]\s?\d[ABCEGHJ-NPRSTV-Z]\d$/i)
    .transform((value) => value.toUpperCase()),
  phone: z
    .string()
    .trim()
    .max(25)
    .refine((phone) => {
      const length = phone.replace(/\D/g, "").length;
      return length >= 10 && length <= 15;
    }),
  website: z.string().max(200).optional(),
});
export type QuickQuoteData = Omit<z.infer<typeof schema>, "website">;
export { getQuoteEmailConfig };
export function quickQuoteEmail(lead: QuickQuoteData) {
  const escape = (value: string) =>
    value.replace(
      /[&<>"']/g,
      (character) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[character]!,
    );
  const text = `New quick quote request\n\nService: ${serviceNames[lead.service]}\nCity: ${lead.city}\nPostal code: ${lead.postalCode}\nPhone: ${lead.phone}`;
  return {
    text,
    html: `<h1>New quick quote request</h1><dl>${[
      ["Service", serviceNames[lead.service]],
      ["City", lead.city],
      ["Postal code", lead.postalCode],
      ["Phone", lead.phone],
    ]
      .map(([label, value]) => `<dt>${label}</dt><dd>${escape(value)}</dd>`)
      .join("")}</dl>`,
  };
}
export function createQuickQuoteHandler({
  config,
  send,
  now = Date.now,
}: {
  config: () => QuoteEmailConfig | undefined;
  send: (
    lead: QuickQuoteData,
    config: QuoteEmailConfig,
  ) => Promise<{ id?: string } | undefined>;
  now?: () => number;
}) {
  const attempts = new Map<
    string,
    { start: number; count: number; pending: boolean }
  >();
  return async (input: unknown) => {
    const parsed = schema.safeParse(input);
    if (!parsed.success || parsed.data.website)
      return { status: 400, error: "Invalid form details" };
    const { service, city, postalCode, phone } = parsed.data;
    const lead = { service, city, postalCode, phone };
    const settings = config();
    if (!settings) return { status: 503, error: "Delivery not configured" };
    const time = now();
    for (const [key, item] of attempts)
      if (!item.pending && time - item.start >= 600000) attempts.delete(key);
    const key = lead.phone.replace(/\D/g, "");
    const previous = attempts.get(key);
    if (
      previous?.pending ||
      (previous && previous.count >= 3) ||
      (!previous && attempts.size >= 1000)
    )
      return { status: 429, error: "Please try again later" };
    const item = {
      start: previous?.start ?? time,
      count: (previous?.count ?? 0) + 1,
      pending: true,
    };
    attempts.set(key, item);
    try {
      const receipt = await send(lead, settings);
      return receipt?.id
        ? { status: 200 }
        : { status: 502, error: "Notification not accepted" };
    } catch {
      return { status: 502, error: "Notification unavailable" };
    } finally {
      item.pending = false;
    }
  };
}
