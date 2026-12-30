import { SectionTitle } from "@/components/SectionTitle";
import { site } from "@/content/site";

export const metadata = { title: "Terms & Conditions" };

export default function Terms() {
  return <section className="section"><div className="container max-w-3xl">
    <SectionTitle eyebrow="The small print" title="Terms & Conditions" intro="Please confirm the details of your request with the team before considering an enquiry final." />
    <div className="legal-copy mt-10 space-y-5 leading-8 text-ink/75">
      <p className="illuminated-copy">Product availability, quantities, prices, preparation timelines and any other order details are confirmed individually after enquiry. A form submission is a request for contact, not a completed purchase.</p>
      <p>Please review product, quantity and contact details carefully before submitting. The team may contact you using the details provided to clarify the request.</p>
      <p>For order support, call {site.mainPhones.join(" or ")}.</p>
    </div>
  </div></section>;
}
