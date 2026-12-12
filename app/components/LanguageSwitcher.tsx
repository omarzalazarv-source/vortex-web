"use client";
import { useEffect, useRef } from "react";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, localPath, stripLocale, type Locale } from '../lib/i18n';
const names = { es: 'Español', en: 'English', pt: 'Português', fr: 'Français', lt: 'Lietuvių' };
const labels = { es: 'Idioma', en: 'Language', pt: 'Idioma', fr: 'Langue', lt: 'Kalba' };
export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const picker = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const header = picker.current?.closest('header');
    if (!header) return;
    function closeMenus(event: Event) {
      if (!(event.target instanceof Element)) return;
      if (event.type === 'keydown') {
        if ((event as KeyboardEvent).key !== 'Escape') return;
        const open = header?.querySelectorAll('details[open]');
        const last = open?.item(open.length - 1);
        last?.removeAttribute('open');
        last?.querySelector('summary')?.focus();
        return;
      }
      if (!event.target.closest('a') && header?.contains(event.target)) return;
      header?.querySelectorAll('details[open]').forEach(menu => menu.removeAttribute('open'));
    }
    document.addEventListener('keydown', closeMenus);
    document.addEventListener('click', closeMenus);
    return () => {
      document.removeEventListener('keydown', closeMenus);
      document.removeEventListener('click', closeMenus);
    };
  }, []);
  return <details ref={picker} name="vortex-navigation" className="relative shrink-0 text-xs font-semibold">
    <summary aria-label={labels[locale]} className="language-toggle"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="17" height="17"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19"/></svg>{locale.toUpperCase()}<span aria-hidden="true" /></summary>
    <nav aria-label={labels[locale]} className="absolute right-0 top-full z-50 mt-2 flex min-w-36 flex-col rounded-xl border border-slate-200 bg-white p-2 text-slate-950 shadow-xl">
      {locales.map(l => <Link key={l} href={localPath(l, stripLocale(pathname))} hrefLang={l} lang={l} aria-current={l === locale ? 'true' : undefined} onClick={event => { if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); window.location.assign(localPath(l, stripLocale(pathname)) + window.location.search + window.location.hash); }} className={`rounded px-3 py-3 focus-visible:outline-2 focus-visible:outline-teal-600 ${l === locale ? 'bg-teal-100 text-teal-900' : 'hover:bg-slate-100'}`}>{names[l]}</Link>)}
    </nav>
  </details>;
}
