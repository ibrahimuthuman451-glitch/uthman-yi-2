"use client";

import Link from "next/link";
import { useState } from "react";

type Device = { id: string; name: string; platform: "Android" | "iOS"; stolen: boolean };
const initial: Device[] = [
  { id: "DEMO-ANDROID", name: "Sample Android phone", platform: "Android", stolen: false },
  { id: "DEMO-IPHONE", name: "Sample iPhone", platform: "iOS", stolen: true },
];
type Lang = "en" | "rw";
const copy = {
  en: { title: "Protect. Report. Recover.", subtitle: "A phone recovery concept for Rwanda, designed for Android and iPhone.", notice: "Prototype only. All records are fictional. No real IMEI, account, location, police report or telecom connection is collected or created.", devices: "Sample device registry", report: "Simulate theft report", recover: "Simulate recovery", stolen: "Reported stolen (demo)", safe: "Not reported stolen (demo)", check: "Check a sample device", select: "Select fictional device", verify: "Check demo status", reset: "Reset demo", unknown: "No matching sample record. This does not establish ownership or safety.", recovery: "Real recovery options", planned: "Planned capabilities", add: "Add sample device", added: "Sample device added.", noTracking: "Live GPS, IMEI and phone-number location are not connected. Never attempt to recover a phone yourself from a suspected thief.", reportHelp: "For real theft, contact the authorities and your mobile operator. Do not enter real identifiers here." },
  rw: { title: "Rinda telefoni yawe. Menyesha ko yibwe.", subtitle: "Urugero rwa sisitemu yo gufasha kubona telefoni za Android na iPhone mu Rwanda.", notice: "Iyi ni porogaramu y'igerageza. Amakuru yose ni ay'urugero. Nta IMEI nyayo, konti, ahantu telefoni iri cyangwa raporo y'ubujura byoherezwa.", devices: "Telefoni z'urugero", report: "Gerageza kumenyekanisha ubujura", recover: "Gerageza kwemeza ko yabonetse", stolen: "Yamenyekanishijwe ko yibwe (urugero)", safe: "Nta bujura bwamenyekanishijwe (urugero)", check: "Genzura telefoni y'urugero", select: "Hitamo telefoni y'urugero", verify: "Genzura", reset: "Subiza ku ntangiriro", unknown: "Nta makuru y'urugero yabonetse. Ibi ntibyemeza nyirayo.", recovery: "Uburyo busanzwe bwo gushaka telefoni", planned: "Ibiteganyijwe", add: "Ongeramo telefoni y'urugero", added: "Telefoni y'urugero yongewemo.", noTracking: "Nta GPS, IMEI cyangwa nimero ya telefoni ikoreshwa mu kuyishakisha hano. Ntukagerageze kwambura telefoni uwo ukeka ko yayibye.", reportHelp: "Iyo telefoni yibwe, menyesha inzego zibishinzwe n'ikigo cy'itumanaho. Ntushyiremo amakuru nyayo." },
};
export default function FindPhoneDemo() {
  const [lang, setLang] = useState<Lang>("en");
  const [devices, setDevices] = useState<Device[]>(initial);
  const [platform, setPlatform] = useState<Device["platform"]>("Android");
  const [selection, setSelection] = useState("DEMO-ANDROID");
  const [checked, setChecked] = useState<string | null>(null);
  const t = copy[lang];
  const found = devices.find(d => d.id === checked);
  function toggle(id: string) {
    setDevices(items => items.map(d => d.id === id ? {...d, stolen: !d.stolen} : d));
    setChecked(null);
  }
  function add() {
    if (devices.length >= 8) return;
    const id = "DEMO-" + (devices.length + 1);
    setDevices(items => [...items, { id, name: "Sample " + platform + " " + (items.length + 1), platform, stolen: false }]);
    setSelection(id);
    setChecked(null);
  }
  const action = "rounded-xl bg-brand-700 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-800 focus-visible:ring-2 focus-visible:ring-brand-500 disabled:opacity-50";
  const secondary = "rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm font-semibold text-navy-900 hover:bg-navy-50";
  return (
    <main className="bg-surface">
      <section className="hero-grid bg-navy-950 py-12 text-white">
        <div className="container-page">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link href="/software" className="text-sm text-brand-300 hover:underline">← Our software</Link>
            <div className="flex gap-2" aria-label="Language">
              {(["en","rw"] as const).map(l => <button key={l} type="button" aria-pressed={lang===l} onClick={()=>setLang(l)} className={"rounded-full border px-3 py-1 text-xs " + (lang===l ? "border-white bg-white text-navy-900" : "border-white/30 text-white")}>{l==="en"?"English":"Kinyarwanda"}</button>)}
            </div>
          </div>
          <p className="mt-8 text-xs font-bold uppercase tracking-widest text-brand-300">UTHUMAN YI LTD · FINDPHONE RWANDA</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-navy-200">{t.subtitle}</p>
          <div className="mt-6 flex gap-3 text-sm"><span className="rounded-full border border-white/30 px-3 py-1">Android</span><span className="rounded-full border border-white/30 px-3 py-1">iOS</span><span className="rounded-full border border-white/30 px-3 py-1">Web demo</span></div>
        </div>
      </section>
      <div className="container-page space-y-6 py-8 sm:py-12">
        <aside className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">{t.notice}</aside>
        <div className="grid gap-5 lg:grid-cols-3">
          <section className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-navy-900">{t.devices}</h2>
              <button type="button" className={secondary} onClick={()=>{setDevices(initial);setSelection("DEMO-ANDROID");setChecked(null);setPlatform("Android");}}>{t.reset}</button>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {devices.map(d => <article key={d.id} className="rounded-xl border border-navy-100 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-brand-700">{d.platform}</p>
                <h3 className="mt-2 font-bold text-navy-900">{d.name}</h3>
                <p className="mt-1 text-xs text-muted">{d.id}</p>
                <p className={"mt-3 text-sm font-semibold "+(d.stolen?"text-red-700":"text-emerald-700")}>{d.stolen?t.stolen:t.safe}</p>
                <button type="button" className={secondary+" mt-4 w-full"} onClick={()=>toggle(d.id)}>{d.stolen?t.recover:t.report}</button>
              </article>)}
            </div>
            <div className="mt-5 flex flex-wrap items-end gap-3">
              <label className="flex flex-col gap-1 text-sm font-medium text-navy-900">Platform<select className="rounded-lg border border-navy-200 bg-white p-3" value={platform} onChange={e=>setPlatform(e.target.value as Device["platform"])}><option>Android</option><option>iOS</option></select></label>
              <button type="button" className={action} onClick={add} disabled={devices.length>=8}>{t.add}</button>
            </div>
          </section>
          <section className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
            <h2 className="text-xl font-bold text-navy-900">{t.check}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{t.reportHelp}</p>
            <label className="mt-5 flex flex-col gap-2 text-sm font-medium text-navy-900">{t.select}
              <select className="rounded-xl border border-navy-200 bg-white p-3" value={selection} onChange={e=>{setSelection(e.target.value);setChecked(null);}}>
                {devices.map(d=><option key={d.id} value={d.id}>{d.id}</option>)}
                <option value="DEMO-UNKNOWN">DEMO-UNKNOWN</option>
              </select>
            </label>
            <button type="button" className={action+" mt-3 w-full"} onClick={()=>setChecked(selection)}>{t.verify}</button>
            {checked && <div role="status" className="mt-4 rounded-xl border border-navy-100 bg-surface p-4 text-sm leading-6">{found ? <><strong>{found.name}</strong><p>{found.stolen?t.stolen:t.safe}</p><p className="text-xs text-muted">Sample record only; not proof of ownership.</p></> : t.unknown}</div>}
          </section>
        </div>
        <section className="rounded-2xl border border-navy-100 bg-white p-5 sm:p-7">
          <h2 className="text-xl font-bold text-navy-900">{t.recovery}</h2>
          <p className="mt-3 text-sm leading-6 text-muted">{t.noTracking}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a className={secondary} href="https://android.com/find" target="_blank" rel="noopener noreferrer">Google Find Hub ↗</a>
            <a className={secondary} href="https://www.icloud.com/find" target="_blank" rel="noopener noreferrer">Apple Find My ↗</a>
          </div>
        </section>
        <section className="rounded-2xl border border-navy-100 bg-white p-5 sm:p-7">
          <h2 className="text-xl font-bold text-navy-900">{t.planned}</h2>
          <ul className="mt-4 grid gap-3 text-sm text-muted sm:grid-cols-2">
            {["Verified ownership and secure accounts", "Android and iOS native apps with owner consent", "Private theft reports and lawful recovery referrals", "Authorized telecom and retailer partnerships"].map(item=><li key={item} className="rounded-xl border border-navy-100 p-3"><span className="mr-2 font-semibold text-amber-800">Planned</span>{item}</li>)}
          </ul>
          <Link href="/contact?type=PARTNERSHIP" className="mt-5 inline-block font-semibold text-brand-700 hover:underline">Discuss a partnership →</Link>
        </section>
      </div>
    </main>
  );
}
