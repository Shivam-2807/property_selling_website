import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Heart,
  ArrowUpRight,
} from "lucide-react";
import { useState, useEffect } from "react";
import axios from "axios";

const Properties = () => {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/properties")
      .then((res) => {
        console.log(res.data);
        setProperties(res.data.properties);
      })
      .catch((err) => {
        console.log("Error fetching properties:", err);
      });
  }, []);

  return (
    <main className="min-h-screen bg-[#f5f5f2] px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              Properties
            </p>

            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-gray-950 sm:text-5xl">
              Find your
              <span className="text-gray-400"> perfect place.</span>
            </h1>
          </div>

          <p className="hidden text-sm text-gray-400 sm:block">
            {properties.length} properties
          </p>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {properties.map((property) => (
            <article
              key={property._id}
              className="group overflow-hidden rounded-3xl border border-black/5 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.10)]"
            >

              {/* Image */}
              <div className="relative overflow-hidden">

                <img
                  src={property.image}
                  alt={property.title}
                  className="h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Property Type */}
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium backdrop-blur-md">
                  For Sale
                </span>

                {/* Favorite */}
                <button className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-700 backdrop-blur-md transition hover:bg-black hover:text-white">
                  <Heart size={16} />
                </button>

                {/* Price */}
                <div className="absolute bottom-4 left-4 rounded-xl bg-black/80 px-3.5 py-2 text-white backdrop-blur-md">
                  <p className="text-sm font-semibold">
                    ₹ {property.cost}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">

                {/* Title */}
                <h2 className="truncate text-base font-semibold text-gray-950">
                  {property.title}
                </h2>

                {/* Location */}
                <div className="mt-2 flex items-center gap-1.5 text-xs text-gray-400">
                  <MapPin size={13} />
                  {property.location}
                </div>

                {/* Details */}
                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4 text-[11px] text-gray-500">

                  <span className="flex items-center gap-1">
                    <BedDouble size={14} />
                    {property.beds} Beds
                  </span>

                  <span className="flex items-center gap-1">
                    <Bath size={14} />
                    {property.baths} Baths
                  </span>

                  <span className="flex items-center gap-1">
                    <Maximize size={13} />
                    {property.fts} ft²
                  </span>

                </div>

                {/* Button */}
                <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gray-100 py-2.5 text-xs font-medium transition hover:bg-black hover:text-white">
                  View Property
                  <ArrowUpRight size={15} />
                </button>

              </div>
            </article>
          ))}

        </div>

      </div>
    </main>
  );
};

export default Properties;

