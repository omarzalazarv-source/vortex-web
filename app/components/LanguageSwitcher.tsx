"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, localPath, stripLocale, type Locale } from '../lib/i18n';
const names = { es: 'Español', en: 'English', pt: 'Português', fr: 'Français' };
export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  return <details className="relative shrink-0 text-xs font-semibold">
    <summary aria-label="Language / Idioma" className="cursor-pointer list-none rounded border border-teal-300/50 px-3 py-2 text-teal-100">{locale.toUpperCase()} ▾</summary>
    <nav aria-label="Language / Idioma" className="absolute right-0 top-full z-50 mt-2 flex min-w-36 flex-col rounded-xl border border-slate-200 bg-white p-2 text-slate-950 shadow-xl">
      {locales.map(l => <Link key={l} href={localPath(l, stripLocale(pathname))} hrefLang={l} lang={l} aria-current={l === locale ? 'true' : undefined} onClick={event => { if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); window.location.assign(localPath(l, stripLocale(pathname)) + window.location.search + window.location.hash); }} className={`rounded px-3 py-3 focus-visible:outline-2 focus-visible:outline-teal-600 ${l === locale ? 'bg-teal-100 text-teal-900' : 'hover:bg-slate-100'}`}>{names[l]}</Link>)}
    </nav>
  </details>;
}
