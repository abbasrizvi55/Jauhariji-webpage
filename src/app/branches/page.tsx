import Image from "next/image";
import { SectionTitle } from "@/components/SectionTitle";
import { branches, branchDirections } from "@/content/branches";

export const metadata = { title: "Our Branches" };

export default function Branches() {
  return <section className="section"><div className="container">
    <SectionTitle eyebrow="Visit us" title="Four branches, entered in the route ledger." intro="A numbered list for choosing a convenient branch. It is not a map and does not imply real distances or positions." />
    <div className="ledger mt-12 border-y-4 border-double border-brass">{branches.map((branch, index) => <article className="ledger-entry grid gap-7 border-b border-brass py-9 md:grid-cols-[5rem_1fr_1.1fr] md:items-center" key={branch.id}>
      <div className="display text-6xl text-maroon">{String(index + 1).padStart(2, "0")}</div>
      <div><div className="eyebrow">Gaya Ji, Bihar</div><h2 className="display mt-2 text-3xl font-bold">{branch.name}</h2><p className="mt-3 leading-7 text-ink/75">{branch.address}</p>{branch.hours && <p className="mt-3 text-sm font-bold text-jaggery">{branch.hours}</p>}{branch.note && <p className="mt-1 text-sm italic text-ink/65">{branch.note}</p>}<div className="mt-5 flex flex-wrap gap-3">{branch.phone && <a className="button button-secondary text-sm" href={`tel:${branch.phone.replace(/\s/g, "")}`}>Call {branch.phone}</a>}<a className="button button-primary text-sm" href={branchDirections(branch.address)} target="_blank" rel="noreferrer">Get directions →</a></div></div>
      <div className="arch-frame relative aspect-[16/8] overflow-hidden bg-sand"><Image src={branch.image} alt="Gaya architectural reference image" fill className="object-cover" sizes="(max-width: 768px) 100vw, 40vw" /><span className="absolute bottom-3 left-3 bg-cream/90 px-3 py-1 text-xs font-bold">Architectural reference</span></div>
    </article>)}</div>
  </div></section>;
}
