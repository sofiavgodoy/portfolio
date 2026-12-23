// The site can live under a sub-path (GitHub Pages serves it at /portfolio/).
// Wrap every root-relative link or image path with u() where it is rendered.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

// Page links get a trailing slash (/work → /work/): that is the address GitHub Pages
// serves and the canonical one, so visitors and Google skip a redirect.
const slash = (path: string) => path.replace(/^([^?#]*[^/?#])(?=[?#]|$)/, (p) => (/\.[a-z0-9]+$/i.test(p) ? p : `${p}/`));

export const u = (path: string) => (path.startsWith('/') && !path.startsWith('//') ? base + slash(path) : path);

// The current path without the base, for "is this nav item active?" checks.
export const stripBase = (path: string) => (base && path.startsWith(base) ? path.slice(base.length) || '/' : path);
