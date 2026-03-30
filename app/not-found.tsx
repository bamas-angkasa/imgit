import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-6xl font-bold text-accent mb-4">404</p>
      <h1 className="text-2xl font-semibold text-white mb-2">Listing not found</h1>
      <p className="text-text-muted mb-8">This listing may have been removed or doesn&apos;t exist.</p>
      <Link
        href="/"
        className="px-6 py-2.5 rounded-lg bg-accent hover:bg-accent-hover text-white font-medium transition-colors"
      >
        Back to Gallery
      </Link>
    </div>
  );
}
