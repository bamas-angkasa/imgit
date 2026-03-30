export default function SkeletonCard({ height = 220 }: { height?: number }) {
  return (
    <div className="masonry-item">
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div
          className="w-full animate-pulse bg-border"
          style={{ height: `${height}px` }}
        />
        <div className="px-2.5 py-2">
          <div className="h-3 bg-border rounded animate-pulse w-3/4" />
        </div>
      </div>
    </div>
  );
}
