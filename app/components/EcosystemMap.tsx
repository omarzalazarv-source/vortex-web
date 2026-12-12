import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { localPath, type Locale } from '../lib/i18n';
import styles from './EcosystemMap.module.css';
const nodes = [
  ['Business Central', '/business-central', 'BC', 50, 8], ['Dynamics 365 CRM', '/crm', 'CRM', 18, 30],
  ['Microsoft 365', '/microsoft-365', '365', 82, 30], ['Power Platform', '/power-platform', 'PP', 17, 66],
  ['Power BI · Fabric', '/power-bi-fabric', 'BI', 83, 66], ['Microsoft Copilot', '/copilot-inteligencia-artificial', 'AI', 32, 92], ['Azure', '/azure-seguridad', 'AZ', 70, 92],
] as const;
const labels = { es: 'EL ECOSISTEMA, CONECTADO', en: 'THE ECOSYSTEM, CONNECTED', pt: 'O ECOSSISTEMA, LIGADO', fr: 'UN ÉCOSYSTÈME CONNECTÉ' };
export default function EcosystemMap({ locale = 'es' }: { locale?: Locale }) {
  return <div className={styles.wrap}><div className={styles.top}><span className={styles.dot} />VORTEX DYNAMICS<span>01 / 07</span></div><div className={styles.map}>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.lines} aria-hidden="true"><circle cx="50" cy="50" r="31" /><circle cx="50" cy="50" r="41" />{nodes.map(([name,,,x,y]) => <path key={name} d={`M50 50 L${x} ${y}`} />)}</svg>
    <div className={styles.core}><Image src="/icon.png" width={90} height={90} priority alt="Vortex Dynamics" /><span>VORTEX</span></div>
    {nodes.map(([name, path, mark, x, y]) => <Link href={localPath(locale,path)} key={path} className={styles.node} style={{'--x':`${x}%`,'--y':`${y}%`} as CSSProperties}><span>{mark}</span><strong>{name}</strong><b aria-hidden="true">↗</b></Link>)}
  </div><div className={styles.bottom}><span>{labels[locale]}</span><span aria-hidden="true">↗</span></div></div>;
}
