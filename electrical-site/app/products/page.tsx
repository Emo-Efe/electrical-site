import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import ProductBrowser from "@/components/ProductBrowser";
import type { GalleryImage } from "@/components/Gallery";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Products | ${site.name}`,
  description:
    "Conduit materials, wires and cables, earthing, protection, power and distribution, overhead, switches and sockets, fittings and lighting. Select products and request a quotation.",
};

const IMAGE_FILE = /\.(jpe?g|png|webp)$/i;

// Section photos for Wires and cables: public/images/products/<section-name>.jpg
function loadSectionImages(): Record<string, string> {
  const dir = path.join(process.cwd(), "public", "images", "products");
  if (!fs.existsSync(dir)) return {};
  const images: Record<string, string> = {};
  for (const file of fs.readdirSync(dir)) {
    if (!IMAGE_FILE.test(file)) continue;
    images[file.replace(/\.[^.]+$/, "").toLowerCase()] = `/images/products/${file}`;
  }
  return images;
}

// Category galleries: every photo in public/images/gallery/<category-slug>/
function loadGalleries(): Record<string, GalleryImage[]> {
  const root = path.join(process.cwd(), "public", "images", "gallery");
  if (!fs.existsSync(root)) return {};
  const galleries: Record<string, GalleryImage[]> = {};
  for (const slug of fs.readdirSync(root)) {
    const dir = path.join(root, slug);
    if (!fs.statSync(dir).isDirectory()) continue;
    const files = fs
      .readdirSync(dir)
      .filter((f) => IMAGE_FILE.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    if (files.length === 0) continue;
    galleries[slug] = files.map((f) => {
      const words = f.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
      return {
        src: `/images/gallery/${slug}/${f}`,
        alt: words.charAt(0).toUpperCase() + words.slice(1),
      };
    });
  }
  return galleries;
}

export default function ProductsPage() {
  return (
    <main className="px-6 py-14 text-[#0F1B2D]">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold md:text-4xl">Our products</h1>
        <p className="mt-3 max-w-xl text-[#0F1B2D]/75">
          Choose a category, read the details, tick the products you need and
          request a quotation.
        </p>
        <div className="mt-8">
          <ProductBrowser images={loadSectionImages()} galleries={loadGalleries()} />
        </div>
      </div>
    </main>
  );
}