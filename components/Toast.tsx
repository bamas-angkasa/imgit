"use client";

import { useEffect } from "react";

interface ToastProps {
  message: string;
  onDismiss: () => void;
}

export default function Toast({ message, onDismiss }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 2000);
    return () => clearTimeout(t);
  }, [onDismiss]);

  return (
    <div
      className="fixed bottom-6 right-6 z-[400] flex items-center gap-2
                 px-4 py-3 min-w-[200px] max-w-xs
                 bg-[var(--color-surface-raised)] border border-[var(--color-border)]
                 border-l-[3px] border-l-[var(--color-primary)]
                 rounded-[var(--radius-md)] shadow-[var(--shadow-md)]
                 text-sm text-[var(--color-text)] font-body
                 animate-slide-in"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
           stroke="var(--color-primary)" strokeWidth="1.5"
           strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
      {message}
    </div>
  );
}
