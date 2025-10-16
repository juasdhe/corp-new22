import { useMemo, useState, useRef, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { PageBanner } from "@/components/layout/PageBanner";
import ContactModal from "@/components/ContactModal";
import type { Product } from "@/entities/product";
import { ProductCard } from "@/components/cards/ProductCard";
import { CatalogFilterDesktop } from "@/components/features/CatalogFilterDesktop";
import { CatalogFilterMobile } from "@/components/features/CatalogFilterMobile";

export default function Catalog() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category") || null;

  // Mobile drawers state
  const [openCatSheet, setOpenCatSheet] = useState(false);
  const [openTagSheet, setOpenTagSheet] = useState(false);
  const [draftTags, setDraftTags] = useState<Set<string>>(new Set());

  const productsTopRef = useRef<HTMLDivElement>(null);
  const scrollToProducts = () => {
    const el = productsTopRef.current;
    if (!el) return;
    const headerOffset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        const tryFetch = async (url: string) => {
          const res = await fetch(url, {
            headers: { "cache-control": "no-cache" },
            credentials: "same-origin",
          });
          if (!res.ok)
            throw new Error(`Failed to load products: ${res.status}`);
          return (await res.json()) as Product[];
        };

        let data: Product[] | null = null;
        try {
          data = await tryFetch("/data/products.json");
        } catch (err) {
          // Attempt with absolute origin in case base path differs
          try {
            const origin =
              typeof window !== "undefined" ? window.location.origin : "";
            if (origin) data = await tryFetch(origin + "/data/products.json");
          } catch (err2) {
            // no-op, will throw below
          }
        }

        if (!data) throw new Error("Failed to load products.json from server");
        if (!cancelled) setProducts(data);
      } catch (e: any) {
        if (!cancelled)
          setError(String(e?.message || "Failed to load products"));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const allCategories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))).sort(),
    [products],
  );
  const allTags = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.tags))).sort(),
    [products],
  );

  const categoryIndex = useMemo(() => {
    const map = new Map<string, string>();
    const normalize = (s: string) =>
      s.normalize("NFKC").replace(/\s+/g, " ").trim();
    for (const c of allCategories) map.set(normalize(c), c);
    return map;
  }, [allCategories]);

  useEffect(() => {
    if (!products.length) return;
    const normalize = (s: string) =>
      s.normalize("NFKC").replace(/\s+/g, " ").trim();
    if (!categoryParam) {
      if (selectedCategory !== null) setSelectedCategory(null);
      return;
    }
    const original = categoryIndex.get(normalize(categoryParam));
    if (original) {
      if (selectedCategory !== original) setSelectedCategory(original);
    } else {
      const next = new URLSearchParams(searchParams);
      next.delete("category");
      setSearchParams(next, { replace: true });
      if (selectedCategory !== null) setSelectedCategory(null);
    }
  }, [products.length, categoryParam, categoryIndex, selectedCategory]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (
        q &&
        !`${p.title} ${p.category} ${p.tags.join(" ")}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      if (selectedCategory && p.category !== selectedCategory) {
        return false;
      }
      if (selectedTags.size > 0 && !p.tags.some((t) => selectedTags.has(t))) {
        return false;
      }
      return true;
    });
  }, [query, selectedCategory, selectedTags, products]);

  const grouped = useMemo(() => {
    const map = new Map<string, Product[]>();
    for (const p of filtered) {
      if (!map.has(p.category)) map.set(p.category, []);
      map.get(p.category)!.push(p);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactProduct, setContactProduct] = useState<Product | null>(null);

  const _filtersDidMount = useRef(true);
  useEffect(() => {
    if (_filtersDidMount.current) {
      _filtersDidMount.current = false;
      return;
    }
    scrollToProducts();
  }, [selectedCategory, query, selectedTags]);

  return (
    <div className="bg-white text-slate-900">
      <PageBanner
        title="Products"
        description="Explore our comprehensive cell culture solutions and laboratory equipment."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      {/* Product Lines Section */}
      <section className="relative bg-gradient-to-b from-white via-white to-slate-50 py-16 md:py-24">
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
                Cell culture lies at the heart of modern life science research. To support this, Esco provides comprehensive and high-quality equipment. Esco's extensive product lines are designed to cover every stage of the cell culture workflow, from initial preparation to final harvest.
              </p>

              <div className="grid md:grid-cols-2 gap-8 my-10">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#0096d6]/10 mb-4">
                    <svg className="w-6 h-6 text-[#0096d6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Essential Instruments</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Biosafety cabinets, CO2 incubators, laminar flow cabinets, and centrifuges for creating and maintaining a sterile environment.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#0096d6]/10 mb-4">
                    <svg className="w-6 h-6 text-[#0096d6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Precision Tools</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Pipettes, bioreactors, and advanced cell culture monitoring systems for precise control and optimal results.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#0096d6]/10 mb-4">
                    <svg className="w-6 h-6 text-[#0096d6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Storage & Preservation</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Ultra-low temperature freezers and liquid nitrogen containers to ensure the integrity and longevity of your cultures.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#0096d6]/10 mb-4">
                    <svg className="w-6 h-6 text-[#0096d6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Media & Consumables</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    High-grade cell culture media and complete cell harvesting systems for efficient workflow completion.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-[#003a68] to-[#0096d6] rounded-2xl p-8 text-white">
                <p className="text-base leading-relaxed">
                  By integrating precision engineering with unwavering reliability, our product lines are designed to empower your research, improve reproducibility, and accelerate discovery in your laboratory.
                </p>
                <div className="mt-6">
                  <a href="#products" className="inline-flex items-center justify-center rounded-lg bg-white text-[#003a68] px-6 py-3 font-semibold shadow hover:shadow-md transition">
                    Browse Catalog
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CatalogFilterMobile
        query={query}
        onQueryChange={setQuery}
        selectedCategory={selectedCategory}
        allCategories={allCategories}
        onCategoryChange={setSelectedCategory}
        selectedTags={selectedTags}
        allTags={allTags}
        openCatSheet={openCatSheet}
        setOpenCatSheet={setOpenCatSheet}
        openTagSheet={openTagSheet}
        setOpenTagSheet={setOpenTagSheet}
        draftTags={draftTags}
        setDraftTags={setDraftTags}
        onTagsApply={() => {
          setSelectedTags(new Set(draftTags));
          setOpenTagSheet(false);
        }}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
      />

      <div id="products" className="container mx-auto px-4 py-10 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-12">
          <CatalogFilterDesktop
            query={query}
            onQueryChange={setQuery}
            allTags={allTags}
            selectedTags={selectedTags}
            onTagsChange={setSelectedTags}
            allCategories={allCategories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onScroll={scrollToProducts}
          />

          {/* Results */}
          <main className="lg:col-span-9">
            <div ref={productsTopRef} />
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-slate-600">
                {loading
                  ? "Loading products..."
                  : `Showing ${filtered.length} of ${products.length}`}
              </p>
              <Link
                to="/contact"
                className="hidden md:inline-flex text-sm text-[hsl(var(--brand-end))] hover:underline"
              >
                Need help choosing?
              </Link>
            </div>

            {error ? (
              <div className="mt-8 rounded-xl border border-slate-200 p-8 text-center text-red-700">
                {error}
              </div>
            ) : loading ? (
              <div className="mt-8 rounded-xl border border-slate-200 p-8 text-center text-slate-700">
                Loading products...
              </div>
            ) : grouped.length === 0 ? (
              <div className="mt-8 rounded-xl border border-slate-200 p-8 text-center text-slate-700">
                No products match your filters.
              </div>
            ) : (
              <div className="mt-6 space-y-10">
                {grouped.map(([category, items]) => (
                  <section key={category}>
                    <h2 className="text-xl font-bold">{category}</h2>
                    <div className="mt-4 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                      {items.map((p) => (
                        <ProductCard
                          key={p.id}
                          product={p}
                          onRequest={() => {
                            setContactProduct(p);
                            setContactModalOpen(true);
                          }}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
      <ContactModal
        open={contactModalOpen}
        productName={contactProduct?.title ?? null}
        onOpenChange={(v) => {
          setContactModalOpen(v);
          if (!v) setContactProduct(null);
        }}
      />
    </div>
  );
}
