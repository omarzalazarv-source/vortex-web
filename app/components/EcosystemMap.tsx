import Image from 'next/image';
import Link from 'next/link';
import { Newsreader } from 'next/font/google';
import { localPath, type Locale } from '../lib/i18n';
import { internationalContent } from '../lib/international-content';
import styles from './EcosystemMap.module.css';

const editorial = Newsreader({
  weight: '400', style: 'italic', subsets: ['latin', 'latin-ext'], display: 'swap',
});
const nodes = [
  ['Business Central', '/business-central'], ['Dynamics 365 CRM', '/crm'],
  ['Microsoft 365', '/microsoft-365'], ['Power Platform', '/power-platform'],
  ['Power BI · Fabric', '/power-bi-fabric'], ['Microsoft Copilot', '/copilot-inteligencia-artificial'],
  ['Azure', '/azure-seguridad'],
] as const;
const labels = {
  es: { eyebrow: 'Consultoría Microsoft', demo: 'Solicitar una demo', solutions: 'Explorar soluciones', note: 'Diagnóstico gratuito de 30 minutos', extra: 'Sin compromiso', ecosystem: 'Ecosistema Microsoft' },
  en: { eyebrow: 'Microsoft consulting', demo: 'Request a demo', solutions: 'Explore solutions', note: 'Free 30-minute consultation', extra: 'No obligation', ecosystem: 'Microsoft ecosystem' },
  pt: { eyebrow: 'Consultoria Microsoft', demo: 'Pedir uma demonstração', solutions: 'Explorar soluções', note: 'Diagnóstico gratuito de 30 minutos', extra: 'Sem compromisso', ecosystem: 'Ecossistema Microsoft' },
  fr: { eyebrow: 'Conseil Microsoft', demo: 'Demander une démo', solutions: 'Voir les solutions', note: 'Diagnostic gratuit de 30 minutes', extra: 'Sans engagement', ecosystem: 'Écosystème Microsoft' },
  lt: { eyebrow: '„Microsoft“ sprendimų konsultacijos', demo: 'Užsisakyti demonstraciją', solutions: 'Mūsų sprendimai', note: 'Nemokama 30 min. konsultacija', extra: 'Jokių įsipareigojimų', ecosystem: '„Microsoft“ ekosistema' },
};

export default function EcosystemMap({ locale = 'es' }: { locale?: Locale }) {
  const t = labels[locale];
  const home = locale === 'es' ? {
    title: 'Tecnología conectada. Empresas que avanzan.',
    intro: 'Conectamos tus procesos, equipos y datos con Business Central, Dynamics 365 CRM e inteligencia artificial.',
  } : internationalContent[locale].pages[''];
  const [lead, accent] = home.title.split('. ');
  const href = (path: string) => localPath(locale, path);
  return <>
    <section className={styles.hero} id="inicio">
      <div className={styles.scene}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h1>{lead}. <em className={editorial.className}>{accent}</em></h1>
          <p className={styles.intro}>{home.intro}</p>
          <div className={styles.actions}>
            <Link href={href('/servicios')} className={styles.primary}>{t.solutions}<span aria-hidden="true" /></Link>
            <Link href={href('/reservar')} className={styles.secondary}>{t.demo}<span aria-hidden="true" /></Link>
          </div>
          <p className={styles.note}>{t.note} <span>·</span> {t.extra}</p>
        </div>
        <div aria-hidden="true" className={styles.art}>
          <Image unoptimized src="/vortex-orbit.svg" alt="" width={800} height={720} preload />
        </div>
      </div>
    </section>
    <div className={styles.directory}>
      <nav aria-label={t.ecosystem}>
        <Link className={styles.partner} href={href('/sobre-vortex')}>
          <Image src="/microsoft-partner.jpg" alt="Microsoft Partner" width={155} height={62} />
        </Link>
        {nodes.map(([name, path]) => <Link href={href(path)} key={path}>{name}</Link>)}
      </nav>
    </div>
  </>;
}
