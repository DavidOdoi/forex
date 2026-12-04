// Kept separate from the research catalogue so client controls only import URL
// formatting. Match URLSearchParams encoding used by canonicals and the sitemap.
export function reviewHref(slug: string, country?: string) {
  const path = `/reviews/${slug}`;
  return country && country !== "Global" ? `${path}?${new URLSearchParams({ country })}` : path;
}
