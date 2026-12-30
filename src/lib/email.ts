import nodemailer from "nodemailer";

const SHOP_EMAIL = "Jauhariji1008@gmail.com";

type EnquiryData = {
  name: string;
  phone: string;
  email?: string;
  message: string;
  inquiryType?: string;
  products?: string;
  quantity?: string;
  city?: string;
  neededBy?: string;
};

const escapeHtml = (value: unknown) => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#039;" }[char] || char));
const cleanSubject = (value: string) => value.replace(/[\r\n]+/g, " ").slice(0, 180);

function getTransport() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SMTP is not configured");
  }
  return nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });
}

export async function sendEnquiry(subject: string, data: EnquiryData) {
  const transport = getTransport();
  const receivedAt = new Date().toISOString();
  const fields: Array<[string, string | undefined]> = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email || undefined],
    ["Inquiry type", data.inquiryType],
    ["Product", data.products],
    ["Quantity", data.quantity],
    ["City", data.city],
    ["Needed by", data.neededBy],
    ["Message", data.message],
  ].filter(([, value]) => value !== undefined && value !== "") as Array<[string, string]>;

  const safeSubject = cleanSubject(subject);
  const text = [`${safeSubject}`, `Received: ${receivedAt}`, "", ...fields.flatMap(([label, value]) => [`${label}:`, value, ""])].join("\n");
  const rows = fields.map(([label, value]) => `<tr><th align="left" style="padding:8px 12px;border-bottom:1px solid #ddd">${escapeHtml(label)}</th><td style="padding:8px 12px;border-bottom:1px solid #ddd;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`).join("");
  const shopMessage = await transport.sendMail({
    from: process.env.SMTP_USER,
    to: SHOP_EMAIL,
    ...(data.email ? { replyTo: data.email } : {}),
    subject: safeSubject,
    text,
    html: `<div style="font-family:Arial,sans-serif;color:#2e1917"><h2>${escapeHtml(safeSubject)}</h2><p>Received: ${escapeHtml(receivedAt)}</p><table>${rows}</table></div>`,
  });

  const accepted = (shopMessage.accepted || []).some(recipient => {
    return recipient.toLowerCase() === SHOP_EMAIL.toLowerCase();
  });
  if (!accepted) throw new Error("Shop email was not accepted");

  if (data.email) {
    try {
      await transport.sendMail({
        from: process.env.SMTP_USER,
        to: data.email,
        subject: "We received your enquiry · Jauhari Ji Tilkut Bhandar",
        text: "Thank you for contacting Jauhari Ji Tilkut Bhandar. We have received your enquiry and will contact you shortly.",
      });
    } catch {
      console.error("[email] Customer acknowledgement failed after shop delivery was accepted.");
    }
  }
}
