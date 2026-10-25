import { NextResponse } from "next/server";

const serviceNames = {
  cabling: "Structured Cabling",
  cctv: "CCTV & Security",
  fiber: "Fiber Optic Installation",
  network: "Network Setup",
  other: "Other / Not Sure",
} as const;

type Service = keyof typeof serviceNames;

const postalPattern =
  /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z]\s?\d[ABCEGHJ-NPRSTV-Z]\d$/i;

export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    const raw = await request.text();

    if (raw.length > 3000) {
      return NextResponse.json({ error: "Request too large" }, { status: 413 });
    }

    const parsed: unknown = JSON.parse(raw);

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Invalid payload");
    }

    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Basic bot honeypot.
  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  const { service, city, postalCode, phone } = body;

  if (
    typeof service !== "string" ||
    !Object.hasOwn(serviceNames, service) ||
    typeof city !== "string" ||
    city.trim().length < 2 ||
    city.length > 80 ||
    typeof postalCode !== "string" ||
    !postalPattern.test(postalCode.trim()) ||
    typeof phone !== "string"
  ) {
    return NextResponse.json(
      { error: "Invalid form details" },
      { status: 400 },
    );
  }

  const digits = phone.replace(/\D/g, "");

  if (digits.length < 10 || digits.length > 15) {
    return NextResponse.json(
      { error: "Invalid phone number" },
      { status: 400 },
    );
  }

  const {
    WHATSAPP_ACCESS_TOKEN,
    WHATSAPP_PHONE_NUMBER_ID,
    WHATSAPP_NOTIFY_NUMBER,
    WHATSAPP_GRAPH_VERSION,
  } = process.env;

  if (
    !WHATSAPP_ACCESS_TOKEN ||
    !WHATSAPP_PHONE_NUMBER_ID ||
    !WHATSAPP_NOTIFY_NUMBER ||
    !WHATSAPP_GRAPH_VERSION
  ) {
    return NextResponse.json(
      { error: "Delivery not configured" },
      { status: 503 },
    );
  }

  const message = {
    messaging_product: "whatsapp",
    to: WHATSAPP_NOTIFY_NUMBER,
    type: "template",
    template: {
      name: "website_lead_notification",
      language: {
        code: "en_US",
      },
      components: [
        {
          type: "body",
          parameters: [
            {
              type: "text",
              text: serviceNames[service as Service],
            },
            {
              type: "text",
              text: city.trim(),
            },
            {
              type: "text",
              text: postalCode.trim().toUpperCase(),
            },
            {
              type: "text",
              text: phone.trim(),
            },
          ],
        },
      ],
    },
  };

  try {
    const response = await fetch(
      `https://graph.facebook.com/${WHATSAPP_GRAPH_VERSION}/${WHATSAPP_PHONE_NUMBER_ID}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${WHATSAPP_ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(message),
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      },
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Notification failed" },
        { status: 502 },
      );
    }

    const result = await response.json();

    if (!result.messages?.[0]?.id) {
      return NextResponse.json(
        { error: "Notification not accepted" },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Notification unavailable" },
      { status: 502 },
    );
  }
}
