"use client";

import Image from "next/image";
import { useState } from "react";
import { Listing } from "@/lib/types";

interface NewestListingCardProps {
  listing: Listing;
}

export default function NewestListingCard({ listing }: NewestListingCardProps) {
  const [showDesc, setShowDesc] = useState(false);
  const photos = listing.photos;
  const mainPhoto = photos[0]?.url || `https://picsum.photos/seed/${listing.id}/384/288`;

  // Format price as USD for display (mock conversion)
  const priceUsd = (listing.price / 16000).toFixed(2);

  return (
    <div className="w-96 p-3 bg-gradient-to-br from-gray-800/0 to-indigo-700/30 rounded-lg outline outline-1 outline-gray-700 flex flex-col gap-3 overflow-hidden">
      {/* Photo strip - vertical stack of listing photos */}
      <div className="flex flex-col gap-2 overflow-hidden max-h-72 rounded-lg">
        {photos.map((photo, i) => (
          <div key={i} className="relative w-full overflow-hidden rounded-lg flex-shrink-0">
            <Image
              src={photo.url}
              alt={`Photo ${i + 1}`}
              width={384}
              height={216}
              className="w-full h-auto object-cover"
              sizes="384px"
            />
          </div>
        ))}
        {/* Fill with extra placeholder gradients if only 1 photo */}
        {photos.length < 2 && (
          <div className="w-full h-36 rounded-lg bg-gradient-to-r from-indigo-500 via-sky-500 to-sky-700 opacity-30" />
        )}
      </div>

      {/* Seller + title */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          {/* Thumbnail */}
          <div className="w-28 h-28 rounded-lg overflow-hidden flex-shrink-0 relative">
            <Image
              src={mainPhoto}
              alt={listing.title}
              fill
              className="object-cover"
              sizes="112px"
            />
          </div>

          <div className="flex-1 flex flex-col gap-3">
            {/* Seller row */}
            <div className="flex items-center">
              <div className="flex items-center gap-1.5">
                {/* Avatar with online dot */}
                <div className="w-3.5 h-3.5 relative flex-shrink-0">
                  <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 border-[0.5px] border-white" />
                  {listing.seller.online && (
                    <div className="w-1.5 h-1.5 absolute right-0 bottom-0 bg-green-500 rounded-full outline outline-[0.5px] outline-white" />
                  )}
                </div>
                <span className="text-gray-50 text-xs font-semibold leading-4 line-clamp-1">
                  {listing.seller.name}
                </span>
              </div>
              {listing.seller.rating && (
                <div className="flex items-center gap-1 overflow-hidden ml-1">
                  <div className="flex items-center gap-0.5">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M6 1l1.236 2.504 2.764.402-2 1.95.472 2.752L6 7.28l-2.472 1.328.472-2.752-2-1.95 2.764-.402L6 1z" fill="#F59E0B"/>
                    </svg>
                    <span className="text-amber-400 text-[10px] font-semibold leading-[10px]">
                      {listing.seller.rating}
                    </span>
                  </div>
                  <span className="text-gray-400 text-[10px] font-normal leading-[10px]">
                    ({listing.seller.reviewCount})
                  </span>
                </div>
              )}
            </div>

            {/* Title */}
            <p className="text-gray-50 text-sm font-semibold leading-5 line-clamp-3">
              {listing.title}
            </p>

            {/* Show description */}
            <button
              onClick={() => setShowDesc(!showDesc)}
              className="text-gray-50 text-[10px] font-semibold underline leading-4 line-clamp-1 text-left"
            >
              {showDesc ? "Hide description" : "Show description"}
            </button>
          </div>
        </div>
      </div>

      {/* Metadata + price */}
      <div className="flex flex-col gap-3">
        <div className="h-px bg-gray-600" />

        {/* Type / Collector / Server */}
        <div className="flex items-start gap-3 h-5">
          <div className="flex-1 flex flex-col">
            <span className="text-gray-300 text-[8px] font-normal leading-[8px]">Type</span>
            <div className="flex items-center gap-0.5">
              <span className="text-gray-50 text-[10px] font-semibold leading-4 line-clamp-1">
                {listing.type || "Account"}
              </span>
            </div>
          </div>
          <div className="flex-1 flex flex-col">
            <span className="text-gray-300 text-[8px] font-normal leading-[8px]">Collector</span>
            <span className="text-gray-50 text-[10px] font-semibold leading-4 line-clamp-1">
              {listing.collector || "—"}
            </span>
          </div>
          <div className="flex-1 flex flex-col">
            <span className="text-gray-300 text-[8px] font-normal leading-[8px]">Server</span>
            <span className="text-gray-50 text-[10px] font-semibold leading-4 line-clamp-1">
              {listing.server || "—"}
            </span>
          </div>
        </div>

        {/* Price + stock */}
        <div className="h-14 p-3 bg-gray-900 rounded-lg flex items-center gap-3">
          <div className="flex-1 flex items-center gap-3">
            <span className="flex-1 text-amber-300 text-xl font-semibold leading-7">
              ${priceUsd}
            </span>
            <div className="flex-1 flex flex-col gap-1">
              <div className="flex items-start gap-0.5">
                <span className="w-14 text-gray-300 text-xs font-normal leading-4">Stock</span>
                <span className="text-gray-300 text-xs font-normal leading-4">:</span>
                <span className="flex-1 text-gray-50 text-xs font-semibold leading-4">
                  {listing.stock ?? "—"}
                </span>
              </div>
              <div className="flex items-start gap-0.5">
                <span className="text-gray-300 text-xs font-normal leading-4">Min Order</span>
                <span className="text-gray-300 text-xs font-normal leading-4">:</span>
                <span className="flex-1 text-gray-50 text-xs font-semibold leading-4">
                  {listing.minOrder ?? 1}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
