export function getCanonicalPageUrl(pathname, site) {
  return new URL(pathname.replace(/\/$/, '') || '/', site);
}
