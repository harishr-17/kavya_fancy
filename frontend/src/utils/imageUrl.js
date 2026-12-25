const BACKEND_URL = (import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000').replace(/\/$/, '');

/**
 * Resolves image URLs from three sources:
 * 1. Full URLs (http/https/data:) -> returned as-is
 * 2. Backend uploaded files (/uploads/...) -> prefixed with backend origin
 * 3. Frontend public images (/images/...) -> returned as-is
 */
export function resolveImageUrl(src) {
  if (!src) return '/images/bangles-1.jpg';
  if (/^(https?:|data:|blob:)/i.test(src)) return src;
  if (src.startsWith('/uploads/')) return `${BACKEND_URL}${src}`;
  return src;
}
