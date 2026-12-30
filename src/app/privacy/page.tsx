import { SectionTitle } from "@/components/SectionTitle";
import { site } from "@/content/site";

export const metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return <section className="section"><div className="container max-w-3xl">
    <SectionTitle eyebrow="Your privacy" title="Privacy Policy" intro={`${site.legalName} respects the information you share through this website.`} />
    <div className="legal-copy mt-10 space-y-5 leading-8 text-ink/75">
      <p className="illuminated-copy">When you submit an enquiry, we receive the details you choose to provide, such as your name, phone number, email address, city, product interest and message. We use that information to respond to your enquiry and discuss your request.</p>
      <p>We do not sell enquiry information. Form submissions are sent to the business operator through the configured email service. Please do not submit sensitive personal information through the form.</p>
      <p>For questions about an enquiry or a request to correct information, call {site.mainPhones.join(" or ")}.</p>
    </div>
  </div></section>;
}
