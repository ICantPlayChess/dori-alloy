export const BASE_URL = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');

export function withBase(path = '/') {
  if (!path) return BASE_URL;
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const clean = path.startsWith('/') ? path.slice(1) : path;
  return `${BASE_URL}${clean}`;
}

export function rewriteHtmlMediaPaths(html) {
  if (!html || BASE_URL === '/') return html;
  return html.replace(/src="\/media\//g, `src="${BASE_URL}media/`);
}
