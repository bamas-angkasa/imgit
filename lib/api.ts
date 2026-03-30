import { Listing } from "./types";
import { MOCK_LISTINGS, getListingById } from "./mock-data";

const API_BASE = "https://gamemarket.gg/api/showcase";

async function fetchWithFallback<T>(url: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(url, { next: { revalidate: 300 } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch {
    return fallback;
  }
}

export async function getListings(): Promise<Listing[]> {
  return fetchWithFallback<Listing[]>(`${API_BASE}/listings`, MOCK_LISTINGS);
}

export async function getListing(id: string): Promise<Listing | undefined> {
  const data = await fetchWithFallback<Listing | null>(
    `${API_BASE}/listings/${id}`,
    null
  );
  if (data) return data;
  return getListingById(id);
}

export async function getNewestListingsForSidebar(excludeId?: string): Promise<Listing[]> {
  const all = await fetchWithFallback<Listing[]>(`${API_BASE}/listings`, MOCK_LISTINGS);
  return all.filter((l) => l.id !== excludeId).slice(0, 3);
}
