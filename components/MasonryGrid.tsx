"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Listing } from "@/lib/types";
import ImageCard from "./ImageCard";
import Toast from "./Toast";

interface MasonryGridProps {
  listings: Listing[];
}

const ROW_H = 8;
const GAP   = 10;

function resizeItem(item: HTMLElement) {
  // Reset first so scrollHeight is re-calculated cleanly
  item.style.gridRowEnd = "";
  const spans = Math.ceil((item.scrollHeight + GAP) / (ROW_H + GAP));
  item.style.gridRowEnd = `span ${spans}`;
}

export default function MasonryGrid({ listings }: MasonryGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [toast, setToast] = useState<string | null>(null);
  const showToast = useCallback((msg: string) => setToast(msg), []);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const items = Array.from(grid.children) as HTMLElement[];

    // Resize all items + re-run when images load
    items.forEach((item) => {
      resizeItem(item);
      const imgs = item.querySelectorAll("img");
      imgs.forEach((img) => {
        if (img.complete) {
          resizeItem(item);
        } else {
          img.addEventListener("load", () => resizeItem(item), { once: true });
        }
      });
    });

    // Re-run on window resize (debounced 150ms per design system)
    let timer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const current = Array.from(grid.children) as HTMLElement[];
        current.forEach(resizeItem);
      }, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(timer);
    };
  }, [listings]);

  return (
    <>
      <div ref={gridRef} className="masonry-grid">
        {listings.map((listing) => (
          <div key={listing.id} className="masonry-item">
            <ImageCard listing={listing} onToast={showToast} />
          </div>
        ))}
      </div>

      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </>
  );
}
