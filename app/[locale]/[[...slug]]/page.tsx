import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { SiteHeader, SiteFooter } from '../../components/SiteChrome';
import ContactForm from '../../components/ContactForm';
import StructuredData from '../../components/StructuredData';
import { internationalContent } from '../../lib/international-content';
import { isLocale, languageAlternates, localPath, origin, type ForeignLocale } from '../../lib/i18n';

type Props = { params: Promise<{ locale: string; slug?: string[] }> };
async function resolve(params: Props['params']) {
  const { locale, slug = [] } = await params;
  if (!isLocale(locale) || locale === 'es' || slug.length > 1) notFound();
  const key = slug[0] || '';
  const copy = internationalContent[locale];
  if (!Object.hasOwn(copy.pages, key)) notFound();
  return { locale: locale as ForeignLocale, key, copy, page: copy.pages[key] };
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, key, page } = await resolve(params);
  const url = origin + localPath(locale, key ? `/${key}` : '/');
  return { title: `${page.title} | Vortex Dynamics`, description: page.intro, alternates: { canonical: url, languages: languageAlternates(key ? `/${key}` : '/') }, openGraph: { title: page.title, description: page.intro, url, type: 'website', locale: { en: 'en_GB', pt: 'pt_PT', fr: 'fr_FR' }[locale], alternateLocale: ['es_ES', 'en_GB', 'pt_PT', 'fr_FR'].filter(l => !l.startsWith(locale)), images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Vortex Dynamics IT Consulting' }] } };
}

export default async function InternationalPage({ params }: Props) {
  const { locale, key, copy, page } = await resolve(params);
  const href = (path: string) => localPath(locale, path);
  const contact = '#contacto';
  const serviceKeys = ['business-central', 'crm', 'microsoft-365', 'power-platform', 'power-bi-fabric', 'copilot-inteligencia-artificial', 'azure-seguridad', 'migracion-nav-business-central'];
  const showServices = key === '' || key === 'servicios';
  const showProducts = key === '' || key === 'servicios' || key === 'soluciones-vortex';
  const detailProducts = key === 'soluciones-vortex';
  return <div className="min-h-screen bg-white text-slate-950" lang={locale}>
    <SiteHeader locale={locale} contactHref={contact} />
    <main id="contenido">
      <StructuredData data={{ '@context': 'https://schema.org', '@type': key === '' || key === 'soluciones-vortex' ? 'CollectionPage' : 'WebPage', name: page.title, description: page.intro, inLanguage: locale, url: origin + href(key ? `/${key}` : '/'), publisher: { '@id': `${origin}/#organization` } }} />
      <section className="bg-[#091622] px-6 py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div><p className="text-xs font-semibold uppercase tracking-[.15em] text-teal-300">{copy.eyebrow}</p><h1 className="mt-6 max-w-4xl text-4xl font-medium leading-tight tracking-tight md:text-5xl">{page.title}</h1><p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">{page.intro}</p><div className="mt-8 flex flex-wrap gap-4"><a href={key === 'reservar' ? 'https://calendar.app.google/3Eoja5Ur5Paewsb8A' : contact} className="rounded-xl bg-teal-300 px-6 py-4 font-semibold text-slate-950 hover:bg-teal-200">{key === 'reservar' ? copy.book : copy.action} ↗</a>{key !== 'servicios' ? <Link href={href('/servicios')} className="rounded-xl border border-teal-300/50 px-6 py-4 font-semibold text-teal-200 hover:bg-teal-950">{copy.explore} →</Link> : null}</div><p className="mt-6 text-sm leading-7 text-teal-100">{copy.team}</p></div>
          <aside className="rounded-3xl border border-white/15 bg-white/5 p-7 md:p-9"><h2 className="text-xl font-medium text-teal-200">{copy.features}</h2><ul className="mt-6 space-y-4">{page.points.map(point => <li key={point} className="border-l-2 border-teal-300 pl-4 text-sm leading-7 text-slate-200">{point}</li>)}</ul></aside>
        </div>
      </section>
      {key === 'reservar' ? <section className="mx-auto max-w-4xl px-6 py-12"><p className="text-lg leading-8 text-slate-600">{copy.bookingNote}</p></section> : null}
      {key === 'noticias' ? <section className="mx-auto max-w-4xl px-6 py-16"><p className="text-sm leading-7 text-slate-600">{copy.newsNote}</p><a href="https://eldiariodeandalucia.com/vortex-dynamics-it-consulting/" className="mt-6 inline-block rounded-xl bg-teal-700 px-6 py-4 font-semibold text-white">{copy.newsLink} ↗</a></section> : null}
      {showServices ? <section className="bg-slate-50 px-6 py-20"><div className="mx-auto max-w-7xl"><h2 className="text-3xl font-medium tracking-tight">{copy.related}</h2><div className="mt-9 grid gap-6 md:grid-cols-2">{serviceKeys.map(slug => <Link key={slug} href={href(`/${slug}`)} className="rounded-2xl border border-slate-200 bg-white p-7 hover:border-teal-500"><h3 className="text-xl font-semibold text-teal-800">{copy.pages[slug].title} ↗</h3><p className="mt-4 leading-8 text-slate-600">{copy.pages[slug].intro}</p></Link>)}</div></div></section> : null}
      {showProducts ? <section className="bg-teal-50 px-6 py-20"><div className="mx-auto max-w-7xl"><h2 className="text-3xl font-medium tracking-tight">{copy.productsTitle}</h2><nav aria-label={copy.productsTitle} className="mt-9 grid gap-5 md:grid-cols-2">{copy.products.map(product => <Link key={product.id} href={detailProducts ? `#${product.id}` : href(`/soluciones-vortex#${product.id}`)} className="rounded-3xl border border-teal-100 bg-white p-7 hover:border-teal-500"><span className="text-xs font-semibold text-teal-700">{product.id === 'payroll' ? copy.payrollStatus : copy.productStatus}</span><h3 className="mt-4 text-2xl font-medium">{product.name} ↗</h3><p className="mt-4 leading-8 text-slate-600">{product.intro}</p></Link>)}</nav></div></section> : null}
      {detailProducts ? copy.products.map((product, index) => <section id={product.id} key={product.id} aria-labelledby={`${product.id}-title`} className={`scroll-mt-8 px-6 py-20 ${index % 2 ? 'bg-slate-50' : 'bg-white'}`}><div className="mx-auto max-w-7xl"><span className="text-sm font-semibold text-teal-700">{product.id === 'payroll' ? copy.payrollStatus : copy.productStatus}</span><h2 id={`${product.id}-title`} className="mt-4 text-3xl font-medium tracking-tight md:text-4xl">{product.name}</h2><p className="mt-6 max-w-4xl text-lg leading-8 text-slate-600">{product.intro}</p><ul className="mt-9 grid gap-5 md:grid-cols-2">{product.points.map(point => <li key={point} className="rounded-2xl border border-slate-200 bg-white p-6 leading-8 text-slate-600">{point}</li>)}</ul><p className="mt-7 border-l-2 border-teal-400 pl-5 text-sm leading-7 text-slate-600">{product.note}</p><a href={contact} className="mt-7 inline-block rounded-xl bg-teal-700 px-6 py-4 font-semibold text-white">{copy.action} ↗</a></div></section>) : null}
      <section id="contacto" className="scroll-mt-8 bg-teal-50 px-6 py-20"><span id="informacion" /><span id="diagnostico" /><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2"><div><h2 className="text-3xl font-medium tracking-tight">{copy.contactTitle}</h2><p className="mt-6 text-lg leading-8 text-slate-600">{copy.contactText}</p><p className="mt-5 text-sm leading-7 text-slate-600">{copy.scope}</p><Image src="/microsoft-partner.jpg" alt="Microsoft Partner" width={155} height={62} className="mt-8 h-auto" /></div><ContactForm locale={locale} source={href(key ? `/${key}` : '/')} interest={key === 'vortex-ai-operations' ? 'Vortex AI Operations' : ''} variant={key === 'vortex-ai-operations' ? 'launch' : 'default'} /></div></section>
    </main><SiteFooter locale={locale} />
  </div>;
}
