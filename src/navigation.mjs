// Support bookmarks from the previous two-page site and GitHub Pages' 404 shim.
export function getPortfolioRedirect(url) {
  if (/^\/projects\/?$/.test(url.pathname)) return `/${url.search}#work`;
  if (url.pathname !== '/') return null;
  const legacy = url.search.match(/^\?\/projects\/?(?:&(.*))?$/);
  if (!legacy) return null;
  const query = legacy[1]?.replace(/~and~/g, '&');
  return `/${query ? `?${query}` : ''}#work`;
}
