import { SectionTitle } from "@/components/SectionTitle";
import { imageCredits } from "@/content/image-credits";

export const metadata = { title: "Image Credits" };

export default function Credits() {
  return <section className="section"><div className="container max-w-4xl">
    <SectionTitle eyebrow="Open image record" title="Image credits" intro="Third-party photographs are used as representative imagery or architectural references. They do not depict Jauhari Ji Tilkut Bhandar, its staff or its branches." />
    <div className="mt-10 space-y-4">{imageCredits.map(credit => <article className="card credit-entry p-5" key={credit.path}>
      <h2 className="display text-xl font-bold text-maroon">{credit.subject}</h2>
      <p className="mt-2 text-sm leading-6">File: <code>{credit.path}</code><br />Author: {credit.author}<br />Licence: {credit.license}{credit.licenseUrl && <> · <a className="underline" href={credit.licenseUrl} target="_blank" rel="noreferrer">licence text</a></>}<br />Source: <a className="break-all underline" href={credit.source} target="_blank" rel="noreferrer">{credit.source}</a></p>
      {credit.note && <p className="mt-3 text-sm italic text-ink/65">{credit.note}</p>}
    </article>)}</div>
  </div></section>;
}
