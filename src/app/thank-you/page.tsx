import type { Metadata } from "next";
import Link from "next/link";
export const metadata:Metadata={title:"Thank You",robots:{index:false,follow:false}};
export default function ThankYou(){return <section className="mx-auto max-w-3xl px-6 py-28 text-center"><span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green-100 text-3xl text-green-700">✓</span><h1 className="mt-7 text-5xl font-black">Thank you for reaching out.</h1><p className="mt-5 leading-8 text-slate-600">Your enquiry has been submitted. The Fixigoz team will review the details and get back to you.</p><Link href="/" className="mt-8 inline-flex rounded-full bg-[#123a91] px-7 py-4 text-sm font-bold text-white">Back to home ↗</Link></section>}
