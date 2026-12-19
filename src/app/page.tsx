import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="bg-gray-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">

            <span className="font-semibold text-blue-600">
              Welcome to Fixigoz
            </span>

            <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">
              Professional Services You Can Trust
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              Discover our services and find the right solution for your needs.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/services"
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white"
              >
                Explore Services
              </Link>

              <Link
                href="/contact"
                className="rounded-lg border border-gray-300 px-6 py-3 font-semibold"
              >
                Contact Us
              </Link>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}