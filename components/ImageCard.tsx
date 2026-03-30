"use client";

import React, { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import ContextMenu from "./ContextMenu";
import { Listing } from "@/lib/types";

interface ImageCardProps {
  listing: Listing;
  onToast: (msg: string) => void;
}

export default function ImageCard({ listing, onToast }: ImageCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const photo = listing.photos[0];
  const imageUrl   = photo?.url    ?? `https://picsum.photos/seed/${listing.id}/800/600`;
  const imageW     = photo?.width  ?? 800;
  const imageH     = photo?.height ?? 600;

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    // Card — cursor:pointer + transition per design system
    <div className="group relative cursor-pointer">
      {/* Image container — rounded-xl (radius-xl=16px), border, hover glow */}
      <Link href={`/${listing.id}`} tabIndex={0}>
        <div
          className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)]
                     transition-all duration-200 ease-out
                     group-hover:-translate-y-0.5
                     group-hover:shadow-[var(--shadow-lg),var(--shadow-glow)]
                     group-hover:border-[var(--color-primary)]"
        >
          <Image
            src={imageUrl}
            alt={listing.title}
            width={imageW}
            height={imageH}
            className="w-full h-auto block object-cover"
            sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            placeholder="blur"
            blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMTYxQjIyIi8+PC9zdmc+"
          />
        </div>
      </Link>

      {/* Title row — always visible (mobile: full; desktop: beneath image) */}
      <div className="flex items-center justify-between gap-4 pt-1 pb-0.5">
        <Link href={`/${listing.id}`} className="flex-1 min-w-0">
          <p className="text-[var(--color-text-muted)] text-[10px] font-normal leading-4 line-clamp-1 font-body">
            {listing.title}
          </p>
        </Link>

        {/* Three-dot menu — visible on hover (desktop), always on mobile */}
        <div className="relative flex-shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((prev) => !prev);
            }}
            className="w-4 h-4 flex items-center justify-center rounded
                       text-[var(--color-text-muted)] hover:text-[var(--color-text)]
                       opacity-100 md:opacity-0 md:group-hover:opacity-100
                       transition-opacity duration-150 cursor-pointer"
            aria-label={`More options for ${listing.title}`}
          >
            {/* more-horizontal icon — Lucide style, stroke 1.5 */}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="1.5"
                 strokeLinecap="round" strokeLinejoin="round">
              <circle cx="5"  cy="12" r="1" fill="currentColor"/>
              <circle cx="12" cy="12" r="1" fill="currentColor"/>
              <circle cx="19" cy="12" r="1" fill="currentColor"/>
            </svg>
          </button>

          {menuOpen && (
            <ContextMenu
              imageUrl={imageUrl}
              listingId={listing.id}
              onClose={closeMenu}
              onToast={onToast}
              position={{ top: "100%", right: "0", marginTop: "4px" }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
