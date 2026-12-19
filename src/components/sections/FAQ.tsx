"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
const items=[
 ["What services does Fixigoz offer?","Fixigoz brings together printing and stationery, corporate and personal gifting, flower jewellery, event decoration, digital marketing and landscaping."],
 ["How do I request a quote?","Use the contact form to share your service interest, location and project details. You can also call or message the team on WhatsApp."],
 ["Do you work with businesses and individuals?","The services cover business requirements as well as personal occasions. Share your use case and the team can discuss the best next step."],
 ["Do you provide services outside Pune?","Pune is the listed business location. Share your project location in the enquiry form so the team can confirm service availability."],
 ["How long does a project take?","Timelines depend on the service, scope, quantity, customisation and availability. A timeline can be discussed once the brief is understood."],
 ["Are the gallery images actual Fixigoz projects?","The current gallery uses illustrative stock imagery for inspiration. It does not claim to show completed Fixigoz client projects."]
];
export default function FAQ(){const [active,setActive]=useState<number|null>(0);return <section className="mx-auto max-w-5xl px-6 py-24"><div className="mb-10 text-center"><p className="eyebrow justify-center">Good to know</p><h2 className="section-heading mt-4">A few things you may be wondering.</h2></div><div className="divide-y divide-slate-200 border-y border-slate-200">{items.map(([q,a],i)=><div key={q}><button type="button" aria-expanded={active===i} onClick={()=>setActive(active===i?null:i)} className="flex w-full items-center justify-between gap-5 py-6 text-left text-sm font-extrabold text-slate-900 sm:text-base">{q}<ChevronDown size={19} className={`shrink-0 text-[#1748a5] transition ${active===i?"rotate-180":""}`}/></button>{active===i&&<p className="max-w-3xl pb-6 pr-10 text-sm leading-7 text-slate-600">{a}</p>}</div>)}</div></section>}
