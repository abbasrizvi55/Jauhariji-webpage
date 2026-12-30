"use client";
import { useState } from "react";

export function FAQList({ items }: { items: Array<{ question: string; answer: string }> }) { const [open, setOpen] = useState<number | null>(0); return <div className="mt-10 space-y-3">{items.map((item, index) => <div className="card faq-entry overflow-hidden" key={item.question}><button className="flex w-full items-center justify-between p-5 text-left font-bold" onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}>{item.question}<span className="faq-mark text-xl text-maroon">{open === index ? "−" : "+"}</span></button>{open === index && <p className="px-5 pb-5 leading-7 text-ink/70">{item.answer}</p>}</div>)}</div>; }
