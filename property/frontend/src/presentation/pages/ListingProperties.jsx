import {
  ArrowLeft,
  ImagePlus,
  MapPin,
  Home,
  BedDouble,
  Bath,
  Maximize,
  IndianRupee,
  Upload,
  X,
} from "lucide-react";

import { useState } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import axios from "axios";

const ListingProperties = () => {
  const navigate = useNavigate();

  const [imagePreview, setImagePreview] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // ================= REACT HOOK FORM =================

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // ================= IMAGE SELECT =================

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    // Check file type
    if (!file.type.startsWith("image/")) {
      alert("Please select an image");
      return;
    }

    // Check file size
    if (file.size > 10 * 1024 * 1024) {
      alert("Image size should be less than 10MB");
      return;
    }

    setImageFile(file);

    // Preview
    const preview = URL.createObjectURL(file);
    setImagePreview(preview);
  };

  // ================= REMOVE IMAGE =================

  const removeImage = () => {
    setImageFile(null);
    setImagePreview("");
  };

  // ================= SUBMIT =================

  const onSubmit = async (data) => {
    if (!imageFile) {
      alert("Please choose a property photo");
      return;
    }

    try {
      setLoading(true);

      // Create multipart/form-data
      const formData = new FormData();

      formData.append("image", imageFile);
      formData.append("title", data.title);
      formData.append("cost", data.cost);
      formData.append("location", data.location);
      formData.append("beds", data.beds);
      formData.append("baths", data.baths);
      formData.append("fts", data.fts);

      console.log("Sending form data...");

      const response = await axios.post(
        "http://localhost:3000/listingproperties",
        formData
      );

      console.log("Property created:", response.data);

      alert("Property listed successfully!");

      navigate("/");

    } catch (error) {
      console.error("Property listing error:", error);

      if (error.response) {
        alert(
          error.response.data?.message ||
            "Failed to list property"
        );
      } else {
        alert("Server is not responding");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f5f5f2] px-5 py-10 lg:px-8 lg:py-16">

      <div className="mx-auto max-w-5xl">

        {/* ================= TOP ================= */}

        <div className="mb-10 flex items-center gap-4">

          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white transition hover:border-black"
          >
            <ArrowLeft size={18} />
          </button>

          <div>

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              Sell Property
            </p>

            <h1 className="mt-1 text-3xl font-semibold tracking-[-0.04em] text-gray-950 sm:text-4xl">
              List your property
            </h1>

          </div>

        </div>


        {/* ================= FORM ================= */}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-6 lg:grid-cols-[1fr_320px]"
        >

          {/* ================= LEFT ================= */}

          <div className="space-y-6">


            {/* ================= PROPERTY INFORMATION ================= */}

            <section className="rounded-3xl border border-black/5 bg-white p-6 sm:p-8">

              <div className="mb-7">

                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">
                  Step 01
                </p>

                <h2 className="mt-2 text-xl font-semibold">
                  Property information
                </h2>

                <p className="mt-1 text-sm text-gray-400">
                  Tell buyers about your property.
                </p>

              </div>


              <div className="grid gap-5">


                {/* TITLE */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Property title
                  </label>

                  <input
                    {...register("title", {
                      required: "Property title is required",
                    })}
                    type="text"
                    placeholder="e.g. Modern 3 BHK Villa"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none transition focus:border-black focus:bg-white"
                  />

                  {errors.title && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.title.message}
                    </p>
                  )}

                </div>


                {/* PROPERTY TYPE + LISTING TYPE */}

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Property type
                    </label>

                    <select
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-600 outline-none focus:border-black"
                    >
                      <option>Select type</option>
                      <option>Apartment</option>
                      <option>Villa</option>
                      <option>House</option>
                      <option>Office</option>
                      <option>Land</option>
                    </select>

                  </div>


                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Listing type
                    </label>

                    <select
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-600 outline-none focus:border-black"
                    >
                      <option>Select listing type</option>
                      <option>For Sale</option>
                      <option>For Rent</option>
                    </select>

                  </div>

                </div>


                {/* DESCRIPTION */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Description
                  </label>

                  <textarea
                    rows="6"
                    placeholder="Describe your property..."
                    className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none transition focus:border-black focus:bg-white"
                  />

                </div>

              </div>

            </section>


            {/* ================= LOCATION ================= */}

            <section className="rounded-3xl border border-black/5 bg-white p-6 sm:p-8">

              <div className="mb-7">

                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">
                  Step 02
                </p>

                <h2 className="mt-2 text-xl font-semibold">
                  Property location
                </h2>

                <p className="mt-1 text-sm text-gray-400">
                  Help buyers find where your property is located.
                </p>

              </div>


              <div className="grid gap-5">


                {/* LOCATION */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Location
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4">

                    <MapPin
                      size={18}
                      className="text-gray-400"
                    />

                    <input
                      {...register("location", {
                        required: "Location is required",
                      })}
                      type="text"
                      placeholder="Enter property location"
                      className="w-full bg-transparent py-3.5 text-sm outline-none"
                    />

                  </div>

                  {errors.location && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.location.message}
                    </p>
                  )}

                </div>


                {/* CITY / STATE / PIN */}

                <div className="grid gap-5 sm:grid-cols-3">

                  <input
                    type="text"
                    placeholder="City"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none focus:border-black"
                  />

                  <input
                    type="text"
                    placeholder="State"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none focus:border-black"
                  />

                  <input
                    type="text"
                    placeholder="PIN"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none focus:border-black"
                  />

                </div>

              </div>

            </section>


            {/* ================= DETAILS ================= */}

            <section className="rounded-3xl border border-black/5 bg-white p-6 sm:p-8">

              <div className="mb-7">

                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">
                  Step 03
                </p>

                <h2 className="mt-2 text-xl font-semibold">
                  Property details
                </h2>

              </div>


              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">


                {/* BEDROOMS */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Bedrooms
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4">

                    <BedDouble
                      size={18}
                      className="text-gray-400"
                    />

                    <input
                      {...register("beds", {
                        required: "Bedrooms are required",
                        min: {
                          value: 0,
                          message: "Invalid number",
                        },
                      })}
                      type="number"
                      placeholder="4"
                      className="w-full bg-transparent py-3.5 text-sm outline-none"
                    />

                  </div>

                  {errors.beds && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.beds.message}
                    </p>
                  )}

                </div>


                {/* BATHROOMS */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Bathrooms
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4">

                    <Bath
                      size={18}
                      className="text-gray-400"
                    />

                    <input
                      {...register("baths", {
                        required: "Bathrooms are required",
                        min: {
                          value: 0,
                          message: "Invalid number",
                        },
                      })}
                      type="number"
                      placeholder="3"
                      className="w-full bg-transparent py-3.5 text-sm outline-none"
                    />

                  </div>

                  {errors.baths && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.baths.message}
                    </p>
                  )}

                </div>


                {/* AREA */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Area
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4">

                    <Maximize
                      size={18}
                      className="text-gray-400"
                    />

                    <input
                      {...register("fts", {
                        required: "Area is required",
                        min: {
                          value: 1,
                          message: "Area must be greater than 0",
                        },
                      })}
                      type="number"
                      placeholder="2500"
                      className="w-full bg-transparent py-3.5 text-sm outline-none"
                    />

                    <span className="text-xs text-gray-400">
                      sq.ft
                    </span>

                  </div>

                  {errors.fts && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.fts.message}
                    </p>
                  )}

                </div>

              </div>

            </section>


            {/* ================= PRICE ================= */}

            <section className="rounded-3xl border border-black/5 bg-white p-6 sm:p-8">

              <div className="mb-7">

                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">
                  Step 04
                </p>

                <h2 className="mt-2 text-xl font-semibold">
                  Pricing
                </h2>

              </div>


              <div>

                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Property price
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4">

                  <IndianRupee
                    size={18}
                    className="text-gray-400"
                  />

                  <input
                    {...register("cost", {
                      required: "Property price is required",
                    })}
                    type="text"
                    placeholder="1,50,00,000"
                    className="w-full bg-transparent py-3.5 text-sm outline-none"
                  />

                </div>

                {errors.cost && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.cost.message}
                  </p>
                )}

              </div>

            </section>


            {/* ================= IMAGE ================= */}

            <section className="rounded-3xl border border-black/5 bg-white p-6 sm:p-8">

              <div className="mb-7">

                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">
                  Step 05
                </p>

                <h2 className="mt-2 text-xl font-semibold">
                  Property photos
                </h2>

                <p className="mt-1 text-sm text-gray-400">
                  Add a high-quality photo to attract buyers.
                </p>

              </div>


              {!imagePreview ? (

                /* ================= CHOOSE PHOTO ================= */

                <label className="flex min-h-[220px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 px-5 text-center transition hover:border-gray-400">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">

                    <ImagePlus
                      size={24}
                      className="text-gray-400"
                    />

                  </div>


                  <h3 className="mt-4 text-sm font-semibold">
                    Upload property photo
                  </h3>


                  <p className="mt-2 text-xs text-gray-400">
                    PNG, JPG or WEBP · Max 10MB
                  </p>


                  <span className="mt-5 flex items-center gap-2 rounded-xl bg-black px-5 py-3 text-xs font-medium text-white transition hover:bg-gray-800">

                    <Upload size={15} />

                    Choose Photo

                  </span>


                  {/* REAL FILE INPUT */}

                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImageChange}
                    className="hidden"
                  />

                </label>

              ) : (

                /* ================= IMAGE PREVIEW ================= */

                <div className="relative overflow-hidden rounded-2xl border border-gray-200">

                  <img
                    src={imagePreview}
                    alt="Property preview"
                    className="h-[300px] w-full object-cover"
                  />


                  {/* REMOVE */}

                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-700 shadow-md transition hover:bg-black hover:text-white"
                  >
                    <X size={17} />
                  </button>


                  {/* FILE NAME */}

                  <div className="absolute bottom-4 left-4 max-w-[80%] truncate rounded-xl bg-black/80 px-4 py-2 text-xs text-white backdrop-blur-md">
                    {imageFile?.name}
                  </div>

                </div>

              )}

            </section>

          </div>


          {/* ================= SIDEBAR ================= */}

          <aside className="lg:sticky lg:top-28 lg:h-fit">

            <div className="rounded-3xl border border-black/5 bg-white p-6">


              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-100">

                <Home size={21} />

              </div>


              <h2 className="mt-5 text-lg font-semibold">
                Ready to list?
              </h2>


              <p className="mt-2 text-sm leading-6 text-gray-400">
                Complete the property details and publish your
                listing when you're ready.
              </p>


              {/* PREVIEW */}

              <div className="mt-6 rounded-2xl bg-gray-50 p-4">

                <p className="text-xs text-gray-400">
                  Listing preview
                </p>


                <div className="mt-4 space-y-3">

                  <div className="h-3 w-3/4 rounded-full bg-gray-200" />

                  <div className="h-3 w-1/2 rounded-full bg-gray-200" />

                  <div className="h-3 w-2/3 rounded-full bg-gray-200" />

                </div>

              </div>


              {/* PUBLISH */}

              <button
                type="submit"
                disabled={loading}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-black py-3.5 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
              >

                {loading ? "Publishing..." : "Publish Property"}

              </button>


              <p className="mt-4 text-center text-[11px] leading-5 text-gray-400">
                By publishing, you confirm that the information
                provided is accurate.
              </p>

            </div>

          </aside>

        </form>

      </div>

    </main>
  );
};

export default ListingProperties;

