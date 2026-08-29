import {
  ArrowUpRight
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-white">

      {/* Newsletter / CTA */}
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="rounded-3xl bg-white/5 p-8 md:p-12">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">

            <div className="max-w-xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-white/40">
                Stay Updated
              </p>

              <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
                Find your next
                <span className="text-white/40"> perfect place.</span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-6 text-white/50">
                Get the latest property listings, market updates,
                and exclusive opportunities directly in your inbox.
              </p>
            </div>

            {/* Newsletter */}
            <div className="w-full max-w-md">
              <div className="flex rounded-full border border-white/10 bg-white/5 p-1.5">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="min-w-0 flex-1 bg-transparent px-5 text-sm text-white outline-none placeholder:text-white/30"
                />

                <button className="flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-gray-200">
                  Subscribe
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-5 pb-12 lg:px-8">

        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-5">

          {/* Brand */}
          <div className="lg:col-span-2">
            <a
              href="/"
              className="flex items-center gap-2"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white font-bold text-black">
                P
              </div>

              <span className="text-xl font-bold tracking-tight">
                Proper<span className="text-white/40">ty</span>
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-6 text-white/40">
              A smarter way to discover, buy, sell, and manage
              properties. Find spaces that feel like home.
            </p>

            {/* Social */}
            <div className="mt-6 flex gap-2">
              {[
        
              ].map(({ icon: label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-5 text-sm font-semibold">
              Explore
            </h3>

            <ul className="space-y-3 text-sm text-white/40">
              <li>
                <a href="/" className="transition hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="/properties" className="transition hover:text-white">
                  Properties
                </a>
              </li>
              <li>
                <a href="/agents" className="transition hover:text-white">
                  Find Agents
                </a>
              </li>
              <li>
                <a href="/about" className="transition hover:text-white">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-5 text-sm font-semibold">
              Services
            </h3>

            <ul className="space-y-3 text-sm text-white/40">
              <li>
                <a href="#" className="transition hover:text-white">
                  Buy Property
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-white">
                  Sell Property
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-white">
                  Rent Property
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-white">
                  Property Valuation
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 text-sm font-semibold">
              Company
            </h3>

            <ul className="space-y-3 text-sm text-white/40">
              <li>
                <a href="#" className="transition hover:text-white">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-white">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-white">
                  Terms
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-4 pt-8 text-xs text-white/30 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {new Date().getFullYear()} Property. All rights reserved.
          </p>

          <div className="flex gap-6">
            <span>Made for modern living.</span>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;