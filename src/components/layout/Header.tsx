"use client";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ChevronDown, ArrowUpRight, Phone, Sparkles } from "lucide-react";
import { useState } from "react";

const links = [["Home","/"],["About","/about"],["Services","/services"],["How it works","/how-it-works"],["Gallery","/gallery"],["Contact","/contact"]] as const;
const serviceLinks = [["Printing & Stationery","/services/printing"],["Corporate & Personal Gifting","/services/gifting"],["Flower Jewellery","/services/flower-jewellery"],["Event Decoration","/services/event-decoration"],["Digital Marketing","/services/digital-marketing"],["Landscaping","/services/landscaping"]] as const;

export default function Header(){
 const [open,setOpen]=useState(false);
 return <>
  <div className="relative overflow-hidden bg-[#101d39] px-5 py-2.5 text-center text-[10px] font-bold tracking-[.08em] text-blue-100 sm:text-[11px]">
   <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]"/>
   YOUR IDEAS, OUR COMMITMENT — ONE PARTNER FOR THE DETAILS THAT MATTER.
   <a href="https://wa.me/919921216238" target="_blank" rel="noopener noreferrer" className="ml-3 font-black text-amber-300 transition hover:text-white">LET’S TALK ↗</a>
  </div>
  <header className="site-header-shadow sticky top-0 z-50 border-b border-slate-100/80 bg-white/90 backdrop-blur-2xl">
   <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-5 px-5 py-2.5 lg:px-8">
    <Link href="/" aria-label="Fixigoz home" onClick={()=>setOpen(false)} className="relative shrink-0">
     <Image src="/assets/fixigoz-logo.webp" alt="Fixigoz India Pvt. Ltd." width={180} height={90} priority className="h-[58px] w-auto object-contain"/>
    </Link>
    <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
     {links.map(([label,href])=>label==="Services"?
      <div key={href} className="group relative py-4">
       <Link href={href} className="header-nav-link">Services <ChevronDown size={14} className="transition group-hover:rotate-180"/></Link>
       <div className="header-services-panel invisible absolute left-1/2 top-[88%] w-[310px] -translate-x-1/2 translate-y-3 rounded-[22px] border border-slate-100 bg-white/95 p-3 opacity-0 transition duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
        <div className="mb-2 rounded-xl bg-[#f3f6fc] px-4 py-3"><p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[.18em] text-[#1748a5]"><Sparkles size={13}/> Explore what we do</p><p className="mt-1 text-xs text-slate-500">Six services. One thoughtful partner.</p></div>
        <div className="grid grid-cols-2 gap-1">{serviceLinks.map(([n,u],i)=><Link key={u} href={u} className="rounded-xl px-3 py-3 text-[11px] font-extrabold leading-4 text-slate-600 transition hover:bg-blue-50 hover:text-[#1748a5]"><span className="mb-1 block text-[9px] font-black tracking-widest text-amber-500">0{i+1}</span>{n}</Link>)}</div>
       </div>
      </div>:<Link key={href} href={href} className="header-nav-link">{label}</Link>)}
    </nav>
    <div className="flex shrink-0 items-center gap-3">
     <a href="tel:+919921216238" className="hidden items-center gap-2 rounded-full border border-slate-200 px-3.5 py-2.5 text-[11px] font-extrabold text-slate-600 transition hover:border-emerald-200 hover:bg-emerald-50 xl:inline-flex"><Phone size={14} className="text-emerald-600"/> +91 99212 16238</a>
     <Link href="/contact" className="header-quote hidden items-center gap-2 rounded-full bg-gradient-to-r from-[#123a91] to-[#2457bd] px-5 py-3.5 text-[11px] font-black text-white sm:inline-flex">Get a quote <ArrowUpRight size={15}/></Link>
     <button type="button" className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-800 shadow-sm lg:hidden" onClick={()=>setOpen(v=>!v)} aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="mobile-nav">{open?<X size={21}/>:<Menu size={21}/>}</button>
    </div>
   </div>
   {open&&<nav id="mobile-nav" aria-label="Mobile navigation" className="grid gap-1 border-t border-slate-100 bg-white px-5 py-4 shadow-xl lg:hidden">
    {links.map(([n,u])=><Link key={u} href={u} onClick={()=>setOpen(false)} className="rounded-xl px-3 py-3 text-sm font-extrabold text-slate-700 transition hover:bg-blue-50 hover:text-[#1748a5]">{n}</Link>)}
    <div className="border-t border-slate-100 pt-2"><p className="px-3 py-2 text-[10px] font-black uppercase tracking-widest text-slate-400">Our services</p>{serviceLinks.map(([n,u])=><Link key={u} href={u} onClick={()=>setOpen(false)} className="block rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-600 hover:bg-blue-50">{n}</Link>)}</div>
    <a href="tel:+919921216238" className="mt-2 rounded-xl bg-emerald-50 px-3 py-3 text-sm font-extrabold text-emerald-800">Call +91 99212 16238</a>
   </nav>}
  </header>
 </>;
}
