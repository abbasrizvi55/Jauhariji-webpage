import Link from "next/link";
import { HeritageMotif } from "@/components/HeritageMotif";

export default function NotFound() {
  return <section className="section not-found-section text-center"><div className="container not-found-niche">
    <HeritageMotif kind="lotus" className="not-found-lotus" />
    <div className="eyebrow">A little detour</div>
    <h1 className="display mt-4 text-6xl font-bold text-maroon">404</h1>
    <p className="mt-4 text-lg">This page wandered off. Let’s get you back to something sweet.</p>
    <Link href="/" className="button button-primary mt-8">Back home →</Link>
  </div></section>;
}
