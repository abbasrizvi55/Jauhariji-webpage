"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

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
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const body = await response.json().catch(() => ({}));
      if (response.ok) {
        setStatus("Message received — we will get back to you shortly.");
        setStatusKind("success");
        form.reset();
        startedAt.current = Date.now();
      } else {
        setStatus(body.error || `Please call ${site.mainPhones.join(" or ")}.`);
        setStatusKind("error");
        setErrors(body.fields || {});
      }
    } catch {
      setStatus(`We couldn't send your enquiry. Please call ${site.mainPhones.join(" or ")}.`);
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
