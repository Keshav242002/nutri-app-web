export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://35.202.251.222/api/v1';

export function resolveMediaUrl(url) {
  if (!url) return null;
  return url.replace('http://127.0.0.1:', 'http://localhost:');
}
