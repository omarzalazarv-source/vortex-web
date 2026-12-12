"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { trackContactEvent } from "./analytics-events";
import { formCopy } from "../lib/form-copy";
import { localPath, type Locale } from "../lib/i18n";

const fieldClass = "w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-600/15";

export default function ContactForm({ interest = "", source = "/", variant = "default", locale = "es", submitLabel }: { interest?: string; source?: string; submitLabel?: string; locale?: Locale; variant?: "default" | "launch" }) {
  const t = formCopy[locale];
  const isLaunch = variant === "launch";
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const submitting = useRef(false);

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setStatus("sending");
    const form = event.currentTarget;
    const params = new URLSearchParams(window.location.search);
    // Capture only campaign fields and paths; never copy arbitrary query strings.
    const values: Record<string, string> = { source_page: window.location.pathname };
    for (const key of ["utm_source", "utm_medium", "utm_campaign"]) values[key] = (params.get(key) || "").slice(0, 120);
    try { values.referrer_domain = document.referrer ? new URL(document.referrer).hostname : ""; } catch { values.referrer_domain = ""; }
    for (const [name, value] of Object.entries(values)) {
      const input = form.elements.namedItem(name);
      if (input instanceof HTMLInputElement) input.value = value;
    }
    trackContactEvent("form_submit_attempt", "form");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error("Contact not confirmed");
      trackContactEvent("generate_lead", "form");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  return (
    <form action="https://formspree.io/f/xdabgonv" method="POST" onSubmit={submitContact} className="rounded-3xl border border-slate-100 bg-white p-6 text-slate-950 shadow-xl md:p-8">
      <input type="hidden" name="language" value={locale} readOnly />
      <input type="hidden" name="source_page" value={source} readOnly />
      {["utm_source", "utm_medium", "utm_campaign", "referrer_domain"].map((name) => <input key={name} type="hidden" name={name} defaultValue="" />)}
      <div className="grid gap-4">
        {!isLaunch ? <><div className="mb-2 rounded-2xl border border-teal-200 bg-teal-50 p-5"><p className="font-semibold">{t.schedule}</p><p className="mt-2 text-sm leading-6 text-slate-600">{t.video}</p><Link href={localPath(locale, "/reservar")} className="mt-3 inline-block font-semibold text-teal-800 underline underline-offset-4">{t.book}</Link></div>
        <p className="text-sm font-semibold text-slate-600">{t.project}</p></> : <input type="hidden" name="_subject" value={t.subject} />}
        <label className="text-sm font-medium">{t.name}<input autoComplete="organization" type="text" name="name" required className={`mt-2 ${fieldClass}`} /></label>
        <label className="text-sm font-medium">{t.email}<input autoComplete="email" type="email" name="email" required className={`mt-2 ${fieldClass}`} /></label>
        <label className="text-sm font-medium">{t.phone}<input autoComplete="tel" type="tel" name="phone" className={`mt-2 ${fieldClass}`} /></label>
        <label className="text-sm font-medium">{t.need}
          <select name="interest" defaultValue={interest} required className={`mt-2 ${fieldClass}`}>
            <option value="" disabled>{t.select}</option>
            {formCopy.es.options.map((value, index) => <option key={value} value={value}>{t.options[index]}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium">{isLaunch ? t.task : t.improve}<textarea name="message" required={!isLaunch} rows={4} placeholder={t.placeholder} className={`mt-2 ${fieldClass}`} /></label>
        <button type="submit" disabled={status === "sending" || status === "success"} className="disabled:cursor-not-allowed disabled:opacity-60 rounded-2xl bg-teal-700 px-6 py-3 font-semibold text-white transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600">{status === "sending" ? t.sending : status === "success" ? t.sent : submitLabel || (isLaunch ? t.demo : t.submit)}</button>
        <div aria-live="polite" role="status">{status === "success" ? <p className="text-sm font-medium text-teal-800">{isLaunch ? t.demoSuccess : t.success}</p> : status === "error" ? <p className="text-sm text-red-700">{t.error} <a className="underline" href="mailto:direccion-proyectos@vortexdynamics.es">direccion-proyectos@vortexdynamics.es</a> {t.or} <a className="underline" href="tel:+34951547626">951 547 626</a>.</p> : null}</div>
        <p className="text-sm leading-6 text-slate-600">{isLaunch ? t.demoNote : t.note}</p>
      </div>
    </form>
  );
}
