import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn more about Fixigoz and our services.",
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <h1 className="text-4xl font-bold">About Fixigoz</h1>

      <p className="mt-6 max-w-3xl leading-8 text-gray-600">
        Replace this content with the complete About Us content
        from the original website.
      </p>
    </section>
  );
}