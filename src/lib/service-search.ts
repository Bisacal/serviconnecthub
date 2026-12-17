/** Category-aware matching for the public service search. */

export function normalizeServiceName(value: string) {
  return value.toLowerCase().replace(/&/g, "and").replace(/\s+/g, " ").trim();
}

type Searchable = {
  name: string;
  profession: string;
  headline: string | null;
  categoryName: string | null;
  location: string;
};

/**
 * When the search text is exactly one of the category names, only providers
 * in that category match. Any other text is a keyword search.
 */
export function filterProvidersByService<T extends Searchable>(providers: T[], service: string, categoryNames: string[]): T[] {
  const query = normalizeServiceName(service);
  if (!query) return providers;
  if (categoryNames.some((name) => normalizeServiceName(name) === query)) {
    return providers.filter((provider) => normalizeServiceName(provider.categoryName ?? "") === query);
  }
  const words = query.split(" ").filter((word) => !["and", "services", "service"].includes(word));
  if (words.length === 0) return providers;
  return providers.filter((provider) => {
    const haystack = `${provider.name} ${provider.profession} ${provider.headline ?? ""} ${provider.categoryName ?? ""} ${provider.location}`.toLowerCase();
    return words.some((word) => haystack.includes(word) || haystack.includes(word.length > 5 ? word.slice(0, 5) : word));
  });
}
