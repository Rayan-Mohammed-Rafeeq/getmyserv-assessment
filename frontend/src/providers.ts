export interface Provider {
  id: number;
  name: string;
  category: string;
  city: string;
  description: string;
}

const apiBase = (
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3001"
).replace(/\/+$/, "");

export async function fetchProviders(signal: AbortSignal): Promise<Provider[]> {
  const response = await fetch(`${apiBase}/api/providers`, { signal });

  if (!response.ok) {
    throw new Error(`Provider request failed with status ${response.status}.`);
  }

  const { data }: { data: Provider[] } = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("The provider response has no data array.");
  }

  return data;
}
