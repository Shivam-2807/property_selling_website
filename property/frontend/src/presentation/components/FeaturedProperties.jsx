import {
  ArrowUpRight,
  Heart,
  MapPin,
  BedDouble,
  Bath,
  Maximize,
} from "lucide-react";

const properties = [
  {
    id: 1,
    title: "Modern Hillside Villa",
    location: "Dehradun, Uttarakhand",
    price: "₹1.85 Cr",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
    beds: 4,
    baths: 3,
    area: "2,850 sq.ft",
    type: "Villa",
  },
  {
    id: 2,
    title: "Minimalist City Apartment",
    location: "Noida, Uttar Pradesh",
    price: "₹92 Lakh",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    beds: 3,
    baths: 2,
    area: "1,650 sq.ft",
    type: "Apartment",
  },
  {
    id: 3,
    title: "Contemporary Family Home",
    location: "Chandigarh",
    price: "₹1.25 Cr",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
    beds: 4,
    baths: 3,
    area: "2,200 sq.ft",
    type: "House",
  },
];

const FeaturedProperties = () => {
  return (
    <section className="bg-white px-5 py-20 lg:px-8 lg:py-28">

      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              Featured Properties
            </p>

            <h2 className="max-w-2xl text-4xl font-semibold tracking-[-0.04em] text-gray-950 sm:text-5xl">
              Spaces worth
              <span className="text-gray-400"> coming home to.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
              Explore our handpicked collection of properties,
              selected for their location, design, and value.
            </p>
          </div>

          {/* View All */}
          <button className="group flex w-fit items-center gap-2 rounded-full border border-gray-200 px-5 py-3 text-sm font-medium transition hover:border-black hover:bg-black hover:text-white">
            View all properties

            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>

        </div>

        {/* Property Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {properties.map((property) => (
            <article
              key={property.id}
              className="group overflow-hidden rounded-3xl border border-gray-100 bg-white transition duration-500 hover:-translate-y-1 hover:shadow-[0_25px_70px_rgba(0,0,0,0.10)]"
            >

              {/* Image */}
              <div className="relative overflow-hidden">

                <img
                  src={property.image}
                  alt={property.title}
                  className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
                />

                {/* Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />

                {/* Type */}
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-gray-800 backdrop-blur-md">
                  {property.type}
                </span>

                {/* Favourite */}
                <button
                  aria-label={`Save ${property.title}`}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-700 backdrop-blur-md transition hover:bg-black hover:text-white"
                >
                  <Heart size={17} />
                </button>

                {/* Price */}
                <div className="absolute bottom-4 left-4 rounded-xl bg-black/80 px-4 py-2.5 text-white backdrop-blur-md">
                  <p className="text-sm font-semibold">
                    {property.price}
                  </p>
                </div>

              </div>

              {/* Content */}
              <div className="p-5">

                <h3 className="text-lg font-semibold tracking-tight text-gray-950">
                  {property.title}
                </h3>

                <div className="mt-2 flex items-center gap-1.5 text-sm text-gray-400">
                  <MapPin size={14} />
                  {property.location}
                </div>

                {/* Details */}
                <div className="mt-5 flex items-center gap-5 border-t border-gray-100 pt-4 text-xs text-gray-500">

                  <div className="flex items-center gap-1.5">
                    <BedDouble size={15} />
                    {property.beds} Beds
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Bath size={15} />
                    {property.baths} Baths
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Maximize size={14} />
                    {property.area}
                  </div>

                </div>

              </div>

            </article>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex justify-center">
          <button className="group flex items-center gap-2 rounded-full bg-gray-100 px-6 py-3 text-sm font-medium text-gray-900 transition hover:bg-black hover:text-white">
            Explore more properties

            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>
        </div>

      </div>
    </section>
  );
};

export default FeaturedProperties;