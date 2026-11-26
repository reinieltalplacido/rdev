const PRODUCTION_URL = 'https://rdev-resources.vercel.app';

/** Resolve canonical deployment URL with https://rdev-resources.vercel.app default. */
export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    (process.env.VERCEL_ENV === 'preview' ? process.env.VERCEL_URL : undefined);

  if (!raw) return PRODUCTION_URL;

  const normalized = raw.replace(/\/+$/, '');
  return normalized.startsWith('http://') || normalized.startsWith('https://')
    ? normalized
    : `https://${normalized}`;
}
