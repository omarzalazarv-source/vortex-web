import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader, SiteFooter } from './SiteChrome';
import ProductGlyph from './ProductGlyph';
import ContactForm from './ContactForm';
import StructuredData from './StructuredData';
import { vortexProducts, productRoutes } from '../lib/vortex-products';
import { internationalContent } from '../lib/international-content';
import { languageAlternates, localPath, origin, ogLocales, type Locale } from '../lib/i18n';
const labels = {
  lt: { kicker: '„Vortex Dynamics“ sprendimai', demo: 'Užsisakyti demonstraciją', back: 'Visi produktai', features: 'Kaip tai padeda kasdieniame darbe?', detail: 'Produkto funkcijos', contact: 'Aptarkime jūsų poreikius.', text: 'Papasakokite, kokias sistemas naudojate ir kurį procesą norėtumėte patobulinti. Kartu aptarsime darbų apimtį, sprendimo prieinamumą ir tolesnius žingsnius.', available: 'Teiraukitės dėl prieinamumo', dev: 'Kuriama' },
  es: { kicker: 'SOLUCIONES PROPIAS · VORTEX DYNAMICS', demo: 'Solicitar una demostración', back: 'Todos los productos', features: 'Una solución para tu operativa.', detail: 'EL PRODUCTO, EN DETALLE', contact: 'Hablemos de tu próximo paso.', text: 'Cuéntanos qué sistemas utilizas y qué proceso quieres mejorar. Definiremos contigo el alcance, la disponibilidad y los siguientes pasos.', available: 'Consulta disponibilidad', dev: 'En desarrollo' },
  en: { kicker: 'OUR OWN SOLUTIONS · VORTEX DYNAMICS', demo: 'Request a demo', back: 'All products', features: 'Built around your operations.', detail: 'THE PRODUCT IN DETAIL', contact: 'Let’s discuss your next step.', text: 'Tell us about your systems and the process you want to improve. We will define the scope, availability and next steps together.', available: 'Ask about availability', dev: 'In development' },
  pt: { kicker: 'SOLUÇÕES PRÓPRIAS · VORTEX DYNAMICS', demo: 'Pedir uma demonstração', back: 'Todos os produtos', features: 'Uma solução para a sua operação.', detail: 'O PRODUTO EM DETALHE', contact: 'Vamos falar do próximo passo.', text: 'Indique os sistemas que utiliza e o processo a melhorar. Definiremos em conjunto o âmbito, a disponibilidade e os próximos passos.', available: 'Consulte a disponibilidade', dev: 'Em desenvolvimento' },
  fr: { kicker: 'NOS SOLUTIONS · VORTEX DYNAMICS', demo: 'Demander une démo', back: 'Tous les produits', features: 'Une solution pour vos opérations.', detail: 'LE PRODUIT EN DÉTAIL', contact: 'Parlons de la prochaine étape.', text: 'Indiquez vos systèmes et le processus à améliorer. Nous définirons ensemble le périmètre, la disponibilité et les prochaines étapes.', available: 'Consultez les disponibilités', dev: 'En développement' },
};
function productFor(id: string, locale: Locale) {
  const es = vortexProducts.find(p => p.id === id);
  if (!es) throw new Error('Unknown Vortex product');
  if (locale === 'es') return { ...es, points: es.capabilities.map(([title,text])=>({title,text})) };
  const translated = internationalContent[locale].products.find(p=>p.id === id)!;
  return { ...translated, points: translated.points.map(text=>({title:'',text})) };
}
export function productMetadata(id: string, locale: Locale = 'es'): Metadata {
  const product = productFor(id,locale); const path = productRoutes[id]; const url = origin + localPath(locale,path);
  return { title: `${product.name} | Vortex Dynamics`, description: product.intro, alternates: { canonical: url, languages: languageAlternates(path) }, openGraph: { title: product.name, description: product.intro, url, locale: ogLocales[locale], alternateLocale: Object.values(ogLocales).filter(value => value !== ogLocales[locale]), type: 'website', images: [{ url: '/opengraph-image', width:1200,height:630,alt:product.name }] } };
}
export default function ProductPage({ id, locale = 'es' }: { id: string; locale?: Locale }) {
  const product = productFor(id,locale); const t = labels[locale]; const href = (path:string)=>localPath(locale,path);
  return <div className="min-h-screen bg-white text-slate-950" lang={locale}><SiteHeader locale={locale} contactHref="#informacion" /><main id="contenido">
    <StructuredData data={{ '@context':'https://schema.org','@type':'WebPage',name:product.name,description:product.intro,inLanguage:locale,url:origin+href(productRoutes[id]),publisher:{'@id':`${origin}/#organization`} }} />
    <section className="premium-hero product-hero px-6 text-white"><div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.4fr_1fr]"><div><p className="product-eyebrow">{t.kicker}</p><div className="mt-5"><span className="product-status">{id==='payroll'?t.dev:t.available}</span></div><h1>{product.name}</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">{product.intro}</p><div className="product-actions"><a href="#informacion" className="product-hero-link">{t.demo}<span aria-hidden="true" className="vx-arrow" /></a><Link href={href('/soluciones-vortex')} className="text-sm text-teal-100 underline underline-offset-4">{t.back}</Link></div></div><div className="product-hero-art"><ProductGlyph kind={id} /></div></div></section>
    <section className="premium-section" id="funcionalidad"><p className="premium-kicker">{t.detail}</p><h2 className="mt-6 max-w-3xl text-3xl md:text-5xl">{t.features}</h2><div className="product-detail-grid">{product.points.map((point,i)=><article key={point.text}><span>0{i+1}</span>{point.title?<h3>{point.title}</h3>:null}<p>{point.text}</p></article>)}</div><p className="product-scope">{product.note}</p></section>
    <section id="informacion" className="premium-contact px-6 py-20"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2"><div><p className="premium-kicker">{product.name}</p><h2 className="mt-6 text-4xl md:text-5xl">{t.contact}</h2><p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">{t.text}</p></div><ContactForm locale={locale} source={href(productRoutes[id])} interest={product.name} submitLabel={t.demo} /></div></section>
  </main><SiteFooter locale={locale} /></div>;
}
