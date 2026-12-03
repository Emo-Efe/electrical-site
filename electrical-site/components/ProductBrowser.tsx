"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Gallery, { type GalleryImage } from "@/components/Gallery";
import { categories, slugify } from "@/data/products";

type Props = {
  /** Section photos, used only by categories with groupImages (Wires and cables) */
  images?: Record<string, string>;
  /** Gallery photos for each category, keyed by category slug */
  galleries?: Record<string, GalleryImage[]>;
};

export default function ProductBrowser({ images = {}, galleries = {} }: Props) {
  const [activeSlug, setActiveSlug] = useState(categories[0].slug);
  const [selected, setSelected] = useState<Record<string, string>>({}); // key -> label
  const category = categories.find((c) => c.slug === activeSlug) ?? categories[0];
  const gallery = galleries[category.slug] ?? [];

  function toggle(key: string, label: string) {
    setSelected((prev) => {
      const next = { ...prev };
      if (next[key]) delete next[key];
      else next[key] = label;
      return next;
    });
  }

  const entries = Object.entries(selected);
  const quoteHref = `/contact?items=${encodeURIComponent(entries.map(([, l]) => l).join("|"))}`;

  return (
    <div className={entries.length > 0 ? "pb-28" : ""}>
      <label htmlFor="category" className="block text-lg font-semibold">
        Choose a product category
      </label>
      <select
        id="category"
        value={activeSlug}
        onChange={(e) => setActiveSlug(e.target.value)}
        className="mt-2 w-full max-w-md rounded border border-[#0F1B2D]/40 bg-white px-3 py-3 text-lg font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1B9AD6]"
      >
        {categories.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.title}
          </option>
        ))}
      </select>

      <section className="mt-10" aria-live="polite">
        <h2 className="border-l-4 border-[#E02B2B] pl-4 text-2xl font-bold md:text-3xl">
          {category.title}
        </h2>

        {category.overview?.map((p) => (
          <p key={p} className="mt-4 max-w-3xl text-[#0F1B2D]/80">
            {p}
          </p>
        ))}

        {category.recommendation && (
          <p className="mt-5 max-w-3xl border-l-4 border-[#F5C400] bg-[#EEF1F5] p-4">
            <span className="font-semibold">Our recommendation: </span>
            {category.recommendation}
          </p>
        )}

        {category.orderNote && (
          <p className="mt-5 max-w-3xl border-l-4 border-[#1B9AD6] bg-[#EEF1F5] p-4">
            <span className="font-semibold">For an accurate quotation, tell us: </span>
            {category.orderNote}
          </p>
        )}

        {gallery.length > 0 && (
          <div className="mt-8">
            <h3 className="text-xl font-semibold">Gallery</h3>
            <div className="mt-4">
              <Gallery images={gallery} />
            </div>
          </div>
        )}

        {category.comingSoon && (
          <div className="mt-8 max-w-2xl rounded bg-[#EEF1F5] p-6">
            <p className="font-semibold">
              {gallery.length > 0
                ? "Interested in any of these?"
                : "The full list for this category is being added."}
            </p>
            <p className="mt-2 text-[#0F1B2D]/75">
              Tell us what you need and we will send you a quotation.
            </p>
            <Link
              href={`/contact?items=${encodeURIComponent(`Enquiry about: ${category.title}`)}`}
              className="mt-4 inline-block rounded bg-[#F5C400] px-5 py-3 font-semibold text-[#0F1B2D] hover:bg-[#ffd633]"
            >
              Request a quotation
            </Link>
          </div>
        )}

        {category.groups && category.groups.length > 3 && (
          <nav className="mt-8" aria-label={`${category.title} sections`}>
            <p className="font-semibold">Jump to:</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {category.groups.map((g) => (
                <li key={g.name}>
                  <a
                    href={`#g-${slugify(g.name)}`}
                    className="inline-block rounded-full border border-[#0F1B2D]/25 px-3 py-1 text-sm hover:bg-[#EEF1F5]"
                  >
                    {g.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {category.groups?.map((g) => {
          const groupImage = category.groupImages ? images[slugify(g.name)] : undefined;
          return (
            <div key={g.name} id={`g-${slugify(g.name)}`} className="mt-12 scroll-mt-24">
              <h3 className="border-l-4 border-[#F5C400] pl-3 text-xl font-semibold">{g.name}</h3>

              {(g.description || groupImage) && (
                <div
                  className={
                    groupImage
                      ? "mt-3 grid gap-5 md:grid-cols-[260px_1fr] md:items-start"
                      : "mt-2"
                  }
                >
                  {groupImage && (
                    <div className="relative aspect-[4/3] overflow-hidden rounded bg-[#EEF1F5]">
                      <Image
                        src={groupImage}
                        alt={g.name}
                        fill
                        sizes="(min-width: 768px) 260px, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  {g.description && (
                    <p className="max-w-3xl text-[#0F1B2D]/75">{g.description}</p>
                  )}
                </div>
              )}

              <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((item) => {
                  const key = `${category.slug}|${g.name}|${item.name}`;
                  const label = g.labelPrefix ? `${g.labelPrefix}, ${item.name}` : item.name;
                  const checked = Boolean(selected[key]);
                  return (
                    <li key={key}>
                      <label
                        className={`flex cursor-pointer items-start gap-3 rounded border p-3 ${
                          checked
                            ? "border-[#1B9AD6] bg-[#1B9AD6]/10"
                            : "border-[#0F1B2D]/20 hover:bg-[#EEF1F5]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggle(key, label)}
                          className="mt-1 h-4 w-4 accent-[#1B9AD6]"
                        />
                        <span>
                          <span className="block font-medium">{item.name}</span>
                          {item.note && (
                            <span className="block text-sm text-[#0F1B2D]/65">{item.note}</span>
                          )}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>

              {(g.specs || g.applications || g.recommendation) && (
                <details className="mt-4 rounded bg-[#EEF1F5] p-4">
                  <summary className="cursor-pointer font-semibold">Specifications and uses</summary>
                  {g.specs && (
                    <>
                      <h4 className="mt-4 font-semibold">Specifications</h4>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-[#0F1B2D]/80">
                        {g.specs.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {g.applications && (
                    <>
                      <h4 className="mt-4 font-semibold">Common uses</h4>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-[#0F1B2D]/80">
                        {g.applications.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {g.recommendation && (
                    <p className="mt-4 text-[#0F1B2D]/80">
                      <span className="font-semibold">Recommendation: </span>
                      {g.recommendation}
                    </p>
                  )}
                </details>
              )}
            </div>
          );
        })}
      </section>

      <p className="mt-14 max-w-3xl text-sm text-[#0F1B2D]/65">
        Product specifications, certifications, approvals and brand availability are
        confirmed against the individual item supplied.
      </p>

      {entries.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/20 bg-[#0F1B2D] px-6 py-3 text-white">
          <div className="mx-auto max-w-5xl">
            <details className="mb-2">
              <summary className="cursor-pointer text-sm underline">Review your selection</summary>
              <ul className="mt-2 max-h-40 space-y-1 overflow-y-auto text-sm">
                {entries.map(([key, label]) => (
                  <li key={key} className="flex items-center justify-between gap-3">
                    <span>{label}</span>
                    <button
                      type="button"
                      onClick={() => toggle(key, label)}
                      className="shrink-0 rounded border border-white/40 px-2 py-0.5 hover:bg-white/10"
                      aria-label={`Remove ${label}`}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </details>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-semibold">
                {entries.length} {entries.length === 1 ? "item" : "items"} selected
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setSelected({})}
                  className="rounded border border-white/40 px-4 py-2 hover:bg-white/10"
                >
                  Clear
                </button>
                <Link
                  href={quoteHref}
                  className="rounded bg-[#F5C400] px-5 py-2 font-semibold text-[#0F1B2D] hover:bg-[#ffd633]"
                >
                  Request a quotation
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}