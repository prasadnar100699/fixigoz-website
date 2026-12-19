"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function ContactForm({ initialService = "" }: { initialService?: string }) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    const body = new URLSearchParams();
    new FormData(event.currentTarget).forEach((value, key) => {
      if (typeof value === "string") body.append(key, value);
    });

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!response.ok) throw new Error("The enquiry could not be sent. Please try again.");
      router.push("/thank-you");
    } catch {
      setError("We couldn’t send your enquiry right now. Please call +91 99212 16238 or email inquiry@fixigoz.com.");
      setSubmitting(false);
    }
  }

  return (
    <form name="fixigoz-inquiry" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
      <input type="hidden" name="form-name" value="fixigoz-inquiry" />
      <p className="hidden"><label>Leave this field empty <input name="bot-field" /></label></p>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold">Your name *<input name="name" required autoComplete="name" placeholder="Enter your name" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal" /></label>
        <label className="grid gap-2 text-sm font-bold">Phone number *<input name="phone" type="tel" required autoComplete="tel" placeholder="+91" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal" /></label>
        <label className="grid gap-2 text-sm font-bold">Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal" /></label>
        <label className="grid gap-2 text-sm font-bold">Company / organization<input name="company" placeholder="Optional" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal" /></label>
        <label className="grid gap-2 text-sm font-bold sm:col-span-2">Service you’re interested in<select name="service" defaultValue={initialService} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal"><option value="">Select a service</option><option>Printing &amp; Stationery</option><option>Corporate &amp; Personal Gifting</option><option>Flower Jewellery</option><option>Event Decoration</option><option>Digital Marketing</option><option>Landscaping</option><option>Other / Not sure yet</option></select></label>
        <label className="grid gap-2 text-sm font-bold sm:col-span-2">Preferred way to contact you<select name="preferred-contact" defaultValue="Phone or WhatsApp" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal"><option>Phone or WhatsApp</option><option>Phone call</option><option>WhatsApp message</option><option>Email</option></select></label>\n        <label className="grid gap-2 text-sm font-bold sm:col-span-2">City / location<input name="location" placeholder="Where is the service required?" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal" /></label>
        <label className="grid gap-2 text-sm font-bold sm:col-span-2">Tell us about your requirement *<textarea name="details" required rows={5} placeholder="A few details about your project, quantity, event date or goals…" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal" /></label>
      </div>
      <p className="my-5 text-xs leading-6 text-slate-500">By submitting, you agree that Fixigoz may contact you about this enquiry. Please do not include sensitive personal information.</p>
      {error ? <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}
      <button type="submit" disabled={submitting} className="rounded-full bg-[#123a91] px-8 py-4 text-sm font-extrabold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60">{submitting ? "Sending…" : "Send enquiry ↗"}</button>
    </form>
  );
}
