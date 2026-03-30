"use client";

import Image from "next/image";
import { useState } from "react";
import { Listing } from "@/lib/types";
import Toast from "./Toast";

interface ListingDetailProps {
  listing: Listing;
}

export default function ListingDetail({ listing }: ListingDetailProps) {
  const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const photos = listing.photos;

  function handleShare() {
    const url = `${window.location.origin}/${listing.id}`;
    navigator.clipboard.writeText(url).then(() => setToast("Link copied!"));
  }

  function openFullscreen(i: number) {
    setFullscreenIndex(i);
  }

  function closeFullscreen() {
    setFullscreenIndex(null);
  }

  return (
    <>
      <div className="flex-1 relative flex flex-col gap-8">
        {/* Title row */}
        <div className="flex justify-between items-start">
          <h1 className="w-[500px] text-gray-50 text-xl font-bold leading-7">
            {listing.title}
          </h1>

          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Share icon button */}
            <button
              onClick={handleShare}
              className="w-8 h-8 p-1.5 bg-gradient-to-l from-sky-500/20 to-indigo-500/20 rounded-lg outline outline-1 outline-sky-500 flex items-center justify-center hover:from-sky-500/30 hover:to-indigo-500/30 transition-colors"
              aria-label="Share"
            >
              <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
                <path d="M9 2L13 6M13 6L9 10M13 6H5.5A3.5 3.5 0 002 9.5V11" stroke="#F3F4F6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* See listing button */}
            <a
              href={listing.gamemarket_url || "https://gamemarket.gg"}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 bg-gradient-to-l from-sky-500 to-indigo-500 rounded-lg shadow-sm outline outline-1 outline-sky-500 flex items-center gap-1.5 overflow-hidden hover:opacity-90 transition-opacity"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2.5 8h11M8.5 3l5 5-5 5" stroke="#F3F4F6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="text-white text-xs font-medium leading-4">See listing</span>
            </a>
          </div>
        </div>

        {/* Image feed */}
        <div className="relative flex flex-col gap-4">
          {photos.map((photo, i) => (
            <div
              key={i}
              className={`relative w-full overflow-hidden cursor-pointer transition-all duration-200 ${
                i === 1
                  ? "shadow-[0px_4px_20px_0px_rgba(0,168,233,0.50)] outline outline-1 outline-sky-500"
                  : ""
              }`}
              onClick={() => openFullscreen(i)}
            >
              <Image
                src={photo.url}
                alt={`Photo ${i + 1}`}
                width={690}
                height={388}
                className="w-full h-auto object-cover"
                sizes="(max-width: 1440px) 50vw, 690px"
                priority={i === 0}
              />
              {/* Play button overlay on second image */}
              {i === 1 && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900/80">
                  <div className="p-2 bg-black/50 rounded-full flex items-center justify-center">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                      <circle cx="20" cy="20" r="18" stroke="#F9FAFB" strokeWidth="3"/>
                      <path d="M16 13l12 7-12 7V13z" fill="#F9FAFB"/>
                    </svg>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen overlay */}
      {fullscreenIndex !== null && (
        <div
          className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center"
          onClick={closeFullscreen}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-gray-800/80 border border-gray-700 flex items-center justify-center text-white hover:bg-gray-700 transition-colors"
            onClick={closeFullscreen}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>

          <div
            className="max-w-4xl max-h-[90vh] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photos[fullscreenIndex].url}
              alt={`Photo ${fullscreenIndex + 1}`}
              width={1200}
              height={800}
              className="max-h-[90vh] w-auto h-auto object-contain"
            />
          </div>

          {/* Prev/Next */}
          {photos.length > 1 && (
            <>
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-gray-800/80 border border-gray-700 flex items-center justify-center text-white hover:bg-gray-700 transition-colors"
                onClick={(e) => { e.stopPropagation(); setFullscreenIndex((fullscreenIndex - 1 + photos.length) % photos.length); }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button
                className="absolute right-16 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-gray-800/80 border border-gray-700 flex items-center justify-center text-white hover:bg-gray-700 transition-colors"
                onClick={(e) => { e.stopPropagation(); setFullscreenIndex((fullscreenIndex + 1) % photos.length); }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </>
          )}
        </div>
      )}

      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </>
  );
}
