export const sampleApps = ["Short videos", "Social feed", "Mobile games"] as const;
export type SampleApp = typeof sampleApps[number];
export const dailyLimits = [10, 15, 30, 45, 60] as const;
export const commitments = [0, 1, 3, 7] as const;
export type Plan = { goal: string; limit: number; days: number; apps: SampleApp[] };

export const defaultPlan: Plan = { goal: "Make time for focused work", limit: 15, days: 0, apps: ["Short videos", "Social feed"] };

export function savePlan(draft: Plan): Plan | null {
  const goal = draft.goal.trim();
  if (!goal || goal.length > 80 || !dailyLimits.some((n) => n === draft.limit) ||
      !commitments.some((n) => n === draft.days)) return null;
  const apps = sampleApps.filter((app) => draft.apps.includes(app));
  return apps.length ? { ...draft, goal, apps } : null;
}

export function simulateUsage(plan: Plan, used: number, app: SampleApp) {
  if (!plan.apps.includes(app)) return { used, status: "unselected" } as const;
  const next = Math.min(plan.limit, used + 5);
  return { used: next, status: next >= plan.limit ? "limit-reached" : "counted" } as const;
}
