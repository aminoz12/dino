"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { useCartStore } from "@/lib/store/use-cart-store";
import { singleProductOffer } from "@/lib/data";

function formatMoney(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

export default function ProductPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(singleProductOffer.options[0]);
  const [quantity, setQuantity] = useState(1);
  const putLine = useCartStore((s) => s.putLine);

  const handleAddToCart = () => {
    putLine({
      id: selectedSize.id,
      name: `${singleProductOffer.name} (${selectedSize.label})`,
      unitPriceUsd: selectedSize.priceUsd,
      quantity: quantity,
    });
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-white pt-20">
        {/* Breadcrumb */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-orange-500 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-slate-900 font-medium">Product</span>
          </nav>
        </div>

        {/* Product Section */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              {/* Main Image */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative aspect-square rounded-3xl overflow-hidden bg-slate-100 shadow-xl"
              >
                <Image
                  src={singleProductOffer.images[selectedImage]}
                  alt={singleProductOffer.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
                {/* Discount Badge */}
                <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-2 rounded-full font-black text-sm shadow-lg">
                  30% OFF
                </div>
              </motion.div>

              {/* Thumbnail Gallery */}
              <div className="flex gap-3">
                {singleProductOffer.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? "border-orange-500 shadow-lg"
                        : "border-slate-200 hover:border-orange-300"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${singleProductOffer.name} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col"
            >
              {/* Category */}
              <p className="text-sm font-black uppercase tracking-widest text-orange-500">
                {singleProductOffer.categoryName}
              </p>

              {/* Title */}
              <h1 className="mt-2 text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
                {singleProductOffer.name}
              </h1>

              {/* Rating */}
              <div className="mt-3 flex items-center gap-2">
                <div className="flex text-amber-400">
                  {"★".repeat(5)}
                </div>
                <span className="text-sm font-bold text-slate-600">4.9 (2,847 reviews)</span>
              </div>

              {/* Price */}
              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-4xl font-black text-slate-900">
                  {formatMoney(selectedSize.priceUsd)}
                </span>
                <span className="text-xl font-bold text-slate-400 line-through">
                  {formatMoney(selectedSize.priceUsd * 1.4)}
                </span>
                <span className="text-sm font-black text-red-500 bg-red-50 px-2 py-1 rounded">
                  Save 30%
                </span>
              </div>

              {/* Description */}
              <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                {singleProductOffer.description}
              </p>

              {/* Size Selection */}
              <div className="mt-6">
                <p className="text-sm font-bold text-slate-900 mb-3">
                  Select Size: <span className="text-orange-500">{selectedSize.label}</span>
                </p>
                <div className="flex gap-3">
                  {singleProductOffer.options.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setSelectedSize(option)}
                      className={`px-6 py-3 rounded-xl border-2 font-bold text-sm transition-all ${
                        selectedSize.id === option.id
                          ? "border-orange-500 bg-orange-50 text-orange-700"
                          : "border-slate-200 bg-white text-slate-700 hover:border-orange-300"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mt-6">
                <p className="text-sm font-bold text-slate-900 mb-3">
                  Quantity:
                </p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-xl border-2 border-slate-200 bg-white font-bold text-slate-700 hover:border-orange-300 transition-all"
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-bold text-lg text-slate-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(99, quantity + 1))}
                    className="w-10 h-10 rounded-xl border-2 border-slate-200 bg-white font-bold text-slate-700 hover:border-orange-300 transition-all"
                    disabled={quantity >= 99}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Benefits */}
              <div className="mt-6 space-y-2">
                {singleProductOffer.details.slice(0, 3).map((detail) => (
                  <div key={detail} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {detail}
                  </div>
                ))}
              </div>

              {/* Add to Cart */}
              <div className="mt-8 flex gap-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 py-4 text-lg font-black text-white shadow-xl shadow-orange-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/40 hover:-translate-y-0.5 hover:scale-[1.02]"
                >
                  ADD TO CART — {formatMoney(selectedSize.priceUsd * quantity)}
                </button>
              </div>

              {/* Trust Badges */}
              <div className="mt-6 space-y-4">
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Free Shipping
                  </span>
                  <span className="flex items-center gap-1.5">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Secure Checkout
                  </span>
                </div>
                {/* Payment Icons */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-400 uppercase mr-2">We Accept:</span>
                  {[
                    { name: "Visa", src: "/visa.png" },
                    { name: "Mastercard", src: "/mastercard.png" },
                    { name: "Amex", src: "/american-express.png" },
                    { name: "Apple Pay", src: "/apple-pay.png" },
                    { name: "Google Pay", src: "/google-pay.png" },
                  ].map((method) => (
                    <div
                      key={method.name}
                      className="relative h-6 w-10 bg-white border border-slate-200 rounded overflow-hidden"
                      title={method.name}
                    >
                      <Image
                        src={method.src}
                        alt={method.name}
                        fill
                        className="object-contain p-0.5"
                        sizes="40px"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Product Details Tabs */}
          <div className="mt-16 lg:mt-24">
            <div className="border-b border-slate-200">
              <div className="flex gap-8">
                <button className="pb-4 text-sm font-black uppercase tracking-widest text-orange-500 border-b-2 border-orange-500">
                  Product Details
                </button>
              </div>
            </div>

            <div className="py-8 grid md:grid-cols-2 gap-8">
              {/* Features List */}
              <div>
                <h3 className="text-lg font-black text-slate-900 mb-4">Features</h3>
                <ul className="space-y-3">
                  {singleProductOffer.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 text-orange-600 text-xs flex-shrink-0">✓</span>
                      <span className="text-slate-700">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specs Table */}
              <div>
                <h3 className="text-lg font-black text-slate-900 mb-4">Specifications</h3>
                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                  {singleProductOffer.specs.map((spec, index) => (
                    <div
                      key={spec.label}
                      className={`flex justify-between px-6 py-4 ${
                        index !== singleProductOffer.specs.length - 1 ? "border-b border-slate-100" : ""
                      } ${index % 2 === 0 ? "bg-slate-50" : "bg-white"}`}
                    >
                      <span className="font-semibold text-slate-600">{spec.label}</span>
                      <span className="font-bold text-slate-900">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
