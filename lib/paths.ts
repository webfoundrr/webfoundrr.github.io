/**
 * The site is served from a subpath on GitHub Pages. Next adds `basePath` to
 * routes and its own assets automatically, but not to plain `<img src>` or to
 * `next/image` when images are unoptimized, so local public files go through
 * this helper.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetPath(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}
