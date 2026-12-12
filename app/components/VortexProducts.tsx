import Link from 'next/link';
import ProductGlyph from './ProductGlyph';
import { internationalContent } from '../lib/international-content';
import { vortexProducts, productRoutes } from '../lib/vortex-products';
import { localPath, type Locale } from '../lib/i18n';
const copy = {
  lt: { kicker: '„Vortex Dynamics“ sprendimai', title: 'Sukurta jūsų įmonei.\nAuga kartu su jumis.', all: 'Visi produktai', ai: 'Dirbtinis intelektas · Jau prieinama', intro: 'Privatus DI asistentas, susietas su jūsų verslo sistemomis. Greitai raskite informaciją, skirkite mažiau laiko administravimui ir valdykite automatizuotus procesus.', discover: 'Apie sprendimą', status: 'Užsisakykite demonstraciją', dev: 'Kuriama' },
  es: { kicker: 'SOLUCIONES PROPIAS · VORTEX DYNAMICS', title: 'Diseñadas para tu empresa.\nConectadas con tu futuro.', all: 'Explorar productos', ai: 'INTELIGENCIA ARTIFICIAL · YA DISPONIBLE', intro: 'Tu asistente empresarial privado, conectado con tu negocio. Información accesible, menos trabajo administrativo y procesos con supervisión.', discover: 'Conocer la solución', status: 'Solicita una demo', dev: 'En desarrollo' },
  en: { kicker: 'OUR OWN SOLUTIONS · VORTEX DYNAMICS', title: 'Built for your business.\nConnected to your future.', all: 'Explore products', ai: 'ARTIFICIAL INTELLIGENCE · NOW AVAILABLE', intro: 'Your private business assistant, connected to your operations. Accessible information, less administrative work and supervised processes.', discover: 'Discover the solution', status: 'Request a demo', dev: 'In development' },
  pt: { kicker: 'SOLUÇÕES PRÓPRIAS · VORTEX DYNAMICS', title: 'Pensadas para a sua empresa.\nLigadas ao seu futuro.', all: 'Explorar produtos', ai: 'INTELIGÊNCIA ARTIFICIAL · JÁ DISPONÍVEL', intro: 'O seu assistente empresarial privado, ligado ao seu negócio. Informação acessível, menos trabalho administrativo e processos supervisionados.', discover: 'Conhecer a solução', status: 'Pedir uma demonstração', dev: 'Em desenvolvimento' },
  fr: { kicker: 'NOS SOLUTIONS · VORTEX DYNAMICS', title: 'Pensées pour votre entreprise.\nConnectées à votre avenir.', all: 'Découvrir les produits', ai: 'INTELLIGENCE ARTIFICIELLE · DISPONIBLE', intro: 'Votre assistant d’entreprise privé, connecté à vos opérations. Une information accessible, moins de tâches administratives et des processus supervisés.', discover: 'Découvrir la solution', status: 'Demander une démo', dev: 'En développement' },
};
export default function VortexProducts({ locale = 'es' }: { locale?: Locale }) {
  const t = copy[locale]; const href = (path: string) => localPath(locale,path);
  const products = locale === 'es' ? vortexProducts.map(p=>({id:p.id,name:p.name,intro:p.intro})) : internationalContent[locale].products;
  return <section id="soluciones-vortex" aria-labelledby="productos-vortex-titulo" className="product-suite"><div className="premium-section">
    <div className="premium-heading"><div><p className="premium-kicker">{t.kicker}</p><h2 id="productos-vortex-titulo">{t.title.split('\n').map((line,i)=><span key={line}>{i ? <br /> : null}{line}</span>)}</h2></div><Link href={href('/soluciones-vortex')}>{t.all} <span aria-hidden="true" className="vx-arrow" /></Link></div>
    <article className="product-feature"><div><span className="premium-kicker">{t.ai}</span><h3>Vortex AI<br />Operations</h3><p>{t.intro}</p><Link href={href('/vortex-ai-operations')}>{t.discover}<span aria-hidden="true" className="vx-arrow" /></Link></div><ProductGlyph kind="ai" /></article>
    <div className="product-grid">{products.map(product=><article key={product.id} className="product-tile"><div><small>{product.id === 'payroll' ? t.dev : t.status}</small><h3>{product.name}</h3><p>{product.intro}</p><Link href={href(productRoutes[product.id])}>{t.discover} <span aria-hidden="true" className="vx-arrow" /></Link></div><ProductGlyph kind={product.id} /></article>)}</div>
  </div></section>;
}
