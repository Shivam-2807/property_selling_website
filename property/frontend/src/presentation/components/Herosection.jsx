import {
  Search,
  MapPin,
  Home,
  ArrowRight,
  Play,
} from "lucide-react";

const Herosection = () => {
  return (
    <section className="relative overflow-hidden bg-[#f5f5f2]">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-black/[0.03] blur-3xl" />

      <div className="mx-auto max-w-7xl px-5 pb-16 pt-12 lg:px-8 lg:pb-24 lg:pt-20">

        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">

          {/* LEFT CONTENT */}
          <div>

            {/* Small Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-medium text-gray-600 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              2,500+ properties available
            </div>

            {/* Heading */}
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-gray-950 sm:text-6xl lg:text-7xl">
              Find a place
              <br />

              <span className="text-gray-400">
                you’ll love to live.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base leading-7 text-gray-500 sm:text-lg">
              Discover beautiful homes, apartments, and commercial
              spaces in the locations that matter to you.
            </p>

            {/* Search Card */}
            <div className="mt-8 max-w-2xl rounded-2xl border border-black/5 bg-white p-2 shadow-[0_20px_60px_rgba(0,0,0,0.08)]">

              <div className="grid gap-2 sm:grid-cols-[1fr_auto]">

                {/* Search Input */}
                <div className="flex items-center gap-3 rounded-xl bg-gray-50 px-4 py-3.5">

                  <MapPin
                    size={19}
                    className="shrink-0 text-gray-400"
                  />

                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">
                      Location
                    </p>

                    <input
                      type="text"
                      placeholder="Search city or location"
                      className="mt-0.5 w-full bg-transparent text-sm font-medium text-gray-900 outline-none placeholder:text-gray-400"
                    />
                  </div>
                </div>

                {/* Search Button */}
                <button className="flex items-center justify-center gap-2 rounded-xl bg-black px-7 py-4 text-sm font-medium text-white transition hover:bg-gray-800">
                  <Search size={17} />
                  Search
                </button>

              </div>
            </div>

            {/* Stats */}
            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-5">

              <div>
                <p className="text-2xl font-semibold text-gray-950">
                  12K+
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Properties
                </p>
              </div>

              <div className="h-10 w-px bg-black/10" />

              <div>
                <p className="text-2xl font-semibold text-gray-950">
                  4.8K+
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Happy Clients
                </p>
              </div>

              <div className="h-10 w-px bg-black/10" />

              <div>
                <p className="text-2xl font-semibold text-gray-950">
                  150+
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Locations
                </p>
              </div>

            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">

            {/* Main Image */}
            <div className="relative overflow-hidden rounded-[2rem]">

              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85"
                alt="Modern luxury house"
                className="h-[500px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[600px]"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              {/* Property Info */}
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-white/90 p-4 backdrop-blur-xl">

                <div className="flex items-center justify-between gap-4">

                  <div>
                    <p className="text-xs text-gray-500">
                      Featured Property
                    </p>

                    <h3 className="mt-1 text-lg font-semibold text-gray-900">
                      Modern Hillside Villa
                    </h3>

                    <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                      <MapPin size={13} />
                      Dehradun, Uttarakhand
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-lg font-semibold text-gray-900">
                      ₹1.85 Cr
                    </p>

                    <p className="text-xs text-gray-400">
                      4 Beds · 3 Baths
                    </p>
                  </div>

                </div>

              </div>
            </div>

            {/* Floating Property Badge */}
            <div className="absolute -left-5 top-10 hidden rounded-2xl border border-black/5 bg-white p-4 shadow-xl sm:block">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100">
                  <Home size={19} />
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Property Type
                  </p>

                  <p className="text-sm font-semibold">
                    Villa
                  </p>
                </div>

              </div>
            </div>

            {/* Floating Play Button */}
            <button
              aria-label="Watch property tour"
              className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg transition hover:scale-105"
            >
              <Play
                size={17}
                className="ml-0.5 fill-black"
              />
            </button>

          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-black/10 pt-7 sm:flex-row sm:items-center">

          <p className="text-sm text-gray-400">
            Looking to sell your property?
          </p>

          <button className="group flex items-center gap-2 text-sm font-semibold text-gray-900">
            List your property
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>

        </div>

      </div>
    </section>
  );
};

export default Herosection;