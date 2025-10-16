import { Link } from "react-router-dom";

import { PageBanner } from "@/components/layout/PageBanner";

export default function About() {
  return (
    <div className="bg-white text-slate-900">
      <PageBanner
        title="About Us"
        description="Discover Esco Cell Culture Institute and our mission to advance cell culture excellence globally."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />
      {/* Hero */}
      <section className="relative container mx-auto px-4 py-16 md:py-24">
        <div
          className="pointer-events-none absolute left-[12%] top-16 hidden h-56 w-56 rounded-full bg-[#0096d6]/12 blur-3xl md:block"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute right-[8%] top-32 hidden h-72 w-72 rounded-full bg-[#003a68]/12 blur-3xl lg:block"
          aria-hidden
        />
        <div className="relative grid items-center gap-12 lg:grid-cols-2">
          <div className="relative space-y-5 lg:max-w-xl">
            <h1 className="text-3xl font-bold leading-tight text-slate-900 md:text-5xl">
              Esco Cell Culture Institute
            </h1>
            <p className="max-w-prose text-base text-slate-700 md:text-lg">
              Esco is a leading provider of cell culture solutions, established
              as a manufacturer of precision laboratory equipment. It has since
              evolved into a pivotal force, utilizing its strategic position to
              serve the global life sciences community by connecting researchers
              with the highest quality technologies. The company is a recognized
              leader in core cell culture instruments—including CO2 incubators,
              bioreactors, and biosafety cabinets—and supports a significant
              international network of laboratories.
            </p>
            <p className="max-w-prose text-base text-slate-700 md:text-lg">
              A cornerstone of fulfilling this mission was the founding of the
              Esco Cell Culture Institute. The Institute was established to
              advance our core vision of building a stronger, more collaborative
              global research ecosystem. Moving beyond manufacturing hardware,
              it serves as a foundational pillar for scientific advancement and
              education. By providing expert training, certification, and a
              comprehensive knowledge hub, the Institute empowers researchers
              worldwide.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[hsl(var(--brand-end))] px-5 py-3 font-semibold text-white shadow transition hover:-translate-y-0.5 hover:shadow-md"
              >
                Contact us
              </Link>
              <Link
                to="/resources"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 py-3 font-semibold transition hover:-translate-y-0.5 hover:bg-slate-50"
              >
                Explore resources
              </Link>
            </div>
          </div>
          <div className="relative lg:pl-8">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-lg backdrop-blur-sm md:p-8">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#003a68] via-[#0096d6] to-[#003a68]"
                aria-hidden
              />
              <h3 className="text-xl font-semibold text-slate-900">
                Core Competencies
              </h3>
              <ul className="mt-6 space-y-5">
                <li className="relative pl-10 text-sm leading-relaxed text-slate-700">
                  <span
                    className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#003a68]/10 text-[#003a68] ring-2 ring-white shadow-sm"
                    aria-hidden
                  >
                    <span className="h-2 w-2 rounded-full bg-[#003a68]" />
                  </span>
                  <span className="font-semibold">CO2 Incubators:</span>{" "}
                  Precision environmental control for optimal cell culture
                  conditions.
                </li>
                <li className="relative pl-10 text-sm leading-relaxed text-slate-700">
                  <span
                    className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#003a68]/10 text-[#003a68] ring-2 ring-white shadow-sm"
                    aria-hidden
                  >
                    <span className="h-2 w-2 rounded-full bg-[#003a68]" />
                  </span>
                  <span className="font-semibold">Bioreactors:</span> Advanced
                  systems for scalable cell culture and bioprocessing.
                </li>
                <li className="relative pl-10 text-sm leading-relaxed text-slate-700">
                  <span
                    className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#003a68]/10 text-[#003a68] ring-2 ring-white shadow-sm"
                    aria-hidden
                  >
                    <span className="h-2 w-2 rounded-full bg-[#003a68]" />
                  </span>
                  <span className="font-semibold">Biosafety Cabinets:</span>{" "}
                  Industry-leading safety solutions for sensitive research and
                  handling.
                </li>
                <li className="relative pl-10 text-sm leading-relaxed text-slate-700">
                  <span
                    className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#003a68]/10 text-[#003a68] ring-2 ring-white shadow-sm"
                    aria-hidden
                  >
                    <span className="h-2 w-2 rounded-full bg-[#003a68]" />
                  </span>
                  <span className="font-semibold">Global Support Network:</span>{" "}
                  Expert assistance across more than 100 countries.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="relative container mx-auto mt-20 px-4">
        <div
          className="pointer-events-none absolute inset-x-6 -top-10 hidden h-32 rounded-full bg-[#0096d6]/10 blur-3xl md:block"
          aria-hidden
        />
        <div className="relative grid gap-6 md:grid-cols-3">
          <MissionCard
            title="Cultivate a Global Culture of Excellence"
            descr="Educate and certify scientists worldwide, ensuring the highest standards of cell culture practice, reproducibility, and experimental integrity."
          />
          <MissionCard
            title="Bridge the Knowledge and Skill Gap"
            descr="Act as a central resource for advanced protocols, troubleshooting, and practical skills development, leveraging our deep industry expertise."
          />
          <MissionCard
            title="Empower the Next Generation of Discovery"
            descr="Accelerate scientific breakthroughs by empowering researchers with the mastery to utilize advanced equipment effectively and harness the full potential of their cell-based models."
          />
        </div>
      </section>

      {/* Call to action */}
      <section className="container mx-auto mt-20 mb-24 px-4">
        <div className="relative overflow-hidden rounded-3xl border border-transparent bg-gradient-to-r from-[#003a68] via-[#005a9f] to-[#0096d6] p-6 text-white shadow-xl md:flex md:items-center md:justify-between md:gap-8 md:p-10">
          <div
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_transparent_60%)] md:block"
            aria-hidden
          />
          <div className="relative z-10 max-w-2xl space-y-3">
            <h3 className="text-2xl font-bold text-white md:text-3xl">
              Join the Cell Culture Revolution
            </h3>
            <p className="text-white/90">
              Whether you're looking to optimize your cell culture workflows,
              develop expertise, or access cutting-edge technologies, our
              comprehensive ecosystem of tools and knowledge is designed to
              accelerate your research and drive scientific discovery.
            </p>
          </div>
          <div className="relative z-10 mt-6 flex flex-wrap gap-3 md:mt-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-3 font-semibold text-[#003a68] shadow transition hover:-translate-y-0.5 hover:shadow-md"
            >
              Get in touch
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center justify-center rounded-lg border border-white/60 px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              Browse products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function MissionCard({ title, descr }: { title: string; descr: string }) {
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
        <p className="text-sm leading-relaxed text-slate-600">{descr}</p>
      </div>
    </div>
  );
}
