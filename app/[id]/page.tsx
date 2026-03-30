import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getListing, getNewestListingsForSidebar } from "@/lib/api";
import { MOCK_NEWS, formatPrice, conditionLabel } from "@/lib/mock-data";
import ListingDetail from "@/components/ListingDetail";
import NewestListingCard from "@/components/NewestListingCard";
import ExploreNews from "@/components/ExploreNews";

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const listing = await getListing(params.id);
  if (!listing) return { title: "Listing not found — Imgit" };

  const imageUrl =
    listing.photos[0]?.url ||
    `https://picsum.photos/seed/${listing.id}/1200/630`;

  return {
    title: `${listing.title} — ${formatPrice(listing.price, listing.currency)} | Imgit`,
    description: `${conditionLabel(listing.condition)} · Sold by ${listing.seller.name}`,
    openGraph: {
      title: `${listing.title} — ${formatPrice(listing.price, listing.currency)}`,
      description: `${conditionLabel(listing.condition)} · Sold by ${listing.seller.name}`,
      images: [{ url: imageUrl, width: 1200, height: 630 }],
      url: `https://imgit.com/${params.id}`,
      siteName: "Imgit",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${listing.title} — ${formatPrice(listing.price, listing.currency)}`,
      description: `${conditionLabel(listing.condition)} · Sold by ${listing.seller.name}`,
      images: [imageUrl],
    },
  };
}

export default async function ListingPage({ params }: Props) {
  const [listing, newestListings] = await Promise.all([
    getListing(params.id),
    getNewestListingsForSidebar(params.id),
  ]);

  if (!listing) notFound();

  return (
    <>
      {/* Gradient overlay behind nav */}
      <div className="w-full h-72 absolute top-14 left-0 opacity-60 bg-gradient-to-b from-gray-700/70 to-gray-900 pointer-events-none z-0" />

      {/* Main two-column layout */}
      <div className="relative z-10 px-44 pt-8 pb-12 flex items-start gap-8">
        {/* Left: image feed */}
        <ListingDetail listing={listing} />

        {/* Right: newest listings sidebar */}
        <div className="flex flex-col gap-4 flex-shrink-0">
          <h2 className="text-gray-50 text-lg font-semibold leading-7">Newest listings</h2>
          {newestListings.map((l) => (
            <NewestListingCard key={l.id} listing={l} />
          ))}
        </div>
      </div>

      {/* Bottom: Explore news */}
      <ExploreNews news={MOCK_NEWS} />
    </>
  );
}
