import Image from "next/image";
import { NewsItem } from "@/lib/types";

interface ExploreNewsProps {
  news: NewsItem[];
}

export default function ExploreNews({ news }: ExploreNewsProps) {
  return (
    <section className="self-stretch px-44 py-8 bg-slate-950 flex flex-col gap-4 overflow-hidden relative">
      {/* Header */}
      <div className="flex justify-between items-center">
        <span className="text-gray-50 text-lg font-semibold leading-7">Explore news</span>
        <button className="px-4 py-2.5 bg-gradient-to-l from-sky-500/20 to-indigo-500/20 rounded-lg shadow-sm outline outline-1 outline-sky-500 flex items-center gap-1.5 overflow-hidden hover:from-sky-500/30 hover:to-indigo-500/30 transition-colors">
          <span className="text-gray-50 text-sm font-medium leading-4">View all</span>
        </button>
      </div>

      {/* Cards row */}
      <div className="flex gap-4 items-stretch">
        {news.map((item, i) => {
          const isHovered = i === 2; // last card shows expanded state
          return (
            <div
              key={item.id}
              className={`flex-1 h-56 p-3 rounded-lg outline outline-1 outline-gray-700 flex flex-col justify-between items-stretch cursor-pointer transition-colors ${
                isHovered
                  ? "bg-gray-900/80 border-b-[3px] border-gray-700/10"
                  : "bg-gradient-to-b from-gray-900/0 via-gray-900/70 to-gray-900/95"
              }`}
            >
              {/* Top: game + date */}
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">
                  <div className="w-5 h-5 rounded overflow-hidden relative flex-shrink-0">
                    <Image
                      src={item.gameIcon}
                      alt={item.game}
                      width={20}
                      height={20}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-white text-xs font-semibold leading-5 line-clamp-1">
                    {item.game}
                  </span>
                </div>
                <span className="text-gray-50 text-xs font-normal leading-5 line-clamp-1 flex-shrink-0">
                  {item.publishedAt}
                </span>
              </div>

              {/* Bottom: title (+ excerpt if expanded) */}
              <div className={isHovered ? "flex flex-col gap-1" : ""}>
                <p className="text-gray-50 text-xl font-bold leading-7 line-clamp-3">
                  {item.title}
                </p>
                {isHovered && item.excerpt && (
                  <p className="text-gray-200 text-base font-normal leading-6 line-clamp-3">
                    {item.excerpt}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
