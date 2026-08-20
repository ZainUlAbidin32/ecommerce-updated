"use client";

import axiosInstance from "@/lib/axios";
import { FormEvent, useState } from "react";
import {
  FiClock,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from "react-icons/fi";
import { toast } from "sonner";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await axiosInstance.post("/contact", formData);

      toast.success("Your message has been sent successfully.");

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);

      toast.error(
        "Something went wrong while sending your message. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-orange-50/40">
      <section className="px-6 py-5 sm:py-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
            {/* Left Side - Contact Information */}
            <div className="flex flex-col justify-center text-center lg:text-left">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                Contact Us
              </p>

              <h1 className="mt-2 max-w-xl text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                We&apos;d Love to Hear From You
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-gray-600">
                Have a question about our products, your order, or anything
                else? Reach out to us and our team will be happy to help. We
                are always here to make your shopping experience better.
              </p>

              {/* Contact Information Boxes */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
                {/* Email */}
                <div className="flex min-h-32 flex-col items-center justify-center rounded-2xl bg-gray-900 px-3 py-4 text-center text-white shadow-sm">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500">
                    <FiMail size={17} />
                  </div>

                  <h2 className="mt-2 text-sm font-bold">Email</h2>

                  <p className="mt-1 break-all text-xs leading-4 text-gray-300">
                    support@buysphere.com
                  </p>

                  <p className="mt-1 break-all text-xs leading-4 text-gray-300">
                    iamzain0032@gmail.com
                  </p>
                </div>

                {/* Phone */}
                <div className="flex min-h-32 flex-col items-center justify-center rounded-2xl bg-gray-900 px-3 py-4 text-center text-white shadow-sm">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500">
                    <FiPhone size={17} />
                  </div>

                  <h2 className="mt-2 text-sm font-bold">Phone</h2>

                  <p className="mt-1 text-xs leading-4 text-gray-300">
                    +92 341 5721308
                  </p>

                  <p className="mt-1 text-xs leading-4 text-gray-300">
                    +92 324 8628841
                  </p>
                </div>

                {/* Visit Us */}
                <div className="flex min-h-32 flex-col items-center justify-center rounded-2xl bg-gray-900 px-3 py-4 text-center text-white shadow-sm">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500">
                    <FiMapPin size={17} />
                  </div>

                  <h2 className="mt-2 text-sm font-bold">Visit Us</h2>

                  <p className="mt-1 text-xs leading-4 text-gray-300">
                    Sargodha, Pakistan
                  </p>
                </div>

                {/* Business Hours */}
                <div className="flex min-h-32 flex-col items-center justify-center rounded-2xl bg-gray-900 px-3 py-4 text-center text-white shadow-sm">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500">
                    <FiClock size={17} />
                  </div>

                  <h2 className="mt-2 text-sm font-bold">Business Hours</h2>

                  <p className="mt-1 text-xs leading-4 text-gray-300">
                    Mon - Sat, 9 AM - 6 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="rounded-2xl bg-rose-100/70 p-5 sm:p-6 lg:p-7">
              {/* Form Heading */}
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                  Send a Message
                </p>

                <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                  Get in Touch
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Fill out the form below and tell us how we can help.
                  We&apos;ll get back to you as soon as possible.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="mt-5 space-y-3">
                {/* Name + Email - Side by Side on Desktop */}
                <div className="grid gap-3 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-sm font-semibold text-gray-900"
                    >
                      Name
                    </label>

                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-semibold text-gray-900"
                    >
                      Email
                    </label>

                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-sm font-semibold text-gray-900"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-semibold text-gray-900"
                  >
                    About Your Inquiry
                  </label>

                  <textarea
                    id="message"
                    rows={3}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help..."
                    className="w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <FiSend size={16} />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}