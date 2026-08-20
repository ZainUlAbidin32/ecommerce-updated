"use client";

import { useState } from "react";

import { Great_Vibes } from "next/font/google";
import Image from "next/image";
import about1 from "@/public/images/about1.webp";
import about2 from "@/public/images/about2.webp";
import about3 from "@/public/images/about3.webp";
import about4 from "@/public/images/about4.webp";
import about5 from "@/public/images/about5.jpg";
import review1 from "@/public/images/review1.avif";
import review2 from "@/public/images/review2.jpg";
import review3 from "@/public/images/review3.jpg";
import {
  FiAward,
  FiCheck,
  FiHeart,
  FiHome,
  FiShoppingBag,
  FiUsers,
  FiChevronDown,
} from "react-icons/fi";

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
});

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is your return policy?",
      answer:
        "We accept returns within 30 days of delivery for eligible products. Items must be unused, in their original condition, and returned with their original packaging.",
    },
    {
      question: "How long does shipping take?",
      answer:
        "Orders are usually processed within 1–2 business days. Delivery times may vary depending on your location, but we always work to get your order to you as quickly as possible.",
    },
    {
      question: "Can I track my order?",
      answer:
        "Yes. Once your order has been shipped, you will receive tracking information so you can follow your package and stay updated on its delivery status.",
    },
    {
      question: "Do you offer international shipping?",
      answer:
        "We currently offer shipping to selected international destinations. Shipping availability and delivery times depend on the destination and will be shown during checkout.",
    },
    {
      question: "How can I contact customer support?",
      answer:
        "Our support team is always happy to help. You can reach us through our Contact Us page and we will get back to you as soon as possible.",
    },
  ];

  return (
    <main className="min-h-screen bg-orange-100/40">
      {/* About Hero */}
      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            {/* Heading */}
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              More Than Just a Place to Shop
            </h1>

            {/* Description */}
            <p className="mt-8 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              We believe shopping should be simple, enjoyable, and inspiring.
              Our goal is to bring you carefully selected products that combine
              quality, style, and value, all in one place.
            </p>

            {/* Signature */}
            <p
              className={`${greatVibes.className} mt-10 text-2xl italic text-gray-800 sm:text-3xl`}
            >
              Zain Ul Abidin
            </p>

            {/* Name + Designation */}
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <p className="text-sm font-semibold text-gray-900">
                Zain Ul Abidin
              </p>

              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />

              <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                CEO & Founder
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="px-6 pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-3 md:grid-cols-2 md:items-stretch">
            {/* Large Left Image */}
            <div className="relative h-[500px] overflow-hidden rounded-2xl sm:h-[600px] md:h-auto">
              <Image
                src={about1}
                alt="Our store"
                fill
                className="object-cover"
              />
            </div>

            {/* Right Side */}
            <div className="grid h-[500px] grid-rows-2 gap-3 sm:h-[600px]">
              {/* Top Right Image */}
              <div className="relative min-h-0 overflow-hidden rounded-2xl">
                <Image
                  src={about2}
                  alt="Our products"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Bottom Two Images */}
              <div className="grid min-h-0 grid-cols-2 gap-3">
                <div className="relative min-h-0 overflow-hidden rounded-2xl">
                  <Image
                    src={about3}
                    alt="Our collection"
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="relative min-h-0 overflow-hidden rounded-2xl">
                  <Image
                    src={about4}
                    alt="Shopping experience"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More About Us Content Will Come Here */}
      {/* Store Highlights */}
      <section className="px-4 pb-20 sm:px-6 sm:pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-5 overflow-hidden rounded-2xl border border-gray-400 bg-amber-500 shadow-[4px_5px_0px_rgba(31,41,55,0.8)]">
            {/* Products */}
            <div className="flex flex-col items-center justify-center px-1 py-6 text-center sm:px-4 sm:py-10">
              <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-orange-600 sm:mb-4 sm:h-11 sm:w-11">
                <FiShoppingBag size={14} className="sm:h-[21px] sm:w-[21px]" />
              </div>

              <p className="text-lg font-bold text-gray-900 sm:text-3xl lg:text-4xl">
                500+
              </p>

              <p className="mt-1 text-[7px] font-medium uppercase tracking-wider text-gray-600 sm:mt-2 sm:text-sm sm:tracking-widest">
                Products
              </p>
            </div>

            {/* Collections */}
            <div className="flex flex-col items-center justify-center px-1 py-6 text-center sm:px-4 sm:py-10">
              <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-blue-600 sm:mb-4 sm:h-11 sm:w-11">
                <FiHome size={14} className="sm:h-[21px] sm:w-[21px]" />
              </div>

              <p className="text-lg font-bold text-gray-900 sm:text-3xl lg:text-4xl">
                120+
              </p>

              <p className="mt-1 text-[7px] font-medium uppercase tracking-wider text-gray-600 sm:mt-2 sm:text-sm sm:tracking-widest">
                Collections
              </p>
            </div>

            {/* Customers */}
            <div className="flex flex-col items-center justify-center px-1 py-6 text-center sm:px-4 sm:py-10">
              <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-orange-600 sm:mb-4 sm:h-11 sm:w-11">
                <FiUsers size={14} className="sm:h-[21px] sm:w-[21px]" />
              </div>

              <p className="text-lg font-bold text-gray-900 sm:text-3xl lg:text-4xl">
                140K+
              </p>

              <p className="mt-1 text-[7px] font-medium uppercase tracking-wider text-gray-600 sm:mt-2 sm:text-sm sm:tracking-widest">
                Customers
              </p>
            </div>

            {/* Awards */}
            <div className="flex flex-col items-center justify-center px-1 py-6 text-center sm:px-4 sm:py-10">
              <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-blue-600 sm:mb-4 sm:h-11 sm:w-11">
                <FiAward size={14} className="sm:h-[21px] sm:w-[21px]" />
              </div>

              <p className="text-lg font-bold text-gray-900 sm:text-3xl lg:text-4xl">
                20+
              </p>

              <p className="mt-1 text-[7px] font-medium uppercase tracking-wider text-gray-600 sm:mt-2 sm:text-sm sm:tracking-widest">
                Awards
              </p>
            </div>

            {/* Satisfaction */}
            <div className="flex flex-col items-center justify-center px-1 py-6 text-center sm:px-4 sm:py-10">
              <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-orange-600 sm:mb-4 sm:h-11 sm:w-11">
                <FiHeart size={14} className="sm:h-[21px] sm:w-[21px]" />
              </div>

              <p className="text-lg font-bold text-gray-900 sm:text-3xl lg:text-4xl">
                99%
              </p>

              <p className="mt-1 text-[7px] font-medium uppercase tracking-wider text-gray-600 sm:mt-2 sm:text-sm sm:tracking-widest">
                Satisfaction
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Quality */}
      <section className="px-6 py-0">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
            {/* Left Content */}
            <div className="rounded-2xl bg-rose-100/80 px-6 py-16 sm:px-10 sm:py-20 lg:px-12 lg:py-20">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 sm:text-sm">
                Our Product Quality
              </p>

              <h2 className="mt-4 max-w-xl text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                Setting the Standard for Quality, Fashion & Style
              </h2>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                We believe great style begins with great quality. Every product
                in our collection is carefully selected to bring together
                timeless design, lasting comfort, and everyday functionality.
                From the materials we choose to the details we look for, we are
                committed to offering pieces that not only look good but feel
                right and stand the test of time.
              </p>

              {/* Quality Features */}
              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                {/* Quality Materials */}
                <div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                    <FiCheck size={18} />
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-gray-900">
                    Quality Materials
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    We choose products made with carefully selected materials
                    that offer comfort, durability, and the quality you can feel
                    in every detail.
                  </p>
                </div>

                {/* Superior Craftsmanship */}
                <div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                    <FiCheck size={18} />
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-gray-900">
                    Superior Craftsmanship
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    We pay attention to the details that make a difference,
                    selecting products that reflect thoughtful design and
                    exceptional attention to quality.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative min-h-[500px] overflow-hidden rounded-2xl sm:min-h-[600px] lg:min-h-[650px]">
              <Image
                src={about5}
                alt="Woman enjoying our fashion collection"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faq" className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-20">
            {/* Left Content */}
            <div className="flex flex-col items-center justify-center text-center lg:items-start lg:text-left">
              <h2 className="max-w-lg text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl">
                Answers to Your Questions
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                We know you may have questions before making a purchase. Here
                are some of the answers to the things our customers ask us most
                often. If you still need help, our team is always here for you.
              </p>

              {/* Large Opening Quote */}
              <div className="mt-6 h-40 overflow-hidden select-none sm:mt-8 sm:h-48">
                <span className="block font-serif text-[240px] font-bold leading-[0.75] text-orange-400 sm:text-[280px]">
                  “
                </span>
              </div>
            </div>

            {/* Right FAQ */}
            <div className="rounded-2xl bg-rose-100/80 p-4 sm:p-6">
              <div className="space-y-3">
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;

                  return (
                    <div
                      key={faq.question}
                      className={`overflow-hidden rounded-xl transition-all duration-300 ${
                        isOpen
                          ? "border border-gray-400 bg-white shadow-[3px_4px_0px_rgba(31,41,55,0.35)]"
                          : "bg-white/60"
                      }`}
                    >
                      {/* Question */}
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        className="flex w-full cursor-pointer items-center justify-between gap-6 px-4 py-5 text-left sm:px-5"
                      >
                        <span className="text-sm font-semibold text-gray-900 sm:text-base">
                          {faq.question}
                        </span>

                        <FiChevronDown
                          size={20}
                          className={`shrink-0 text-gray-700 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {/* Answer */}
                      <div
                        className={`grid transition-all duration-300 ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-4 pb-5 text-sm leading-6 text-gray-600 sm:px-5">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What People Say About Us */}
      <section className="px-6 py-10 sm:py-15">
        <div className="mx-auto max-w-7xl">
          {/* Section Heading */}
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 sm:text-sm">
              Customer Stories
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              What People Say About Us
            </h2>
          </div>

          {/* Reviews */}
          <div className="mt-14 grid gap-6 md:grid-cols-3 lg:gap-8">
            {/* Review 1 */}
            <div className="relative flex h-full min-h-80 flex-col rounded-2xl bg-rose-100/80 px-6 py-8 sm:px-8">
              {/* Stars */}
              <div className="flex justify-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="text-xl text-yellow-500">
                    ★
                  </span>
                ))}
              </div>

              {/* Review */}
              <p className="mt-6 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                <span className="text-2xl font-serif text-orange-400">“</span>I
                absolutely love the quality of the products I received.
                Everything feels thoughtfully selected, stylish, and even better
                in person. I will definitely be shopping here again.
                <span className="text-2xl font-serif text-orange-400">”</span>
              </p>

              {/* Customer */}
              <div className="mt-auto flex items-center gap-4 pt-8">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-gray-200">
                  <Image
                    src={review1}
                    alt="Sofia Martinez"
                    width={48}
                    height={48}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <p className="font-bold text-gray-900">Sofia Martinez</p>

                  <p className="mt-1 text-sm text-orange-600">
                    Barcelona, Spain
                  </p>
                </div>
              </div>
            </div>

            {/* Review 2 - Featured */}
            <div className="relative flex h-full min-h-80 flex-col rounded-2xl border border-gray-400 bg-rose-100/80 px-6 py-8 shadow-[4px_5px_0px_rgba(31,41,55,0.5)] sm:px-8">
              {/* Stars */}
              <div className="flex justify-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="text-xl text-yellow-500">
                    ★
                  </span>
                ))}
              </div>

              {/* Review */}
              <p className="mt-6 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                <span className="text-2xl font-serif text-orange-400">“</span>
                From the moment I placed my order, everything was smooth and
                effortless. The products are beautiful, the quality is
                excellent, and the entire experience feels genuinely premium.
                <span className="text-2xl font-serif text-orange-400">”</span>
              </p>

              {/* Customer */}
              <div className="mt-auto flex items-center gap-4 pt-8">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-gray-200">
                  <Image
                    src={review2}
                    alt="Marco Rossi"
                    width={48}
                    height={48}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <p className="font-bold text-gray-900">Marco Rossi</p>

                  <p className="mt-1 text-sm text-orange-600">Milan, Italy</p>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="relative flex h-full min-h-80 flex-col rounded-2xl bg-rose-100/80 px-6 py-8 sm:px-8">
              {/* Stars */}
              <div className="flex justify-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="text-xl text-yellow-500">
                    ★
                  </span>
                ))}
              </div>

              {/* Review */}
              <p className="mt-6 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                <span className="text-2xl font-serif text-orange-400">“</span>I
                appreciate how carefully everything is presented and delivered.
                The attention to detail is noticeable, and the products have
                quickly become some of my favorite pieces.
                <span className="text-2xl font-serif text-orange-400">”</span>
              </p>

              {/* Customer */}
              <div className="mt-auto flex items-center gap-4 pt-8">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-gray-200">
                  <Image
                    src={review3}
                    alt="Emma Wilson"
                    width={48}
                    height={48}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <p className="font-bold text-gray-900">Emma Wilson</p>

                  <p className="mt-1 text-sm text-orange-600">London, UK</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}