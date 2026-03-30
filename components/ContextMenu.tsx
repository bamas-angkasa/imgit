"use client";

import React, { useEffect, useRef } from "react";

interface ContextMenuProps {
  imageUrl: string;
  listingId: string;
  onClose: () => void;
  onToast: (msg: string) => void;
  position?: React.CSSProperties;
}

export default function ContextMenu({
  imageUrl,
  listingId,
  onClose,
  onToast,
  position,
}: ContextMenuProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [onClose]);

  async function handleCopyImage() {
    try {
      const res = await fetch(imageUrl);
      const blob = await res.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ [blob.type]: blob }),
      ]);
      onToast("Image copied!");
    } catch {
      onToast("Failed to copy image");
    }
    onClose();
  }

  function handleShareLink() {
    const url = `${window.location.origin}/${listingId}`;
    navigator.clipboard.writeText(url).then(() => onToast("Link copied!"));
    onClose();
  }

  return (
    <div
      ref={ref}
      className="absolute z-[100] p-1 rounded-[var(--radius-md)] flex flex-col gap-0.5 min-w-[160px]"
      style={{
        background: "var(--color-surface-raised)",
        border: "1px solid var(--color-border)",
        boxShadow: "var(--shadow-lg)",
        ...position,
      }}
    >
      <button
        onClick={handleCopyImage}
        className="h-9 px-3 flex items-center gap-2 rounded-[var(--radius-sm)] text-left w-full cursor-pointer
                   text-[var(--color-text)] text-sm font-body transition-colors duration-150
                   hover:bg-[var(--color-surface)]"
      >
        {/* copy icon — Lucide */}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
             stroke="var(--color-text-muted)" strokeWidth="1.5"
             strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
        </svg>
        Copy image
      </button>

      <button
        onClick={handleShareLink}
        className="h-9 px-3 flex items-center gap-2 rounded-[var(--radius-sm)] text-left w-full cursor-pointer
                   text-[var(--color-text)] text-sm font-body transition-colors duration-150
                   hover:bg-[var(--color-surface)]"
      >
        {/* share-2 icon — Lucide */}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
             stroke="var(--color-text-muted)" strokeWidth="1.5"
             strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
          <circle cx="18" cy="5" r="3"/>
          <circle cx="6" cy="12" r="3"/>
          <circle cx="18" cy="19" r="3"/>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
        </svg>
        Share this link
      </button>
    </div>
  );
}
