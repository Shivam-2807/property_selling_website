import {
  Search,
  MapPin,
  Star,
  ArrowUpRight,
  Phone,
  Mail,
} from "lucide-react";

const Agents = () => {
  return (
    <main className="min-h-screen bg-[#f5f5f2]">

      {/* ================= HEADER ================= */}
      <section className="px-5 pb-12 pt-16 lg:px-8 lg:pb-16 lg:pt-24">
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                Our Agents
              </p>

              <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.05em] text-gray-950 sm:text-6xl lg:text-7xl">
                Meet the people
                <br />
                <span className="text-gray-400">
                  behind your next move.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
                Connect with experienced property experts who
                understand the market and know the right places.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-sm">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100">
                <Star size={18} />
              </div>

              <div>
                <p className="text-sm font-semibold">
                  4.9 / 5
                </p>

                <p className="text-xs text-gray-400">
                  Average agent rating
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* ================= SEARCH ================= */}
      <section className="px-5 pb-10 lg:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="rounded-2xl border border-black/5 bg-white p-2 shadow-sm">

            <div className="grid gap-2 md:grid-cols-[1fr_auto_auto]">

              {/* Search */}
              <div className="flex items-center gap-3 rounded-xl bg-gray-50 px-4">

                <Search
                  size={19}
                  className="shrink-0 text-gray-400"
                />

                <input
                  type="text"
                  placeholder="Search agents by name or location..."
                  className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-gray-400"
                />

              </div>


              {/* Location */}
              <select className="rounded-xl bg-gray-50 px-5 py-4 text-sm text-gray-600 outline-none">
                <option>All Locations</option>
                <option>Dehradun</option>
                <option>Delhi</option>
                <option>Noida</option>
                <option>Gurgaon</option>
                <option>Chandigarh</option>
              </select>


              {/* Find */}
              <button className="flex items-center justify-center gap-2 rounded-xl bg-black px-7 py-4 text-sm font-medium text-white transition hover:bg-gray-800">
                <Search size={17} />
                Find Agent
              </button>

            </div>

          </div>

        </div>
      </section>


      {/* ================= TOP BAR ================= */}
      <section className="px-5 pb-6 lg:px-8">

        <div className="mx-auto flex max-w-7xl items-center justify-between">

          <p className="text-sm text-gray-500">
            <span className="font-semibold text-gray-900">
              120+
            </span>{" "}
            property experts
          </p>

          <select className="rounded-lg bg-transparent px-2 py-2 text-sm text-gray-600 outline-none">
            <option>Recommended</option>
            <option>Highest Rated</option>
            <option>Most Properties</option>
            <option>Newest</option>
          </select>

        </div>

      </section>


      {/* ================= AGENT GRID ================= */}
      <section className="px-5 pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">


            {/* ================= AGENT CARD 1 ================= */}
            <article className="group overflow-hidden rounded-3xl border border-black/5 bg-white transition duration-500 hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(0,0,0,0.10)]">

              {/* Image */}
              <div className="relative overflow-hidden">

                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=85"
                  alt="Real estate agent"
                  className="h-[320px] w-full object-cover object-center transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                {/* Verified */}
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium backdrop-blur-md">
                  Verified Agent
                </span>

                {/* Rating */}
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-2 text-xs text-white backdrop-blur-md">
                  <Star
                    size={13}
                    className="fill-current"
                  />
                  4.9
                </div>

              </div>


              {/* Content */}
              <div className="p-5">

                <h2 className="text-lg font-semibold tracking-tight">
                  Arjun Mehta
                </h2>

                <p className="mt-1 text-xs font-medium text-gray-400">
                  Senior Property Consultant
                </p>

                <div className="mt-3 flex items-center gap-1.5 text-sm text-gray-400">
                  <MapPin size={14} />
                  Dehradun, Uttarakhand
                </div>


                {/* Stats */}
                <div className="mt-5 grid grid-cols-2 border-y border-gray-100 py-4">

                  <div>
                    <p className="text-base font-semibold text-gray-900">
                      86
                    </p>

                    <p className="mt-1 text-[11px] text-gray-400">
                      Properties
                    </p>
                  </div>

                  <div className="border-l border-gray-100 pl-5">
                    <p className="text-base font-semibold text-gray-900">
                      8 yrs
                    </p>

                    <p className="mt-1 text-[11px] text-gray-400">
                      Experience
                    </p>
                  </div>

                </div>


                {/* Actions */}
                <div className="mt-4 flex gap-2">

                  <button className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition hover:border-black hover:text-black">
                    <Phone size={17} />
                  </button>

                  <button className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition hover:border-black hover:text-black">
                    <Mail size={17} />
                  </button>

                  <button className="group/button flex flex-1 items-center justify-center gap-2 rounded-xl bg-gray-100 text-xs font-medium transition hover:bg-black hover:text-white">
                    View Profile
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
                    />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Agents;