import { Listing, NewsItem } from "./types";

// Each listing has photos with explicit w×h so next/image preserves aspect ratio
// and the JS masonry grid can calculate correct spans
export const MOCK_LISTINGS: Listing[] = [
  {
    id: "listing-1",
    title: "Ultimate Qiuyuan Build Guide for WuWa",
    price: 150000, currency: "IDR", condition: "new",
    seller: { id: "s1", name: "GamerPro99", rating: 4.9, reviewCount: 50, online: true },
    photos: [
      { key: "1", url: "https://picsum.photos/seed/game1/400/600", width: 400, height: 600 },
      { key: "1b", url: "https://picsum.photos/seed/game1b/800/450", width: 800, height: 450 },
    ],
    game: "Wuthering Waves", gamemarket_url: "https://gamemarket.gg",
    type: "Account", collector: "Mega Collector", server: "Asia", stock: 1, minOrder: 1,
  },
  {
    id: "listing-2",
    title: "Hero 131 Skin 374 | Legend Johnson | Vessel Benedetta | Prime Granger | Luckybox Uranus, Chou, Kimmy check ss ML1189B",
    price: 250000, currency: "IDR", condition: "like_new",
    seller: { id: "s2", name: "MLBBKing", rating: 4.8, reviewCount: 120, online: true },
    photos: [
      { key: "2", url: "https://picsum.photos/seed/game2/700/450", width: 700, height: 450 },
      { key: "2b", url: "https://picsum.photos/seed/game2b/700/400", width: 700, height: 400 },
    ],
    game: "Mobile Legends", gamemarket_url: "https://gamemarket.gg",
    type: "Account", collector: "Renowned Collector", server: "Standard", stock: 10, minOrder: 1,
  },
  {
    id: "listing-3",
    title: "ASIA Unverif|6 ML(LOTScales,NM Luna,SP Politis,Etc),TA Coli,Robin,Setsuka,Wukong,Etc|PoH ON|3,5K SStone+386K Stigma|Stove|ES3550",
    price: 75000, currency: "IDR", condition: "good",
    seller: { id: "s3", name: "AsiaTrader", rating: 4.7, reviewCount: 80, online: false },
    photos: [
      { key: "3", url: "https://picsum.photos/seed/game3/500/700", width: 500, height: 700 },
    ],
    game: "Mobile Legends", gamemarket_url: "https://gamemarket.gg",
    type: "Others", collector: "Mega Collector", server: "Asia", stock: 5, minOrder: 1,
  },
  {
    id: "listing-4",
    title: "Hero 132|Skin 472|Legend [Franco,Saber],Ducati Irithel,11.11 Wanwan,Nexus Nolan,Naruto,3 KOF,Etc|Take Email|Check SS(MLBB2077)",
    price: 180000, currency: "IDR", condition: "like_new",
    seller: { id: "s4", name: "MLTrader2024", rating: 4.6, reviewCount: 34, online: true },
    photos: [
      { key: "4", url: "https://picsum.photos/seed/game4/800/500", width: 800, height: 500 },
    ],
    game: "Mobile Legends", gamemarket_url: "https://gamemarket.gg",
    type: "Account", collector: "Renowned Collector", server: "Standard", stock: 3, minOrder: 1,
  },
  {
    id: "listing-5",
    title: "Best Pogranichnik Build in Arknights Endfield With Team Strategy",
    price: 320000, currency: "IDR", condition: "new",
    seller: { id: "s5", name: "ArkPlayer", rating: 5.0, reviewCount: 22, online: true },
    photos: [
      { key: "5", url: "https://picsum.photos/seed/game5/400/550", width: 400, height: 550 },
      { key: "5b", url: "https://picsum.photos/seed/game5b/800/500", width: 800, height: 500 },
    ],
    game: "Arknights Endfield", gamemarket_url: "https://gamemarket.gg",
    type: "Account", collector: "Mega Collector", server: "Global", stock: 1, minOrder: 1,
  },
  {
    id: "listing-6",
    title: "Asia[TL 32|5 Limited|Sparkle,Kafka,Archer,Dante,Topaz & Numby|Female MC|Xianzhou Luofu|Check SS|Take Mail(HSR6071)",
    price: 450000, currency: "IDR", condition: "good",
    seller: { id: "s6", name: "HSRCollector", rating: 4.9, reviewCount: 88, online: false },
    photos: [
      { key: "6", url: "https://picsum.photos/seed/game6/600/800", width: 600, height: 800 },
      { key: "6b", url: "https://picsum.photos/seed/game6b/800/600", width: 800, height: 600 },
    ],
    game: "Honkai Star Rail", gamemarket_url: "https://gamemarket.gg",
    type: "Account", collector: "Renowned Collector", server: "Asia", stock: 2, minOrder: 1,
  },
  {
    id: "listing-7",
    title: "GLOBAL|3.5M CC|2 LR,7 UR+Collab Conosuba |Piety,Elizabeth,Tristan,MerEsca,DKM2/6,ODK,Sabunak|Code Only(SDS3951)",
    price: 890000, currency: "IDR", condition: "like_new",
    seller: { id: "s7", name: "GlobalSeller", rating: 4.8, reviewCount: 60, online: true },
    photos: [
      { key: "7", url: "https://picsum.photos/seed/game7/700/430", width: 700, height: 430 },
    ],
    game: "Blue Archive", gamemarket_url: "https://gamemarket.gg",
    type: "Account", collector: "Mega Collector", server: "Global", stock: 1, minOrder: 1,
  },
  {
    id: "listing-8",
    title: "[The Seven Deadly Sins] Chapter 2 Quest — Ore Tree Ordra Rare Items + Event Clear",
    price: 125000, currency: "IDR", condition: "fair",
    seller: { id: "s9", name: "7DSPlayer", rating: 4.5, reviewCount: 9, online: true },
    photos: [
      { key: "9", url: "https://picsum.photos/seed/game9/450/600", width: 450, height: 600 },
    ],
    game: "The Seven Deadly Sins", gamemarket_url: "https://gamemarket.gg",
    type: "Others", collector: "Renowned Collector", server: "Asia", stock: 4, minOrder: 1,
  },
  {
    id: "listing-9",
    title: "Hero 132|Skin 472|Legend |Franco,Saber|Ducati Irithel|11.11 Wanwan|Check SS(MLBB2077)",
    price: 200000, currency: "IDR", condition: "like_new",
    seller: { id: "s10", name: "MLSkinPro", rating: 4.9, reviewCount: 47, online: true },
    photos: [
      { key: "10", url: "https://picsum.photos/seed/game10/800/480", width: 800, height: 480 },
    ],
    game: "Mobile Legends", gamemarket_url: "https://gamemarket.gg",
    type: "Account", collector: "Mega Collector", server: "Standard", stock: 1, minOrder: 1,
  },
  {
    id: "listing-10",
    title: "Asia[TL 32|5 Limited|Sparkle,Kafka,Archer,Dante,Topaz & Numby|Check SS|Take Mail(HSR6071)",
    price: 380000, currency: "IDR", condition: "good",
    seller: { id: "s11", name: "StarRailFan", rating: 4.8, reviewCount: 33, online: false },
    photos: [
      { key: "11", url: "https://picsum.photos/seed/game11/500/650", width: 500, height: 650 },
    ],
    game: "Honkai Star Rail", gamemarket_url: "https://gamemarket.gg",
    type: "Account", collector: "Renowned Collector", server: "Asia", stock: 2, minOrder: 1,
  },
  {
    id: "listing-11",
    title: "GLOBAL|3.5M CC|2 LR,7 UR+Collab Conosuba |Piety,Elizabeth|Code Only(SDS3952)",
    price: 920000, currency: "IDR", condition: "new",
    seller: { id: "s8", name: "BATrader", rating: 4.7, reviewCount: 15, online: false },
    photos: [
      { key: "8", url: "https://picsum.photos/seed/game8/700/420", width: 700, height: 420 },
    ],
    game: "Blue Archive", gamemarket_url: "https://gamemarket.gg",
    type: "Others", collector: "Renowned Collector", server: "Global", stock: 10, minOrder: 1,
  },
  {
    id: "listing-12",
    title: "Hero 92|Skin 183|High Glory 60|Aspirant Ruby,Sanrio Floryn,CC Natalia,LBox Zhask|CheckSS(MLBB2036)",
    price: 95000, currency: "IDR", condition: "new",
    seller: { id: "s12", name: "AsiaMLSeller", rating: 4.6, reviewCount: 28, online: true },
    photos: [
      { key: "12", url: "https://picsum.photos/seed/game12/400/580", width: 400, height: 580 },
    ],
    game: "Mobile Legends", gamemarket_url: "https://gamemarket.gg",
    type: "Account", collector: "Mega Collector", server: "Asia", stock: 10, minOrder: 1,
  },
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: "news-1",
    game: "Genshin Impact",
    gameIcon: "https://picsum.photos/seed/gi/20/20",
    title: "Survival Game Breaks Records",
    excerpt: "Quis neque, eu et ipsum amet, vel et. Varius integer enim pellentesque ornare pharetra faucibs arcu. Mauris blandit egestas nibh.",
    publishedAt: "25 minutes ago",
  },
  {
    id: "news-2",
    game: "Genshin Impact",
    gameIcon: "https://picsum.photos/seed/gi2/20/20",
    title: "Are Open World Games Still Exciting? A Deep Dive into the 2025 Trends",
    excerpt: "Quis neque, eu et ipsum amet, vel et. Varius integer enim pellentesque ornare pharetra faucibs arcu. Mauris blandit egestas nibh.",
    publishedAt: "Oct 15, 2025",
  },
  {
    id: "news-3",
    game: "Honkai Star Rail",
    gameIcon: "https://picsum.photos/seed/hsr/20/20",
    title: "New 5-Star Characters Drop This Week — Everything You Need to Know",
    excerpt: "Quis neque, eu et ipsum amet, vel et. Varius integer enim pellentesque ornare pharetra faucibs arcu. Mauris blandit egestas nibh.",
    publishedAt: "Oct 15, 2025",
  },
];

export const GAME_FILTERS = [
  "All",
  "Mobile Legends",
  "Honkai Star Rail",
  "Blue Archive",
  "Wuthering Waves",
  "Arknights Endfield",
  "The Seven Deadly Sins",
];

export function getListingById(id: string): Listing | undefined {
  return MOCK_LISTINGS.find((l) => l.id === id);
}

export function getNewestListings(excludeId?: string, count = 3): Listing[] {
  return MOCK_LISTINGS.filter((l) => l.id !== excludeId).slice(0, count);
}

export function formatPrice(price: number, currency: string): string {
  if (currency === "IDR") return `Rp ${price.toLocaleString("id-ID")}`;
  return `${currency} ${price.toLocaleString()}`;
}

export function conditionLabel(condition: Listing["condition"]): string {
  return { new: "New", like_new: "Like New", good: "Good", fair: "Fair" }[condition];
}

export function conditionColor(condition: Listing["condition"]): string {
  return {
    new:      "bg-ds-success/20 text-ds-success border-ds-success/30",
    like_new: "bg-ds-primary/20 text-ds-primary border-ds-primary/30",
    good:     "bg-blue-500/20 text-blue-400 border-blue-500/30",
    fair:     "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  }[condition];
}
