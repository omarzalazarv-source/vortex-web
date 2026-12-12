import Image from "next/image";
import Link from "next/link";
import styles from "./SiteChrome.module.css";
import LanguageSwitcher from "./LanguageSwitcher";
import { navigation, localPath, type Locale } from "../lib/i18n";

function linksFor(locale: Locale) { const t = navigation[locale]; return [["Vortex AI Operations", "/vortex-ai-operations"], [t.about, "/sobre-vortex"], [t.products, "/soluciones-vortex"], [t.services, "/servicios"], ["Business Central", "/business-central"], ["CRM", "/crm"], [t.news, "/noticias"]] as const; }
export function SiteHeader({ contactHref = "/#contacto", locale = "es" }: { contactHref?: string; locale?: Locale }) {
  const t = navigation[locale]; const links = linksFor(locale); const hrefFor = (path: string) => localPath(locale, path);
  return <header className={styles.header}>
    <a className={styles.skip} href="#contenido">{t.skip}</a>
    <div className={styles.bar}>
      <Link href={hrefFor("/")} className={styles.brand} aria-label={t.home}><Image src="/icon.png" alt="" width={48} height={48} /><span>VORTEX DYNAMICS<small>IT CONSULTING</small></span></Link>
      <nav className={styles.desktop} aria-label={t.nav}>{links.map(([label,href])=><Link href={hrefFor(href)} key={href}>{label}</Link>)}</nav>
      <Link className={styles.cta} href={hrefFor("/reservar")}>{t.booking} <span aria-hidden="true">↗</span></Link>
      <LanguageSwitcher locale={locale} />
      <details className={styles.mobile}><summary>{t.menu}</summary><nav aria-label={t.nav}>{links.map(([label,href])=><Link href={hrefFor(href)} key={href}>{label}</Link>)}<Link href={hrefFor("/reservar")}>{t.booking}</Link><a href={contactHref}>{t.contact}</a></nav></details>
    </div>
  </header>;
}
export function SiteFooter({ locale = "es" }: { locale?: Locale }) {
  const t = navigation[locale]; const links = linksFor(locale); const hrefFor = (path: string) => localPath(locale, path);
  return <footer className={styles.footer}><div className={styles.footerGrid}>
    <div><Link href={hrefFor("/")} className={styles.brand}><Image src="/icon.png" alt="" width={48} height={48} /><span>VORTEX DYNAMICS<small>IT CONSULTING</small></span></Link><p>{t.footer}</p></div>
    <nav aria-label={t.services}><strong>{t.explore}</strong>{links.map(([label,href])=><Link href={hrefFor(href)} key={href}>{label}</Link>)}</nav>
    <div className={styles.contact}><strong>{t.talk}</strong><Link href={hrefFor("/reservar")}>{t.booking} ↗</Link><Link href={hrefFor("/migracion-nav-business-central")}>{t.migration}</Link><a href="mailto:direccion-proyectos@vortexdynamics.es">direccion-proyectos@vortexdynamics.es</a><a href="tel:+34951547626">951 547 626</a><a href="https://wa.me/34951547626">{t.whatsapp} ↗</a></div>
    </div><div className={styles.bottom}>© 2026 Vortex Dynamics IT Consulting <span>Microsoft · ERP · CRM · Cloud · IA</span></div></footer>;
}
