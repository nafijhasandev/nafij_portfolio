// Public files need the same repository prefix as Next.js routes on GitHub Pages.
export function sitePath(path: string) {
  return (process.env.NEXT_PUBLIC_BASE_PATH || "") + path;
}
