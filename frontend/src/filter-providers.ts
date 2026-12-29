import type { Provider } from "./providers";

export function filterProviders(
  providers: Provider[],
  search: string,
  category: string,
) {
  const query = search.trim().toLowerCase();

  return providers.filter((provider) => {
    const matchesCategory = !category || provider.category === category;
    const matchesSearch = [
      provider.name,
      provider.category,
      provider.city,
    ].some((value) => value.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });
}
