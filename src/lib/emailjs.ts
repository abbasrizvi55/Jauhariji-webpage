type EmailTemplateParams = Record<string, string>;
type EmailJsForm = "contact" | "order";
const SHOP_EMAIL = "Jauhariji1008@gmail.com";

export async function sendEmailJs(form: EmailJsForm, templateParams: EmailTemplateParams) {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  const templateId = form === "order"
    ? process.env.NEXT_PUBLIC_EMAILJS_ORDER_TEMPLATE_ID
    : process.env.NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID;

  if (!serviceId || !publicKey || !templateId) {
    throw new Error("EmailJS is not configured. Add the service ID, public key, and form template IDs.");
  }

  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: { to_email: SHOP_EMAIL, ...templateParams },
    }),
  });

  if (!response.ok) {
    const detail = (await response.text().catch(() => "")).trim().slice(0, 300);
    throw new Error(`EmailJS returned ${response.status}${detail ? `: ${detail}` : "."}`);
  }
}
