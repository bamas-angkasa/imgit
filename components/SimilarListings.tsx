"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Listing } from "@/lib/types";
import Toast from "./Toast";

interface SimilarListingsProps {
  listings: Listing[];
}

export default function SimilarListings({ listings }: SimilarListingsProps) {
  const [toast, setToast] = useState<string | null>(null);

  return (
    <>
      <div className="overflow-x-auto pb-4 -mx-4 px-4">
        <div className="flex gap-3" style={{ minWidth: "max-content" }}>
          {listings.map((listing) => {
            const imageUrl =
              listing.photos[0]?.url ||
              `https://picsum.photos/seed/${listing.id}/400/300`;
            return (
              <Link
                key={listing.id}
                href={`/${listing.id}`}
                className="flex-shrink-0 w-44 group"
              >
                <div className="bg-card rounded-lg border border-border overflow-hidden hover:border-accent/40 transition-all duration-200 hover:scale-[1.02]">
                  <div className="relative w-full h-28 overflow-hidden">
                    <Image
                      src={imageUrl}
                      alt={listing.title}
                      fill
                      className="object-cover"
                      sizes="176px"
                    />
                  </div>
                  <div className="px-2 py-1.5">
                    <p className="text-[12px] text-white truncate leading-snug">
                      {listing.title}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </>
  );
}
