import { getListings } from "@/lib/api";
import { GAME_FILTERS } from "@/lib/mock-data";
import MasonryGrid from "@/components/MasonryGrid";
import FilterBar from "@/components/FilterBar";

export default async function HomePage() {
  const listings = await getListings();

  return (
    <>
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden"
        style={{ minHeight: 260 }}
      >
        {/* background.png pattern */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/background.png')",
            backgroundSize: "cover",
            backgroundPosition: "top center",
            backgroundRepeat: "no-repeat",
          }}
        />
        {/* Radial dark wash over pattern (design system hero::before) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, rgba(13,17,23,0.4) 0%, rgba(13,17,23,0.85) 100%)",
          }}
        />
        {/* Bottom gradient fade into page bg */}
        <div className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
             style={{ background: "linear-gradient(transparent, var(--color-background))" }} />

        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4"
             style={{ padding: "var(--space-3xl) var(--space-md)" }}>
          {/* Rajdhani display font for hero heading */}
          <h1 className="font-display font-bold text-[var(--color-text)] tracking-tight"
              style={{ fontSize: "clamp(36px,5vw,56px)", lineHeight: 1.1 }}>
            Gallery built for gamers
          </h1>
          <p className="mt-3 font-body text-[var(--color-text-muted)] max-w-md"
             style={{ fontSize: 16 }}>
            Your game. Your moments. One place.
          </p>
        </div>
      </section>

      {/* ── Filter / Tag Bar ── */}
      <FilterBar filters={GAME_FILTERS} />

      {/* ── Masonry Grid ── */}
      <section className="px-4 pb-16" style={{ maxWidth: 1440, margin: "0 auto" }}>
        <MasonryGrid listings={listings} />
      </section>
    </>
  );
}
