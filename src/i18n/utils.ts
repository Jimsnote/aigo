import { ui, defaultLang } from './ui';
import type { Lang } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang === 'en') return 'en';
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof typeof ui['zh'], params?: Record<string, string>) {
    let text = ui[lang]?.[key] ?? ui[defaultLang][key] ?? key;
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        text = text.replace(`{${k}}`, v);
      });
    }
    return text;
  };
}

export function getLocalizedPath(lang: Lang, path: string) {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') return normalized === '/' ? '/en/' : `/en${normalized}`;
  return normalized;
}

export function getPathWithoutLocale(url: URL) {
  const path = url.pathname || '/';
  return path === '/en' || path === '/en/' ? '/' : path.replace(/^\/en(?=\/)/, '') || '/';
}
