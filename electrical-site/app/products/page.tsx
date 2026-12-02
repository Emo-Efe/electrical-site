import type { Metadata } from "next";
import ProductBrowser from "@/components/ProductBrowser";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Products | ${site.name}`,
  description:
    "Conduit materials, wires and cables, earthing, protection, power and distribution, overhead, switches and sockets, fittings and lighting. Select products and request a quotation.",
};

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
          <ProductBrowser />
        </div>
      </div>
    </main>
  );
}