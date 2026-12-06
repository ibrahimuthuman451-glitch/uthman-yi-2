"use client";

import Link from "next/link";
import { useState } from "react";
import { commitments, dailyLimits, defaultPlan, sampleApps, savePlan, simulateUsage, type Plan, type SampleApp } from "./model";

const selectClass = "mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-950";
const buttonClass = "rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-100 disabled:opacity-50";

export default function DisciplineDemo() {
  const [draft, setDraft] = useState<Plan>(defaultPlan);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [used, setUsed] = useState(0);
  const [message, setMessage] = useState("");
  const locked = (plan?.days ?? 0) > 0;
  const remaining = plan ? plan.limit - used : 0;
  const percent = plan ? 100 * used / plan.limit : 0;
  const save = () => {
    if (locked) return;
    const next = savePlan(draft);
    if (!next) { setMessage("Add a goal and choose at least one sample app."); return; }
    setUsed(0);
    setPlan(next);
    setMessage("Demo plan saved. Try 5 minutes in a sample app.");
  };
  const act = (app: SampleApp) => {
    if (!plan) return;
    const next = simulateUsage(plan, used, app);
    setUsed(next.used);
    setMessage(next.status === "unselected" ? app + " is not selected. Your budget did not change."
      : next.status === "limit-reached" ? "Daily limit reached. The demo would return you to Home."
      : app + " used 5 minutes of the shared budget.");
  };
  const reset = () => { setDraft(defaultPlan); setPlan(null); setUsed(0); setMessage("Demo reset."); };

  return (
    <div className="bg-[#eff5ed] px-4 py-9 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <Link href="/software/digital-discipline" className="text-sm font-semibold text-emerald-900 underline">← Digital Discipline product</Link>
        <div className="mt-5 rounded-3xl bg-[#12332b] px-5 py-8 text-white sm:px-9">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-200">Interactive browser demo</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-6xl">Digital Discipline</h1>
          <p className="mt-3 max-w-xl leading-7 text-emerald-50">Set a goal, share a daily screen-time budget across selected apps, and see what happens when it runs out.</p>
          <p className="mt-3 text-sm text-emerald-100">This simulation doesn’t read or block apps on your phone. Nothing is saved after you leave or reload.</p>
        </div>

        <div className="mt-5 grid items-start gap-5 lg:grid-cols-2">
          <section aria-labelledby="plan-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 id="plan-heading" className="text-xl font-bold text-slate-950">1. Set your plan</h2>
            {locked && <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">Demo commitment locked for {plan?.days} {plan?.days === 1 ? "day" : "days"}. Reset demo to try a different plan.</p>}
            <fieldset disabled={locked} className="mt-4 space-y-4 disabled:opacity-70">
              <label className="block text-sm font-semibold text-slate-800">Your goal
                <input maxLength={80} className={selectClass} value={draft.goal} onChange={(e) => setDraft({...draft, goal: e.target.value})} />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="text-sm font-semibold text-slate-800">Daily budget
                  <select className={selectClass} value={draft.limit} onChange={(e) => setDraft({...draft, limit:Number(e.target.value)})}>
                    {dailyLimits.map((n) => <option key={n} value={n}>{n} minutes</option>)}
                  </select>
                </label>
                <label className="text-sm font-semibold text-slate-800">Commitment
                  <select className={selectClass} value={draft.days} onChange={(e) => setDraft({...draft, days:Number(e.target.value)})}>
                    {commitments.map((n) => <option key={n} value={n}>{n ? n + (n === 1 ? " day" : " days") : "No lock"}</option>)}
                  </select>
                </label>
              </div>
              <fieldset>
                <legend className="text-sm font-semibold text-slate-800">Sample apps sharing the limit</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {sampleApps.map((app) => <label key={app} className="flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 px-3 py-2 text-sm text-slate-800">
                    <input type="checkbox" checked={draft.apps.includes(app)} className="accent-emerald-700" onChange={(e) => setDraft({
                      ...draft, apps:e.target.checked ? [...draft.apps, app] : draft.apps.filter((name) => name !== app),
                    })} />
                    {app}
                  </label>)}
                </div>
              </fieldset>
              <button type="button" onClick={save} className="rounded-xl bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900">Save demo plan</button>
            </fieldset>
          </section>
          <section aria-labelledby="usage-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 id="usage-heading" className="text-xl font-bold text-slate-950">2. Try the shared limit</h2>
            <p className="mt-2 text-sm text-slate-700">{plan ? plan.goal : "Save your plan to start the simulation."}</p>
            <div className="mt-4 rounded-xl bg-emerald-50 p-4">
              <p className="text-2xl font-bold tabular-nums text-emerald-950">
                {plan ? remaining + " min remaining" : "No active plan"}
              </p>
              {plan && <>
                <progress aria-label="Daily screen-time budget used" max={plan.limit} value={used} className="mt-3 h-3 w-full accent-emerald-800" />
                <p className="mt-1 text-sm text-emerald-950">{used} of {plan.limit} minutes used ({Math.round(percent)}%).</p>
              </>}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {sampleApps.map((app) => <button className={buttonClass} type="button" key={app} onClick={() => act(app)} disabled={!plan}>Use {app.toLowerCase()} for 5 min</button>)}
            </div>
            <p role="status" className="mt-3 min-h-6 text-sm font-semibold text-emerald-900">{message}</p>
            <button className={buttonClass + " mt-3"} type="button" onClick={reset}>Reset demo</button>
          </section>
        </div>
      </div>
    </div>
  );
}
