"use client";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ChevronDown, ArrowUpRight, Phone, Sparkles, MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [["Home","/"],["About","/about"],["Services","/services"],["How it works","/how-it-works"],["Gallery","/gallery"],["Contact","/contact"]] as const;
const serviceLinks = [["Printing & Stationery","/services/printing","Print that makes an impression"],["Corporate & Personal Gifting","/services/gifting","Thoughtful gifts, well presented"],["Flower Jewellery","/services/flower-jewellery","Beautiful details for occasions"],["Event Decoration","/services/event-decoration","Spaces made memorable"],["Digital Marketing","/services/digital-marketing","Build a stronger digital presence"],["Landscaping","/services/landscaping","Bring outdoor spaces to life"]] as const;

export default function Header(){
 const [open,setOpen]=useState(false);
 const pathname=usePathname();
 const active=(href:string)=>href==="/" ? pathname==="/" : pathname===href || pathname.startsWith(href+"/");
 return <>
  <div className="bg-[#101d39] text-white">
   <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3 text-[10px] font-semibold tracking-wide lg:px-8 sm:text-[11px]">
    <p className="flex items-center gap-2 text-blue-100"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]"/>A dependable partner for business, celebrations & everyday spaces.</p>
    <a href="https://wa.me/919921216238" target="_blank" rel="noopener noreferrer" className="hidden items-center gap-1.5 font-extrabold text-amber-300 transition hover:text-white sm:inline-flex"><MessageCircle size={12}/> Let’s talk <ArrowUpRight size={12}/></a>
   </div>
  </div>
  <header className="site-header-shadow sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-2xl">
   <div className="mx-auto flex min-h-[96px] max-w-[1440px] items-center justify-between gap-5 px-5 lg:px-8">
    <Link href="/" aria-label="Fixigoz home" onClick={()=>setOpen(false)} className="group flex min-w-[170px] items-center">
     <Image src="/assets/fixigoz-logo.webp" alt="Fixigoz India Pvt. Ltd." width={210} height={105} priority className="h-[74px] w-auto object-contain transition duration-300 group-hover:scale-[1.025]"/>
    </Link>
    <nav aria-label="Main navigation" className="hidden h-full flex-1 items-center justify-center gap-3 xl:flex">
     {links.map(([label,href])=>label==="Services"?
      <div key={href} className="group relative flex h-full items-center">
       <Link href={href} aria-current={active(href)?"page":undefined} className={`header-nav-link rounded-full px-5 py-3.5 ${active(href)?"!text-[#1748a5]":""}`}>Services <ChevronDown size={14} className="ml-0.5 transition duration-300 group-hover:rotate-180"/></Link>
       <div className="header-services-panel invisible absolute left-1/2 top-[calc(100%-5px)] w-[520px] -translate-x-1/2 translate-y-3 rounded-[24px] border border-slate-100 bg-white/95 p-4 opacity-0 transition duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
        <div className="mb-3 flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#f1f5fd] to-[#fafbff] px-5 py-4"><div><p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[.18em] text-[#1748a5]"><Sparkles size={13}/> Explore our services</p><p className="mt-1 text-sm font-bold text-slate-700">One partner. Six ways to get it done.</p></div><Link href="/services" className="rounded-full bg-white p-2.5 text-[#1748a5] shadow-sm transition hover:-translate-y-0.5"><ArrowUpRight size={17}/></Link></div>
        <div className="grid grid-cols-2 gap-1">{serviceLinks.map(([n,u,desc],i)=><Link key={u} href={u} className="group/item rounded-2xl px-4 py-3 transition hover:bg-blue-50"><span className="mb-1 block text-[9px] font-black tracking-widest text-amber-500">0{i+1}</span><span className="block text-xs font-extrabold text-slate-800 group-hover/item:text-[#1748a5]">{n}</span><span className="mt-1 block text-[10px] leading-4 text-slate-500">{desc}</span></Link>)}</div>
       </div>
      </div>:<Link key={href} href={href} aria-current={active(href)?"page":undefined} className={`header-nav-link rounded-full px-3.5 py-3 ${active(href)?"!text-[#1748a5]":""}`}>{label}</Link>)}
    </nav>
    <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
     <a href="tel:+919921216238" aria-label="Call Fixigoz at +91 99212 16238" className="group hidden items-center gap-2.5 rounded-full border border-slate-200 bg-white px-3.5 py-2.5 transition duration-300 hover:border-emerald-200 hover:bg-emerald-50 xl:inline-flex"><span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-50 text-emerald-700 transition group-hover:bg-white"><Phone size={14}/></span><span><span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Talk to our team</span><span className="mt-0.5 block text-[12px] font-extrabold text-slate-700">+91 99212 16238</span></span></a>
     <Link href="/contact" className="header-quote inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#123a91] to-[#2457bd] px-6 py-3.5 text-[12px] font-black text-white sm:px-7 sm:py-[17px]">Get a quote <ArrowUpRight size={15}/></Link>
     <button type="button" className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-800 shadow-sm lg:hidden" onClick={()=>setOpen(v=>!v)} aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="mobile-nav">{open?<X size={21}/>:<Menu size={21}/>}</button>
    </div>
   </div>
   {open&&<nav id="mobile-nav" aria-label="Mobile navigation" className="grid gap-1 border-t border-slate-100 bg-white px-5 py-4 shadow-xl lg:hidden">
    {links.map(([n,u])=><Link key={u} href={u} aria-current={active(u)?"page":undefined} onClick={()=>setOpen(false)} className={`rounded-xl px-3 py-3 text-sm font-extrabold transition hover:bg-blue-50 hover:text-[#1748a5] ${active(u)?"bg-blue-50 text-[#1748a5]":"text-slate-700"}`}>{n}</Link>)}
    <div className="border-t border-slate-100 pt-2"><p className="px-3 py-2 text-[10px] font-black uppercase tracking-widest text-slate-400">Our services</p>{serviceLinks.map(([n,u])=><Link key={u} href={u} onClick={()=>setOpen(false)} className="block rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-600 hover:bg-blue-50">{n}</Link>)}</div>
    <a href="tel:+919921216238" className="mt-2 rounded-xl bg-emerald-50 px-3 py-3 text-sm font-extrabold text-emerald-800">Call +91 99212 16238</a>
   </nav>}
  </header>
 </>;
}
