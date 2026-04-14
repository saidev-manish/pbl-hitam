const GOOGLE_CSE_CX = "6661fd8e234be4493";

const imageCache = new Map<string, string | null>();

const normalizeQuery = (value: string) => value.trim().toLowerCase();

const fallbackProductImage = (productName: string) => {
  const label = productName.trim() || "Product";
  return `https://placehold.co/96x96/png?text=${encodeURIComponent(label)}`;
};

export async function fetchProductImage(productName: string): Promise<string | null> {
  const query = normalizeQuery(productName);
  if (!query) return null;

  if (imageCache.has(query)) {
    return imageCache.get(query) ?? null;
  }

  const apiKey = import.meta.env.VITE_GOOGLE_CSE_API_KEY || import.meta.env.VITE_CHAT_API_KEY;
  if (!apiKey) {
    const fallbackImage = fallbackProductImage(productName);
    imageCache.set(query, fallbackImage);
    return fallbackImage;
  }

  try {
    const endpoint = new URL("https://www.googleapis.com/customsearch/v1");
    endpoint.searchParams.set("key", apiKey);
    endpoint.searchParams.set("cx", GOOGLE_CSE_CX);
    endpoint.searchParams.set("q", `${productName} product`);
    endpoint.searchParams.set("searchType", "image");
    endpoint.searchParams.set("num", "1");
    endpoint.searchParams.set("safe", "active");

    const response = await fetch(endpoint.toString());
    if (!response.ok) {
      const fallbackImage = fallbackProductImage(productName);
      imageCache.set(query, fallbackImage);
      return fallbackImage;
    }

    const payload = (await response.json()) as {
      items?: Array<{ link?: string }>;
    };

    const imageUrl = payload.items?.[0]?.link ?? fallbackProductImage(productName);
    imageCache.set(query, imageUrl);
    return imageUrl;
  } catch {
    const fallbackImage = fallbackProductImage(productName);
    imageCache.set(query, fallbackImage);
    return fallbackImage;
  }
}
