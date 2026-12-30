import Image from "next/image";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { FAQList } from "@/components/FAQList";
import { OrderForm } from "@/components/OrderForm";
import { SectionTitle } from "@/components/SectionTitle";
import { branches } from "@/content/branches";
import { faqs } from "@/content/faq";
import { site } from "@/content/site";

export const metadata = { title: "Order & Contact" };

export default function Contact() {
  return <section className="section"><div className="container">
    <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:items-start">
      <div>
        <SectionTitle eyebrow="Order & contact" title="Bring a little Gaya Ji to your occasion." intro="Use the enquiry form for a personal order, wedding, festival, corporate or bulk gifting requirement. For a direct conversation, call either main number." />
        <div className="mt-8 card branch-contact-card overflow-hidden">
          <div className="relative aspect-[16/8]"><Image src={branches[0].image} alt="Gaya architectural reference image" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" /><span className="absolute bottom-3 left-3 bg-cream/90 px-3 py-1 text-xs font-bold">Gaya architectural reference</span></div>
          <div className="p-6"><div className="eyebrow">Main numbers</div><div className="mt-4 grid gap-2 text-lg font-bold text-maroon">{site.mainPhones.map(phone => <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>)}</div></div>
        </div>
      </div>
      <div>
        <div id="enquiry"><Suspense fallback={<div className="card ledger-form p-8">Loading enquiry form…</div>}><OrderForm /></Suspense></div>
        <div id="quick-message" className="mt-14"><SectionTitle eyebrow="A quick note" title="Just have a question?" intro="Send a short message without filling out an order request." /><ContactForm /></div>
      </div>
    </div>
    <div className="mx-auto mt-20 max-w-3xl"><SectionTitle eyebrow="Questions" title="Before you enquire." center /><FAQList items={faqs} /></div>
  </div></section>;
}
