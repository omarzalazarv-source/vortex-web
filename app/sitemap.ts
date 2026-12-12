import type { MetadataRoute } from 'next';
import { paths, locales, origin, localPath, languageAlternates } from './lib/i18n';
export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap(path => locales.map(locale => ({ url: origin + localPath(locale, path || '/'), alternates: { languages: languageAlternates(path || '/') } })));
}
