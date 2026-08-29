import {
  ArrowUpRight,
  Building2,
  Users,
  ShieldCheck,
  MapPin,
} from "lucide-react";

const About = () => {
  return (
    <main className="bg-[#f5f5f2] text-gray-950">

      {/* ================= HERO ================= */}
      <section className="px-5 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="mx-auto max-w-7xl">

          <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">

            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                About Property
              </p>

              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-6xl lg:text-8xl">
                We make finding
                <br />
                <span className="text-gray-400">
                  your place simpler.
                </span>
              </h1>
            </div>

            <div className="max-w-md lg:pb-2">
              <p className="text-base leading-7 text-gray-500">
                Property is a modern real-estate platform built to
                make buying, selling, and discovering property
                easier, faster, and more transparent.
              </p>

              <button className="group mt-6 flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800">
                Explore properties

                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </button>
            </div>

          </div>

        </div>
      </section>


      {/* ================= IMAGE ================= */}
      <section className="px-5 lg:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="relative overflow-hidden rounded-[2rem]">

            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85"
              alt="Modern luxury property"
              className="h-[450px] w-full object-cover sm:h-[550px] lg:h-[650px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-between gap-6 text-white md:flex-row md:items-end">

              <div>
                <p className="text-sm text-white/60">
                  Our philosophy
                </p>

                <h2 className="mt-2 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
                  Great spaces create better lives.
                </h2>
              </div>

              <div className="rounded-2xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-xl">
                <p className="text-2xl font-semibold">
                  12K+
                </p>

                <p className="mt-1 text-xs text-white/60">
                  Properties listed
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* ================= STORY ================= */}
      <section className="px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              Our Story
            </p>

            <h2 className="mt-4 max-w-xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Real estate should feel
              <span className="text-gray-400"> effortless.</span>
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-7 text-gray-500 sm:text-base">

            <p>
              Searching for a property can often feel complicated.
              Endless listings, unclear information, and complicated
              processes make an important decision unnecessarily
              difficult.
            </p>

            <p>
              We created Property with a simple idea: bring great
              properties and the people looking for them together
              through a better digital experience.
            </p>

            <p>
              From discovering a home to connecting with the right
              people, every part of the platform is designed around
              clarity, trust, and simplicity.
            </p>

          </div>

        </div>
      </section>


      {/* ================= VALUES ================= */}
      <section className="border-y border-black/5 bg-white px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              What We Believe
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Built around
              <span className="text-gray-400"> trust.</span>
            </h2>
          </div>


          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">

            {/* Card 1 */}
            <div className="rounded-3xl bg-[#f5f5f2] p-7">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-white">
                <ShieldCheck size={21} />
              </div>

              <h3 className="mt-7 text-lg font-semibold">
                Transparency
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Clear property information and straightforward
                experiences from discovery to decision.
              </p>

            </div>


            {/* Card 2 */}
            <div className="rounded-3xl bg-[#f5f5f2] p-7">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-white">
                <Users size={21} />
              </div>

              <h3 className="mt-7 text-lg font-semibold">
                People First
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                We design every interaction around the people
                making important property decisions.
              </p>

            </div>


            {/* Card 3 */}
            <div className="rounded-3xl bg-[#f5f5f2] p-7">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-white">
                <Building2 size={21} />
              </div>

              <h3 className="mt-7 text-lg font-semibold">
                Better Spaces
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                We help people discover spaces that match their
                lifestyle, needs, and ambitions.
              </p>

            </div>


            {/* Card 4 */}
            <div className="rounded-3xl bg-[#f5f5f2] p-7">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-white">
                <MapPin size={21} />
              </div>

              <h3 className="mt-7 text-lg font-semibold">
                Local Expertise
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Combining technology with local knowledge to
                help you find the right location.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* ================= STATS ================= */}
      <section className="bg-black px-5 py-20 text-white lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

            <div>
              <p className="text-4xl font-semibold tracking-tight">
                12K+
              </p>
              <p className="mt-2 text-sm text-white/40">
                Properties
              </p>
            </div>

            <div>
              <p className="text-4xl font-semibold tracking-tight">
                4.8K+
              </p>
              <p className="mt-2 text-sm text-white/40">
                Happy Clients
              </p>
            </div>

            <div>
              <p className="text-4xl font-semibold tracking-tight">
                150+
              </p>
              <p className="mt-2 text-sm text-white/40">
                Locations
              </p>
            </div>

            <div>
              <p className="text-4xl font-semibold tracking-tight">
                98%
              </p>
              <p className="mt-2 text-sm text-white/40">
                Client Satisfaction
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ================= CTA ================= */}
      <section className="px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="rounded-[2rem] bg-white p-8 text-center shadow-sm sm:p-14 lg:p-20">

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              Start Your Search
            </p>

            <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Your next chapter
              <span className="text-gray-400">
                {" "}starts here.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
              Explore thousands of properties and find a place
              that feels right for you.
            </p>

            <button className="group mt-8 inline-flex items-center gap-2 rounded-full bg-black px-6 py-3.5 text-sm font-medium text-white transition hover:bg-gray-800">
              Browse properties

              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>

          </div>

        </div>
      </section>

    </main>
  );
};

export default About;