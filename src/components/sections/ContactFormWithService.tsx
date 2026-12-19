"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ContactForm from "@/components/sections/ContactForm";
const labels:Record<string,string>={printing:"Printing & Stationery",gifting:"Corporate & Personal Gifting","flower-jewellery":"Flower Jewellery","event-decoration":"Event Decoration","digital-marketing":"Digital Marketing",landscaping:"Landscaping"};
function FormFromQuery(){const params=useSearchParams();const service=params.get("service")??"";return <ContactForm initialService={labels[service]??""}/>;}
export default function ContactFormWithService(){return <Suspense fallback={<div className="min-h-[520px] animate-pulse rounded-3xl border border-slate-200 bg-slate-50"/>}><FormFromQuery/></Suspense>;}
