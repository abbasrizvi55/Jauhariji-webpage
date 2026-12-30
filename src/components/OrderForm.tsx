"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { products } from "@/content/products";
import { site } from "@/content/site";

type FieldErrors = Record<string, string[]>;
type StatusKind = "success" | "error" | "";

export function OrderForm() {
  const params = useSearchParams();
  const preset = params.get("product") || "";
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
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    data.products = formData.getAll("products").join(", ");
    data.startedAt = String(startedAt.current || Date.now());
    try {
      const response = await fetch("/api/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const body = await response.json().catch(() => ({}));
      if (response.ok) {
        setStatus("Thank you — your enquiry was sent to the shop. We will call you shortly.");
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
    <div className="grid gap-5 md:grid-cols-2">
      <label className="text-sm font-bold">Name *<input name="name" required className="mt-2" placeholder="Your name" aria-invalid={Boolean(errors.name)} />{error("name")}</label>
      <label className="text-sm font-bold">Phone *<input name="phone" required className="mt-2" placeholder="10-digit mobile number" aria-invalid={Boolean(errors.phone)} />{error("phone")}</label>
      <label className="text-sm font-bold">Email (optional)<input name="email" type="email" className="mt-2" placeholder="Your email" aria-invalid={Boolean(errors.email)} />{error("email")}</label>
      <label className="text-sm font-bold">City<input name="city" className="mt-2" placeholder="Your city" /></label>
    </div>
    <label className="block text-sm font-bold">Inquiry type<select name="inquiryType" className="mt-2" aria-invalid={Boolean(errors.inquiryType)}><option>Personal order</option><option>Wedding order</option><option>Festival order</option><option>Corporate order</option><option>Bulk gifting</option><option>General question</option></select>{error("inquiryType")}</label>
    <fieldset><legend className="text-sm font-bold">Mithais of interest</legend><div className="mt-3 grid gap-2 sm:grid-cols-2">{products.map(product => <label key={product.id} className="product-choice flex items-center gap-2 text-sm"><input type="checkbox" name="products" value={product.name} defaultChecked={product.name === preset} className="h-4 w-4 accent-maroon" />{product.name}</label>)}</div></fieldset>
    <div className="grid gap-5 md:grid-cols-2"><label className="text-sm font-bold">Quantity / weight<input name="quantity" className="mt-2" placeholder="Approximate quantity or weight" /></label><label className="text-sm font-bold">Needed by<input name="neededBy" type="date" className="mt-2" /></label></div>
    <label className="block text-sm font-bold">Message *<textarea name="message" required rows={4} className="mt-2" placeholder="Tell us what you are looking for..." aria-invalid={Boolean(errors.message)} />{error("message")}</label>
    <div className="honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <button disabled={loading} className="button button-primary w-full">{loading ? "Sending..." : "Send enquiry →"}</button>
    {status && <p role={statusKind === "error" ? "alert" : "status"} className={`status-message ${statusKind}`}>{status}</p>}
  </form>;
}
