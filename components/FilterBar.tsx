"use client";

import { useState } from "react";

interface FilterBarProps {
  filters: string[];
}

export default function FilterBar({ filters }: FilterBarProps) {
  const [active, setActive] = useState("All");

  return (
    <div
      className="filter-bar flex items-center gap-2 overflow-x-auto px-4"
      style={{
        padding: "var(--space-md) var(--space-md)",
        borderBottom: "1px solid var(--color-border)",
        maxWidth: 1440,
        margin: "0 auto",
      }}
    >
      {filters.map((f) => {
        const isActive = active === f;
        return (
          <button
            key={f}
            onClick={() => setActive(f)}
            className="whitespace-nowrap flex-shrink-0 cursor-pointer font-body transition-all duration-200"
            style={{
              padding: "6px 14px",
              borderRadius: 20,
              border: `1px solid ${isActive ? "var(--color-primary)" : "var(--color-border)"}`,
              background: isActive ? "var(--color-surface-raised)" : "transparent",
              color: isActive ? "var(--color-primary)" : "var(--color-text-muted)",
              fontSize: 14,
              minHeight: 36,
            }}
          >
            {f}
          </button>
        );
      })}
    </div>
  );
}
