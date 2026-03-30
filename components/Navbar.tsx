"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[200] px-4 flex justify-between items-center"
         style={{
           height: "var(--nav-height)",
           background: "var(--color-surface)",
           borderBottom: "1px solid var(--color-border)",
         }}>
      {/* Logo */}
      <Link href="/" className="flex items-center">
        <Image
          src="/imgit.png"
          alt="Imgit"
          width={80}
          height={40}
          priority
          className="h-10 w-auto object-contain"
        />
      </Link>

      {/* Login */}
      <div className="flex justify-end items-center gap-4">
        <Link
          href="/login"
          className="flex justify-center items-center gap-2 overflow-hidden font-body transition-all duration-200
                     hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:shadow-[var(--shadow-glow)]"
          style={{
            padding: "8px 20px",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--color-border)",
            color: "var(--color-text)",
            fontSize: 14,
            fontWeight: 500,
            minHeight: 44,
          }}
        >
          Login
        </Link>
      </div>
    </nav>
  );
}
