"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type GalleryImage = { src: string; alt: string };

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const isOpen = open !== null;

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    }
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lastFocus.current?.focus();
    };
  }, [isOpen, images.length]);

  function step(delta: number) {
    setOpen((i) => (i === null ? i : (i + delta + images.length) % images.length));
  }

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={(e) => {
                lastFocus.current = e.currentTarget;
                setOpen(i);
              }}
              aria-label={`View larger: ${img.alt}`}
              className="relative block aspect-square w-full overflow-hidden rounded bg-[#EEF1F5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B9AD6]"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 240px, (min-width: 640px) 30vw, 45vw"
                className="object-cover transition-transform hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-50 flex flex-col bg-black/90 p-4"
          onClick={() => setOpen(null)}
        >
          <div className="flex justify-end">
            <button
              ref={closeRef}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setOpen(null);
              }}
              className="rounded bg-white px-4 py-2 font-semibold text-[#0F1B2D]"
            >
              Close
            </button>
          </div>
          <div className="relative my-3 flex-1" onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[open].src}
              alt={images[open].alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <div
            className="flex items-center justify-between gap-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => step(-1)}
              className="rounded border border-white/50 px-4 py-2 hover:bg-white/10"
            >
              Previous
            </button>
            <span>
              {open + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={() => step(1)}
              className="rounded border border-white/50 px-4 py-2 hover:bg-white/10"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </>
  );
}