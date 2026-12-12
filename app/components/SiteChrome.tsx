import Image from "next/image";
import Link from "next/link";
import styles from "./SiteChrome.module.css";
import LanguageSwitcher from "./LanguageSwitcher";
import { navigation, localPath, type Locale } from "../lib/i18n";

function linksFor(locale: Locale) { const t = navigation[locale]; return [["Vortex AI Operations", "/vortex-ai-operations"], [t.about, "/sobre-vortex"], [t.products, "/soluciones-vortex"], [t.services, "/servicios"], ["Business Central", "/business-central"], ["CRM", "/crm"], [t.news, "/noticias"]] as const; }
const menuCopy = {
  lt: { products: "„Vortex“ produktai", all: "Visos paslaugos", allProducts: "Visi produktai", note: "TECHNOLOGIJOS JŪSŲ VERSLUI" },
  es: { products: "Productos Vortex", all: "Ver todos los servicios", allProducts: "Explorar productos", note: "TECNOLOGÍA QUE TRABAJA CONTIGO" },
  en: { products: "Vortex products", all: "View all services", allProducts: "Explore products", note: "TECHNOLOGY THAT WORKS WITH YOU" },
  pt: { products: "Produtos Vortex", all: "Ver todos os serviços", allProducts: "Explorar produtos", note: "TECNOLOGIA QUE TRABALHA CONSIGO" },
  fr: { products: "Produits Vortex", all: "Voir tous les services", allProducts: "Découvrir les produits", note: "LA TECHNOLOGIE À VOS CÔTÉS" },
};
const serviceMenu = [["Business Central", "/business-central"], ["Dynamics 365 CRM", "/crm"], ["Microsoft 365", "/microsoft-365"], ["Power Platform", "/power-platform"], ["Power BI · Fabric", "/power-bi-fabric"], ["Microsoft Copilot", "/copilot-inteligencia-artificial"], ["Azure", "/azure-seguridad"]];
const productMenu = [["Vortex AI Operations", "/vortex-ai-operations"], ["Document Management", "/vortex-document-management"], ["Vortex POS", "/vortex-pos"], ["Vortex Projects", "/vortex-projects"], ["Vortex Payroll", "/vortex-payroll"]];
export function SiteHeader({ contactHref = "/#contacto", locale = "es" }: { contactHref?: string; locale?: Locale }) {
  const t = navigation[locale]; const m = menuCopy[locale]; const hrefFor = (path: string) => localPath(locale, path);
  const menus = (group: string) => <>
    <details className={styles.dropdown} name={group}><summary>{t.services}<span aria-hidden="true" /></summary><div className={styles.panel}><p>{m.note}</p><div>{serviceMenu.map(([label,href]) => <Link href={hrefFor(href)} key={href}>{label}<span aria-hidden="true" className="vx-arrow" /></Link>)}<Link href={hrefFor("/migracion-nav-business-central")}>{t.migration}<span aria-hidden="true" className="vx-arrow" /></Link></div><Link href={hrefFor("/servicios")} className={styles.panelAll}>{m.all} →</Link></div></details>
    <details className={styles.dropdown} name={group}><summary>{m.products}<span aria-hidden="true" /></summary><div className={styles.panel}><p>VORTEX DYNAMICS</p><div>{productMenu.map(([label,href]) => <Link href={hrefFor(href)} key={href}>{label}<span aria-hidden="true" className="vx-arrow" /></Link>)}</div><Link href={hrefFor("/soluciones-vortex")} className={styles.panelAll}>{m.allProducts} →</Link></div></details>
    <Link href={hrefFor("/sobre-vortex")}>{t.about}</Link><Link href={hrefFor("/noticias")}>{t.news}</Link><a href={hrefFor(contactHref)}>{t.contact}</a>
  </>;
  return <header className={styles.header}>
    <a className={styles.skip} href="#contenido">{t.skip}</a>
    <div className={styles.bar}>
      <Link href={hrefFor("/")} className={styles.brand} aria-label={t.home}><Image src="/icon.png" alt="" width={48} height={48} /><span>VORTEX DYNAMICS<small>IT CONSULTING</small></span></Link>
      <nav className={styles.desktop} aria-label={t.nav}>{menus("vortex-navigation")}</nav>
      <div className={styles.tools}><LanguageSwitcher locale={locale} /><Link className={styles.cta} href={hrefFor("/reservar")}>{t.booking}<span aria-hidden="true" className="vx-arrow" /></Link><details name="vortex-navigation" className={styles.mobile}><summary aria-label={t.menu}><span /> <span /> <span /></summary><nav aria-label={t.nav}>{menus("vortex-mobile-children")}<Link className={styles.mobileCta} href={hrefFor("/reservar")}>{t.booking} <span aria-hidden="true" className="vx-arrow" /></Link></nav></details></div>
    </div>
  </header>;
}
export function SiteFooter({ locale = "es" }: { locale?: Locale }) {
  const t = navigation[locale]; const links = linksFor(locale); const hrefFor = (path: string) => localPath(locale, path);
  return <footer className={styles.footer}><div className={styles.footerGrid}>
    <div><Link href={hrefFor("/")} className={styles.brand}><Image src="/icon.png" alt="" width={48} height={48} /><span>VORTEX DYNAMICS<small>IT CONSULTING</small></span></Link><p>{t.footer}</p></div>
    <nav aria-label={t.services}><strong>{t.explore}</strong>{links.map(([label,href])=><Link href={hrefFor(href)} key={href}>{label}</Link>)}</nav>
    <div className={styles.contact}><strong>{t.talk}</strong><Link href={hrefFor("/reservar")}>{t.booking} <span aria-hidden="true" className="vx-arrow" /></Link><Link href={hrefFor("/migracion-nav-business-central")}>{t.migration}</Link><a href="mailto:direccion-proyectos@vortexdynamics.es">direccion-proyectos@vortexdynamics.es</a><a href="tel:+34951547626">951 547 626</a></div>
    </div><div className={styles.bottom}>© 2026 Vortex Dynamics IT Consulting <span>Microsoft · ERP · CRM · {locale === 'lt' ? 'Debesija · DI' : locale === 'en' ? 'Cloud · AI' : 'Cloud · IA'}</span></div></footer>;
}
