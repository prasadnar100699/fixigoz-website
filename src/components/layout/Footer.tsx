import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">

        <div>
          <h2 className="text-2xl font-bold">Fixigoz</h2>
          <p className="mt-4 text-sm text-gray-400">
            Your trusted destination for professional services.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">Quick Links</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-gray-400">
            <Link href="/about">About Us</Link>
            <Link href="/services">Services</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="font-semibold">Legal</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-gray-400">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms & Conditions</Link>
          </div>
        </div>

      </div>

      <div className="border-t border-gray-800 px-6 py-5 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Fixigoz. All rights reserved.
      </div>
    </footer>
  );
}