import { useQuery } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";
import { categories as fallbackCategories } from "@/lib/marketplace-data";
import { resolveState } from "@/lib/nigeria-locations";

/**
 * Live, public-safe provider listings. Reads the `public_providers` view
 * (published providers only, internal account IDs excluded) and merges in
 * subscription visibility via the `provider_visibility` function.
 */
export type PublicProvider = {
  id: string;
  name: string;
  profession: string;
  headline: string | null;
  location: string;
  /** Stored state value ("Lagos", "FCT"…), or "" when unknown. */
  state: string;
  city: string;
  rating: number;
  reviews: number;
  /** Starting price in naira, or null when the provider has not set one. */
  price: number | null;
  verified: boolean;
  featured: boolean;
  planRank: number;
  experienceYears: number;
  availabilityStatus: "available" | "busy" | "unavailable";
  categorySlug: string | null;
  categoryName: string | null;
};

export const availabilityLabels: Record<PublicProvider["availabilityStatus"], string> = {
  available: "Available",
  busy: "Busy",
  unavailable: "Unavailable",
};

export const availabilityFilterOptions = ["Any availability", "Available", "Busy", "Unavailable"];

export function usePublicProviders() {
  return useQuery({
    queryKey: ["public-providers"],
    staleTime: 60_000,
    queryFn: async (): Promise<PublicProvider[]> => {
      const [{ data, error }, { data: visibility }] = await Promise.all([
        supabase.from("public_providers").select("*, category:service_categories(name, slug)"),
        supabase.rpc("provider_visibility"),
      ]);
      if (error) throw error;
      const rank = new Map((visibility ?? []).map((entry) => [entry.provider_id, entry]));
      return (data ?? []).map((p) => {
        const id = p.id ?? "";
        return {
          id,
          name: p.public_name || p.business_name || "Service provider",
          profession: p.profession ?? "Professional",
          headline: p.headline,
          location: [p.area, p.city, p.state].filter((part, index, all) => part && all.indexOf(part) === index).join(", ") || "Nigeria",
          state: resolveState(p.state) || (p.state ?? ""),
          city: p.city ?? "",
          rating: Number(p.rating_average ?? 0),
          reviews: p.review_count ?? 0,
          price: p.starting_price == null ? null : Number(p.starting_price),
          verified: p.is_verified ?? false,
          featured: rank.get(id)?.is_featured ?? false,
          planRank: rank.get(id)?.visibility_rank ?? 0,
          experienceYears: p.years_experience ?? 0,
          availabilityStatus: p.availability_status ?? "unavailable",
          categorySlug: p.category?.slug ?? null,
          categoryName: p.category?.name ?? null,
        };
      });
    },
  });
}

export type ServiceCategoryOption = { name: string; slug: string; description: string | null };

/** The active service categories as stored in the database, in their saved order. */
export function useServiceCategories() {
  const query = useQuery({
    queryKey: ["catalog", "public-categories"],
    staleTime: 5 * 60_000,
    queryFn: async (): Promise<ServiceCategoryOption[]> => {
      const { data, error } = await supabase.from("service_categories").select("name, slug, description").eq("is_active", true).order("sort_order");
      if (error) throw error;
      return data;
    },
  });
  // Until the live list arrives (or if it cannot be read), show the same categories from the built-in catalogue.
  const categories: ServiceCategoryOption[] = query.data ?? fallbackCategories.map(({ name, slug, description }) => ({ name, slug, description }));
  return { categories, isLive: query.data !== undefined };
}

/** "Recommended" order: featured (Premium) first, then plan visibility, then rating. */
export function rankPublicProviders<T extends PublicProvider>(list: T[]): T[] {
  return [...list].sort(
    (a, b) => Number(b.featured) - Number(a.featured) || b.planRank - a.planRank || b.rating - a.rating,
  );
}

export function formatProviderPrice(price: number | null) {
  return price == null ? "On request" : `₦${price.toLocaleString("en-NG")}`;
}

export function providerInitials(name: string) {
  const parts = name.split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "S") + (parts[1]?.[0] ?? "")).toUpperCase();
}
