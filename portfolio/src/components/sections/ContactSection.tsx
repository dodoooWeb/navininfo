"use client";

/* ──────────────────────────────────────────────
 * ContactSection
 * Authentic contact channels for Chheang Navin
 * (Email, Telegram, Phone, Location)
 * with an interactive enquiry form.
 * ────────────────────────────────────────────── */

import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  IconSend,
  IconCheck,
  IconMail,
  IconMapPin,
  IconBrandTelegram,
  IconDownload,
} from "@tabler/icons-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site-data";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log("Contact submission:", data);
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const inputStyles =
    "w-full bg-neutral-900 border border-neutral-800 px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white transition-colors";

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-neutral-950 text-white border-t border-neutral-900 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full">
        <SectionHeading
          label="Get in Touch"
          title="Let's Connect & Collaborate"
          description="Available for architectural design internships, collaborative studio research, and junior spatial design opportunities in Phnom Penh or remotely."
          align="center"
          variant="dark"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <AnimatedSection delay={0.2}>
              <div className="space-y-4">
                {/* Email */}
                <div className="p-6 border border-neutral-800 bg-neutral-900/60 flex items-start gap-4">
                  <div className="w-10 h-10 border border-neutral-700 flex items-center justify-center text-white shrink-0">
                    <IconMail size={18} />
                  </div>
                  <div>
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-1">
                      Email Address
                    </h4>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-sm md:text-base font-medium text-white hover:text-neutral-300 transition-colors break-all"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                {/* Telegram & Phone */}
                <div className="p-6 border border-neutral-800 bg-neutral-900/60 flex items-start gap-4">
                  <div className="w-10 h-10 border border-neutral-700 flex items-center justify-center text-white shrink-0">
                    <IconBrandTelegram size={18} />
                  </div>
                  <div>
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-1">
                      Telegram / Phone
                    </h4>
                    <a
                      href="https://t.me/+85589214251"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm md:text-base font-medium text-white hover:text-neutral-300 transition-colors block"
                    >
                      {siteConfig.phone}
                    </a>
                    <span className="text-xs text-neutral-500 mt-0.5 block">
                      Direct Telegram chat available
                    </span>
                  </div>
                </div>

                {/* Location */}
                <div className="p-6 border border-neutral-800 bg-neutral-900/60 flex items-start gap-4">
                  <div className="w-10 h-10 border border-neutral-700 flex items-center justify-center text-white shrink-0">
                    <IconMapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-1">
                      Location
                    </h4>
                    <p className="text-sm md:text-base font-medium text-white">
                      Phnom Penh, Cambodia
                    </p>
                    <span className="text-xs text-neutral-500 mt-0.5 block">
                      Norton University Campus & Studio
                    </span>
                  </div>
                </div>
              </div>

              {/* Download Portfolio Card */}
              <div className="mt-6 p-6 border border-neutral-800 bg-neutral-900/30">
                <div className="flex items-center gap-2 text-neutral-400 mb-2">
                  <IconDownload size={16} />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                    Original Document
                  </span>
                </div>
                <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
                  Download the complete 29-page architectural portfolio in original PDF format (contains all high-resolution drawings, concepts & plans).
                </p>
                <a
                  href={siteConfig.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Chheang_Navin_Architecture_Portfolio.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-neutral-950 text-xs font-semibold uppercase tracking-[0.15em] hover:bg-neutral-200 transition-colors"
                >
                  <IconDownload size={16} />
                  Download PDF Portfolio
                </a>
              </div>
            </AnimatedSection>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <AnimatedSection delay={0.3}>
              <div className="p-8 md:p-10 border border-neutral-800 bg-neutral-900/40">
                <h3 className="text-lg font-bold text-white mb-2 font-['Outfit']">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-neutral-400 mb-8 font-light">
                  Have an enquiry or want to discuss architectural opportunities? Fill in the details below.
                </p>

                {isSubmitted && (
                  <div className="mb-6 p-4 border border-emerald-500/40 bg-emerald-950/20 text-emerald-400 text-xs flex items-center gap-3">
                    <IconCheck size={18} />
                    <span>Thank you! Your message has been received. I will respond promptly.</span>
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-neutral-400 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Sokha Meng"
                        {...register("name", { required: "Name is required" })}
                        className={inputStyles}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-400">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-neutral-400 mb-2">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        placeholder="you@domain.com"
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^\S+@\S+$/i,
                            message: "Please enter a valid email",
                          },
                        })}
                        className={inputStyles}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-400">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-neutral-400 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Architectural Internship / Collaboration"
                      {...register("subject")}
                      className={inputStyles}
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-neutral-400 mb-2">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      placeholder="Tell me about your project, firm, or enquiry..."
                      {...register("message", { required: "Message is required" })}
                      className={inputStyles}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-rose-400">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 bg-white text-neutral-950 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <IconSend size={16} />
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
