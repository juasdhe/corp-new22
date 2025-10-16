import {
  Check,
  HeartPulse,
  Microscope,
  Stethoscope,
  Scan,
  ShieldCheck,
  GraduationCap,
  BadgeCheck,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import FAQWidget from "@/components/widgets/FAQWidget";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { LoadingIndicator } from "@/components/ui/loading-indicator";
import ContactModal from "@/components/ContactModal";
import { cn } from "@/lib/utils";
import FeaturedProductsWidget from "@/components/widgets/FeaturedProductsWidget";
import KnowledgeHubWidget from "@/components/widgets/KnowledgeHubWidget";

export default function Index() {
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash.slice(1);
    if (hash) {
      const element = document.getElementById(hash);
      if (element) {
        setTimeout(() => {
          const headerHeight = 64;
          const elementPosition =
            element.getBoundingClientRect().top + window.scrollY - headerHeight;
          window.scrollTo({ top: elementPosition, behavior: "smooth" });
        }, 0);
      }
    }
  }, [location.hash]);

  return (
    <div id="top" className="text-slate-900 bg-white">
      {/* Hero with accent background */}
      <section
        className="relative -mt-16 text-white"
        data-header-anchor
        aria-label="Hero section"
      >
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/8533036/pexels-photo-8533036.jpeg"
            alt="Scientist working in biosafety cabinet"
            className="h-full w-full object-cover"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-[hsl(var(--brand-end))]/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--brand-start))]/40 to-[hsl(var(--brand-end))]/70 mix-blend-multiply" />
        </div>
        <div className="relative container mx-auto px-4 pt-24 pb-16 md:pt-32 md:pb-20">
          <div className="hero-grid grid lg:grid-cols-2 gap-10 items-center">
            <div className="lg:flex lg:flex-col lg:items-center lg:text-center">
              {/*<span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs md:text-sm border border-white/25 text-white">
                <ShieldCheck className="h-4 w-4" /> Biosafety training •
                Guidance • Resources
              </span>*/}
              <h1 className="mt-5 text-3xl md:text-5xl font-bold leading-tight">
                Welcome to Esco Cell Culture Institute
              </h1>
              <p className="mt-4 text-white text-base md:text-lg max-w-2xl">
                Your comprehensive partner in cell culture innovation! We
                provide essential tools and technologies to power your research.
                We are also dedicated to fostering your expertise through
                training and our extensive resource and knowledge hub.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                {[
                  {
                    label: "Advanced Tools & Technologies",
                    icon: Microscope,
                    bg: "bg-sky-600",
                  },
                  {
                    label: "Expert Training Programs",
                    icon: GraduationCap,
                    bg: "bg-teal-600",
                  },
                  {
                    label: "Knowledge Hub & Resources",
                    icon: HeartPulse,
                    bg: "bg-indigo-600",
                  },
                  {
                    label: "Comprehensive Support",
                    icon: ShieldCheck,
                    bg: "bg-emerald-600",
                  },
                ].map(({ label, icon: Icon, bg }) => (
                  <div
                    key={label}
                    className={cn(
                      "flex items-center gap-3 text-white rounded-lg px-2 py-4",
                      bg,
                    )}
                  >
                    <div className="flex-shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/12 text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-medium text-sm text-white leading-none">
                        {label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-3 text-white text-base md:text-lg max-w-2xl">
                This commitment ensures you can not only access the best tools
                but also master their use at the forefront of cell culture
                methodologies. From precise pipetting to complex harvesting, we
                provide the technology, training, and knowledge to cultivate
                your success.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/#featured-products"
                  className="inline-flex items-center justify-center rounded-lg bg-white text-[hsl(var(--brand-end))] px-5 py-3 font-semibold shadow hover:shadow-md transition"
                >
                  Featured Products
                </Link>
                <Link
                  to="/resources"
                  className="inline-flex items-center justify-center rounded-lg border border-white/60 text-white px-5 py-3 font-semibold hover:bg-white/10 transition"
                >
                  Learn & explore
                </Link>
              </div>
            </div>

            {/*
            <div className="relative">
              <div className="relative rounded-3xl bg-white text-slate-900 p-6 md:p-8 shadow-lg">
                <div className="grid grid-cols-3 gap-4">
                  <FeatureCard icon={HeartPulse} title="Monitors" />
                  <FeatureCard icon={Microscope} title="Laboratory" />
                  <FeatureCard icon={Scan} title="Imaging" />
                  <FeatureCard icon={Stethoscope} title="Diagnostics" />
                  <FeatureCard icon={ShieldCheck} title="Sterilization" />
                  <FeatureCard icon={HeartPulse} title="Cardiology" />
                </div>
                <p className="mt-4 text-sm text-slate-600">
                  We tailor configurations to your needs and budget
                </p>
              </div>
            </div>
            */}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="container mx-auto px-4 mt-20">
        <div className="grid md:grid-cols-3 gap-6">
          <BenefitCard
            title="Cutting-edge Technology"
            descr="Access the latest tools and equipment designed for cell culture research and innovation"
          />
          <BenefitCard
            title="Expert Training & Guidance"
            descr="Learn from industry specialists through comprehensive training programs and resources"
          />
          <BenefitCard
            title="Complete Support Ecosystem"
            descr="From pipetting to harvesting, we support your entire cell culture workflow"
          />
        </div>
      </section>

      {/* Product Lines for Cell Culture */}
      <section className="relative py-16 md:py-24 mt-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Product Lines for Cell Culture
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-[#003a68] via-[#0096d6] to-[#003a68] mx-auto"></div>
            </div>

            <div className="prose prose-sm md:prose-base max-w-none text-slate-700 space-y-6">
              <p className="text-base md:text-lg leading-relaxed">
                Cell culture lies at the heart of modern life science research.
                To support this, Esco provides comprehensive and high-quality
                equipment. Esco's extensive product lines are designed to cover
                every stage of the cell culture workflow, from initial
                preparation to final harvest.
              </p>

              <div className="grid md:grid-cols-2 gap-8 my-10">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#0096d6]/10 mb-4">
                    <svg
                      className="w-6 h-6 text-[#0096d6]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">
                    Essential Instruments
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Biosafety cabinets, CO2 incubators, laminar flow cabinets,
                    and centrifuges for creating and maintaining a sterile
                    environment.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#0096d6]/10 mb-4">
                    <svg
                      className="w-6 h-6 text-[#0096d6]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">
                    Precision Tools
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Pipettes, bioreactors, and advanced cell culture monitoring
                    systems for precise control and optimal results.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#0096d6]/10 mb-4">
                    <svg
                      className="w-6 h-6 text-[#0096d6]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">
                    Storage & Preservation
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Ultra-low temperature freezers and liquid nitrogen
                    containers to ensure the integrity and longevity of your
                    cultures.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#0096d6]/10 mb-4">
                    <svg
                      className="w-6 h-6 text-[#0096d6]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">
                    Media & Consumables
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    High-grade cell culture media and complete cell harvesting
                    systems for efficient workflow completion.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-[#003a68] to-[#0096d6] rounded-2xl p-8 text-white">
                <p className="text-base leading-relaxed">
                  By integrating precision engineering with unwavering
                  reliability, our product lines are designed to empower your
                  research, improve reproducibility, and accelerate discovery in
                  your laboratory.
                </p>
                <div className="mt-6">
                  <Link
                    to="/products"
                    className="inline-flex items-center justify-center rounded-lg bg-white text-[#003a68] px-6 py-3 font-semibold shadow hover:shadow-md transition"
                  >
                    Browse Catalog
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products preview */}
      <section id="featured-products" className="container mx-auto px-4 mt-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl md:text-3xl font-bold">Featured Products</h2>
          <Link
            to="/products"
            className="hidden md:inline-flex text-sm hover:underline"
          >
            Browse all products
          </Link>
        </div>

        <FeaturedProductsWidget />

        {/*<div className="mt-6">
          <Link
            to="/products"
            className="inline-flex items-center rounded-lg bg-[hsl(var(--brand-end))] text-white px-5 py-3 font-semibold shadow hover:shadow-md transition"
          >
            Browse all products
          </Link>
        </div>*/}
      </section>

      {/* Knowledge Hub */}
      <section className="container mx-auto px-4 mt-20">
        <KnowledgeHubWidget />
      </section>

      {/* Contact teaser */}
      <section className="container mx-auto px-4 mt-20 mb-24">
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold">FAQs</h3>
            <div className="mt-6">
              <FAQWidget />
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const form = new FormData(e.currentTarget as HTMLFormElement);
              console.log(Object.fromEntries(form.entries()));
              alert("Thank you! We will contact you shortly.");
            }}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="grid gap-4">
              <h3 className="text-2xl md:text-3xl font-bold">Contact Us</h3>
              <div className="rounded-md bg-slate-50 p-3 text-slate-700 text-sm">
                <div className="font-semibold">Contact details</div>
                <ul className="mt-2 space-y-1">
                  <li>Phone: +7 (495) 000-00-00</li>
                  <li>Email: contact@escobiosafety.org</li>
                  <li>Mon–Fri: 9:00–19:00</li>
                </ul>
              </div>

              <label className="grid gap-2 text-sm">
                <span>Name</span>
                <input
                  name="name"
                  required
                  className="h-11 rounded-lg bg-white text-slate-900 border border-slate-300 px-3 outline-none focus:ring-2 focus:ring-[hsl(var(--brand-end))]"
                />
              </label>
              <label className="grid gap-2 text-sm">
                <span>Phone or email</span>
                <input
                  name="contact"
                  required
                  className="h-11 rounded-lg bg-white text-slate-900 border border-slate-300 px-3 outline-none focus:ring-2 focus:ring-[hsl(var(--brand-end))]"
                />
              </label>
              <label className="grid gap-2 text-sm">
                <span>Message</span>
                <textarea
                  name="message"
                  rows={4}
                  className="rounded-lg bg-white text-slate-900 border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[hsl(var(--brand-end))]"
                />
              </label>
              <button className="mt-2 inline-flex items-center justify-center rounded-lg bg-[hsl(var(--brand-end))] text-white px-5 py-3 font-semibold shadow hover:shadow-md transition">
                Send request
              </button>
              <p className="text-xs text-slate-500">
                By submitting, you agree to the processing of personal data.
              </p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon: Icon, title }: { icon: any; title: string }) {
  return (
    <div className="aspect-square rounded-2xl border border-slate-200 bg-white flex flex-col items-center justify-center text-center p-4">
      <Icon className="h-8 w-8 text-[hsl(var(--brand-end))]" />
      <span className="mt-2 text-base">{title}</span>
    </div>
  );
}

function BenefitCard({ title, descr }: { title: string; descr: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-transparent via-transparent to-[#0096d6]/10"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-1 bg-gradient-to-r from-[#003a68] via-[#0096d6] to-[#003a68]"
        aria-hidden
      />
      <div className="relative z-10 space-y-3">
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="text-base leading-relaxed text-slate-600">{descr}</p>
      </div>
    </div>
  );
}

function ResourceCard({ title }: { title: string }) {
  return (
    <Link
      to="/news"
      className="rounded-2xl border border-slate-200 bg-white p-6 block hover:shadow-sm transition-shadow"
    >
      <div className="text-sm text-slate-500">Featured</div>
      <h3 className="mt-2 font-semibold text-xl">{title}</h3>
      <p className="mt-2 text-base text-slate-600">
        Explore best practices, standards and industry insights curated by our
        experts.
      </p>
      <span className="mt-4 inline-flex text-base underline">Read more</span>
    </Link>
  );
}
