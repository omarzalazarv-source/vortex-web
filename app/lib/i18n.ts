export const locales = ['es', 'en', 'pt', 'fr', 'lt'] as const;
export type Locale = typeof locales[number];
export type ForeignLocale = Exclude<Locale, 'es'>;
export const paths = ['', '/vortex-document-management', '/vortex-pos', '/vortex-projects', '/vortex-payroll', '/soluciones-vortex', '/vortex-ai-operations', '/reservar', '/sobre-vortex', '/servicios', '/business-central', '/migracion-nav-business-central', '/crm', '/noticias', '/microsoft-365', '/power-platform', '/power-bi-fabric', '/copilot-inteligencia-artificial', '/azure-seguridad'] as const;
export const origin = 'https://www.vortexdynamics.es';
export function isLocale(value: string): value is Locale { return locales.some(l => l === value); }
export const ogLocales: Record<Locale, string> = { es: 'es_ES', en: 'en_GB', pt: 'pt_PT', fr: 'fr_FR', lt: 'lt_LT' };
const localePrefix = new RegExp('^/(' + locales.join('|') + ')(?=/|$)');
export function stripLocale(path: string) { return path.replace(localePrefix, '') || '/'; }
export function localPath(locale: Locale, path: string) {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const clean = stripLocale(path);
  return locale === 'es' ? clean : `/${locale}${clean === '/' ? '' : clean}`;
}
export function languageAlternates(path: string) {
  return Object.fromEntries([...locales.map(l => [l, origin + localPath(l, path)]), ['x-default', origin + localPath('es', path)]]);
}
export const navigation = {
  lt: {
    about: 'Apie mus', products: '„Vortex“ sprendimai', services: 'Paslaugos', news: 'Naujienos',
    booking: 'Registruotis konsultacijai', contact: 'Kontaktai', skip: 'Pereiti prie turinio',
    menu: 'Meniu', nav: 'Pagrindinis meniu', explore: 'Pažinkite „Vortex“', talk: 'Susisiekime',
    footer: 'Sujungiame technologijas, procesus ir žmones, kad jūsų verslas augtų.',
    migration: 'Perėjimas iš NAV į „Business Central“', home: '„Vortex Dynamics“ pradžios puslapis',
  },
  es: { about: 'Sobre Vortex', products: 'Soluciones Vortex', services: 'Servicios', news: 'Noticias', booking: 'Reservar diagnóstico', contact: 'Contacto', skip: 'Saltar al contenido', menu: 'Menú', nav: 'Navegación principal', explore: 'Explora Vortex', talk: 'Empecemos a conectar', footer: 'Conectamos tecnología, procesos y personas para que tu negocio avance.', migration: 'Migrar de NAV a Business Central', home: 'Vortex Dynamics, inicio' },
  en: { about: 'About Vortex', products: 'Vortex solutions', services: 'Services', news: 'News', booking: 'Book a consultation', contact: 'Contact', skip: 'Skip to content', menu: 'Menu', nav: 'Main navigation', explore: 'Explore Vortex', talk: 'Let’s connect', footer: 'We connect technology, processes and people to move your business forward.', migration: 'Migrate from NAV to Business Central', home: 'Vortex Dynamics, home' },
  pt: { about: 'Sobre a Vortex', products: 'Soluções Vortex', services: 'Serviços', news: 'Notícias', booking: 'Marcar diagnóstico', contact: 'Contacto', skip: 'Saltar para o conteúdo', menu: 'Menu', nav: 'Navegação principal', explore: 'Explore a Vortex', talk: 'Vamos conversar', footer: 'Ligamos tecnologia, processos e pessoas para fazer avançar o seu negócio.', migration: 'Migrar de NAV para Business Central', home: 'Vortex Dynamics, início' },
  fr: { about: 'À propos', products: 'Solutions Vortex', services: 'Services', news: 'Actualités', booking: 'Réserver un diagnostic', contact: 'Contact', skip: 'Aller au contenu', menu: 'Menu', nav: 'Navigation principale', explore: 'Découvrez Vortex', talk: 'Parlons de votre projet', footer: 'Nous relions technologie, processus et équipes pour faire avancer votre entreprise.', migration: 'Migrer de NAV vers Business Central', home: 'Vortex Dynamics, accueil' },
};
