export type QuoteEmailData = {
  name: string;
  email: string;
  phone: string;
  city: string;
  service: string;
  propertyType?: string;
  details: string;
};

// Escape customer-controlled content before inserting into HTML.
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function detailRow(label: string, value: string): string {
  return `
    <tr>
      <td
        style="
          padding:13px 0;
          color:#64748b;
          font-size:13px;
          vertical-align:top;
          border-bottom:1px solid #e8edf3;
          width:35%;
        "
      >
        ${escapeHtml(label)}
      </td>
      <td
        style="
          padding:13px 0;
          color:#0f172a;
          font-size:14px;
          font-weight:500;
          line-height:1.5;
          border-bottom:1px solid #e8edf3;
          overflow-wrap:anywhere;
        "
      >
        ${escapeHtml(value)}
      </td>
    </tr>
  `;
}

export function createQuoteRequestEmail(quote: QuoteEmailData): {
  html: string;
  text: string;
} {
  const { name, email, phone, city, service, propertyType, details } = quote;

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);

  const description = escapeHtml(
    details || "No additional details provided.",
  ).replace(/\r\n|\r|\n/g, "<br />");

  const rows = [
    detailRow("Full name", name),
    detailRow("Email address", email),
    detailRow("Phone number", phone || "Not provided"),
    detailRow("Project location", city),
    detailRow("Service needed", service),
    detailRow("Property type", propertyType || "Not specified"),
  ].join("");

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>New CableLink Quote Request</title>
</head>

<body style="
  margin:0;
  padding:0;
  background-color:#f3f5f8;
  font-family:Arial,Helvetica,sans-serif;
  color:#0f172a;
">

  <!-- Inbox preview text -->
  <div style="
    display:none;
    font-size:1px;
    color:#f3f5f8;
    line-height:1px;
    max-height:0;
    max-width:0;
    opacity:0;
    overflow:hidden;
  ">
    New inquiry from ${safeName} for ${escapeHtml(service)}
  </div>

  <table
    role="presentation"
    cellpadding="0"
    cellspacing="0"
    border="0"
    width="100%"
    style="background:#f3f5f8;"
  >
    <tr>
      <td align="center" style="padding:40px 16px;">

        <!-- Main email card -->
        <table
          role="presentation"
          cellpadding="0"
          cellspacing="0"
          border="0"
          width="100%"
          style="
            width:100%;
            max-width:600px;
            background:#ffffff;
            border:1px solid #e2e8f0;
            border-radius:16px;
            overflow:hidden;
          "
        >

          <!-- Brand header -->
          <tr>
            <td style="
              background:#1d3a62;
              padding:28px 32px;
            ">
              <table
                role="presentation"
                cellpadding="0"
                cellspacing="0"
                border="0"
                width="100%"
              >
                <tr>
                  <td style="
                    font-size:21px;
                    font-weight:700;
                    letter-spacing:-0.5px;
                    color:#ffffff;
                  ">
                    CableLink
                    <span style="
                      font-size:11px;
                      font-weight:400;
                      color:#c1d1e5;
                    ">
                      Solutions Inc.
                    </span>
                  </td>
                </tr>
              </table>

              <p style="
                margin:10px 0 0;
                color:#c5d4e7;
                font-size:12px;
              ">
                WEBSITE INQUIRY NOTIFICATION
              </p>
            </td>
          </tr>

          <!-- Heading -->
          <tr>
            <td style="padding:36px 32px 18px;">
              <p style="
                margin:0 0 12px;
                color:#32649a;
                font-size:11px;
                font-weight:700;
                letter-spacing:1.5px;
              ">
                NEW QUOTE REQUEST
              </p>

              <h1 style="
                margin:0;
                color:#0f172a;
                font-size:27px;
                font-weight:700;
                letter-spacing:-0.8px;
                line-height:1.3;
              ">
                You have a new<br />
                project inquiry.
              </h1>

              <p style="
                margin:16px 0 0;
                color:#64748b;
                font-size:14px;
                line-height:1.8;
              ">
                A customer has submitted a quote request
                through the CableLink Solutions website.
                The project information is below.
              </p>
            </td>
          </tr>

          <!-- Customer details -->
          <tr>
            <td style="padding:18px 32px 28px;">
              <h2 style="
                margin:0 0 12px;
                color:#0f172a;
                font-size:16px;
                font-weight:700;
              ">
                Customer details
              </h2>

              <table
                role="presentation"
                cellpadding="0"
                cellspacing="0"
                border="0"
                width="100%"
              >
                ${rows}
              </table>
            </td>
          </tr>

          <!-- Project description -->
          <tr>
            <td style="padding:0 32px 28px;">
              <table
                role="presentation"
                cellpadding="0"
                cellspacing="0"
                border="0"
                width="100%"
                style="
                  background:#f5f7fa;
                  border:1px solid #e8edf3;
                  border-radius:10px;
                "
              >
                <tr>
                  <td style="padding:22px;">
                    <p style="
                      margin:0 0 12px;
                      color:#334155;
                      font-size:11px;
                      font-weight:700;
                      letter-spacing:1px;
                    ">
                      PROJECT DETAILS
                    </p>

                    <p style="
                      margin:0;
                      color:#475569;
                      font-size:14px;
                      line-height:1.8;
                      overflow-wrap:anywhere;
                    ">
                      ${description}
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Reply button -->
          <tr>
            <td style="padding:0 32px 36px;">
              <table
                role="presentation"
                cellpadding="0"
                cellspacing="0"
                border="0"
                width="100%"
              >
                <tr>
                  <td align="center" style="
                    background:#1d3a62;
                    border-radius:8px;
                  ">
                    <a
                      href="mailto:${safeEmail}"
                      style="
                        display:block;
                        padding:17px 24px;
                        color:#ffffff;
                        font-size:14px;
                        font-weight:700;
                        text-align:center;
                        text-decoration:none;
                      "
                    >
                      Reply to ${safeName} &rarr;
                    </a>
                  </td>
                </tr>
              </table>

              <p style="
                margin:16px 0 0;
                color:#94a3b8;
                font-size:12px;
                line-height:1.6;
                text-align:center;
              ">
                You can also reply directly to this email
                to contact the customer.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="
              padding:22px 32px;
              background:#fafbfc;
              border-top:1px solid #e8edf3;
              text-align:center;
            ">
              <p style="
                margin:0;
                color:#64748b;
                font-size:12px;
                line-height:1.7;
              ">
                CableLink Solutions Inc.<br />
                Automated website inquiry notification
              </p>

            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>
  `.trim();

  const text = [
    "NEW CABLELINK SOLUTIONS QUOTE REQUEST",
    "",
    "A new inquiry has been received from your website.",
    "",
    "CUSTOMER DETAILS",
    "------------------------------",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Location: ${city}`,
    `Service: ${service}`,
    `Property type: ${propertyType || "Not specified"}`,
    "",
    "PROJECT DETAILS",
    "------------------------------",
    details || "No additional details provided.",
    "",
    `Reply to customer: ${email}`,
    "",
    "CableLink Solutions Inc.",
  ].join("\n");

  return { html, text };
}
