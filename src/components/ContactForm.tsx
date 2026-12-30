"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { sendEmailJs } from "@/lib/emailjs";
import { contactSchema, isSubmittedTooQuickly } from "@/lib/validation";

type FieldErrors = Record<string, string[]>;
type StatusKind = "success" | "error" | "";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [statusKind, setStatusKind] = useState<StatusKind>("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const startedAt = useRef(0);

  useEffect(() => { startedAt.current = Date.now(); }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus("");
    setStatusKind("");
    setErrors({});
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    data.startedAt = String(startedAt.current || Date.now());
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors as FieldErrors);
      setStatus("Please check the highlighted fields and try again.");
      setStatusKind("error");
      setLoading(false);
      return;
    }
    if (parsed.data.website || isSubmittedTooQuickly(parsed.data.startedAt)) {
      setStatus("Please take a moment and try again.");
      setStatusKind("error");
      setLoading(false);
      return;
    }
    try {
      await sendEmailJs("contact", {
        form_type: "Website contact message",
        from_name: parsed.data.name,
        from_email: parsed.data.email || "Not provided",
        reply_to: parsed.data.email || "",
        phone: parsed.data.phone,
        message: parsed.data.message,
      });
      setStatus("Message sent. We will get back to you shortly.");
      setStatusKind("success");
      form.reset();
      startedAt.current = Date.now();
    } catch (error) {
      const reason = error instanceof Error ? error.message : "Unknown email service error";
      setStatus(`We couldn't send your message (${reason}). Please call ${site.mainPhones.join(" or ")}.`);
      setStatusKind("error");
    } finally {
      setLoading(false);
    }
  }

  const error = (name: string) => errors[name]?.[0] && <span role="alert" className="field-error">{errors[name][0]}</span>;

  return <form onSubmit={submit} className="card ledger-form space-y-5 p-6 md:p-8">
    <label className="block text-sm font-bold">Name *<input name="name" required className="mt-2" aria-invalid={Boolean(errors.name)} />{error("name")}</label>
    <div className="grid gap-5 md:grid-cols-2"><label className="text-sm font-bold">Phone *<input name="phone" required className="mt-2" aria-invalid={Boolean(errors.phone)} />{error("phone")}</label><label className="text-sm font-bold">Email<input name="email" type="email" className="mt-2" aria-invalid={Boolean(errors.email)} />{error("email")}</label></div>
    <label className="block text-sm font-bold">Message *<textarea name="message" required rows={5} className="mt-2" aria-invalid={Boolean(errors.message)} />{error("message")}</label>
    <div className="honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <button disabled={loading} className="button button-primary w-full">{loading ? "Sending..." : "Send message →"}</button>
    {status && <p role={statusKind === "error" ? "alert" : "status"} className={`status-message ${statusKind}`}>{status}</p>}
  </form>;
}
