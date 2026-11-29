import { connectHost, HostRequestError } from "@openchamber/sdk";
import { applyHostReady, mountButton, mountTextField } from "@openchamber/sdk/ui";
import type { MuseResponse, MuseSummary } from "../shared/types";
import {
  compactTokens,
  countdown,
  numberOrZero,
  relative,
  shortDay,
  usd,
} from "../shared/format";

const host = connectHost();

const content = document.querySelector("#content") as HTMLElement;
const scroll = document.querySelector("#scroll") as HTMLElement;
const settingsRoot = document.querySelector("#settings") as HTMLElement;
const statusLine = document.querySelector("#status-line") as HTMLElement;
const refreshButton = document.querySelector("#refresh") as HTMLButtonElement;
const gearButton = document.querySelector("#gear") as HTMLButtonElement;
const openTrackerButton = document.querySelector("#open-tracker") as HTMLButtonElement;

const DEFAULT_TRACKER = "http://127.0.0.1:8780";
const STALE_AFTER = 12 * 60 * 60 * 1000;
const AUTO_REFRESH_MS = 60_000;

type Stored = { dbPath: string; budget: number; trackerUrl: string };

const state: Stored = { dbPath: "", budget: 0, trackerUrl: DEFAULT_TRACKER };

let lastSummary: MuseSummary | null = null;
let lastUpdated = 0;
let statusNote: string | null = null;
let loading = false;
let mounted = false;
let settingsOpen = false;
let fetchGeneration = 0;
let settingsHandles: Array<{ dispose: () => void }> = [];

const el = <K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

/* ---------- small building blocks ---------- */

function tag(text: string, warn = false): HTMLElement {
  return el("span", warn ? "tag warn" : "tag", text);
}

function bar(pct: number, tone: "primary" | "success" | "warning" | "error" = "primary"): HTMLElement {
  const track = el("div", "bar");
  const fill = el("div", `bar-fill ${tone}`);
  fill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
  if (pct > 0) fill.style.minWidth = "3px";
  track.append(fill);
  return track;
}

function card(title: string, right?: HTMLElement): HTMLElement {
  const node = el("div", "card");
  const head = el("div", "card-head");
  head.append(el("span", "card-title", title));
  if (right) head.append(right);
  node.append(head);
  return node;
}

function stat(key: string, value: string, sub?: string): HTMLElement {
  const node = el("div", "stat");
  node.append(el("div", "k", key), el("div", "v", value));
  if (sub) node.append(el("div", "s", sub));
  return node;
}

/* ---------- sections ---------- */

function renderHero(data: MuseSummary): void {
  const days = data.spend.days;
  const windowTotal = days.reduce((total, day) => total + day.usd, 0);
  const active = days.filter((day) => day.usd > 0).length;

  const hero = el("div", "hero");
  const main = el("div", "hero-main");
  main.append(
    el("span", "amount", usd(data.spend.today)),
    el("span", "unit", "spent today"),
  );
  const meta = el("div", "hero-meta");
  meta.textContent =
    windowTotal > 0
      ? `${usd(windowTotal)} in ${days.length} days · ${active} active ${active === 1 ? "day" : "days"}`
      : "No Muse Code spend recorded yet";
  hero.append(main, meta);
  content.append(hero);
}

function renderPlan(data: MuseSummary): void {
  const plan = data.plan;
  if (!plan) {
    const node = card("Muse plan");
    node.append(el("div", "muted", "No plan snapshot yet. Muse pushes one from its VM every few hours."));
    content.append(node);
    return;
  }

  const stale = Date.now() - plan.recordedAt > STALE_AFTER;
  const right = el("span", "tags");
  if (plan.plan) right.append(tag(plan.plan));
  if (stale) right.append(tag("stale", true));

  const node = card("Weekly limit", right);

  if (plan.weeklyPercent === null) {
    node.append(el("div", "muted", "Muse reported no weekly limit in its last push."));
  } else {
    const line = el("div", "plan-line");
    const pct = el("div", "plan-pct");
    pct.append(document.createTextNode(`${Math.round(plan.weeklyPercent)}%`), el("small", "", "used"));
    line.append(pct);
    if (plan.weeklyResetsAt) {
      const due = countdown(plan.weeklyResetsAt);
      const reset = el("span", "muted", due === "reset due" ? "reset due" : `resets in ${due}`);
      reset.title = new Date(plan.weeklyResetsAt).toLocaleString();
      line.append(reset);
    }
    node.append(line);
    node.append(bar(plan.weeklyPercent, plan.weeklyPercent >= 90 ? "warning" : "primary"));
  }

  if (plan.tokensRemaining !== null) {
    const foot = el("div", "plan-foot");
    foot.append(
      el("span", "", `Extra tokens ${compactTokens(plan.tokensRemaining)} left`),
      el("span", "", plan.additionalPercent !== null ? `${Math.round(plan.additionalPercent)}% used` : ""),
    );
    node.append(foot);
  }

  const pushed = el("div", "plan-foot");
  pushed.append(
    el("span", "subtle", `pushed ${relative(plan.recordedAt)}`),
    el(
      "span",
      "subtle",
      plan.previousWeeklyPercent !== null && plan.weeklyPercent !== null
        ? `${plan.previousWeeklyPercent}% → ${plan.weeklyPercent}%`
        : "",
    ),
  );
  node.append(pushed);

  content.append(node);
}

function renderStats(data: MuseSummary): void {
  const stats = el("div", "stats");
  stats.append(
    stat("7 days", usd(data.spend.last7), `${compactTokens(data.tokens.last30)} tok/30d`),
    stat("30 days", usd(data.spend.last30), `${data.spend.activeDays} active`),
    stat(
      "Month pace",
      usd(data.spend.projectedMonth),
      `so far ${usd(data.spend.monthToDate)}`,
    ),
  );
  content.append(stats);
}

function renderBudget(data: MuseSummary): void {
  if (!state.budget) return;
  const used = data.spend.monthToDate;
  const pct = (used / state.budget) * 100;
  const tone = pct >= 100 ? "error" : pct >= 80 ? "warning" : "success";

  const right = el("span", "subtle", used > 0 && pct < 1 ? "<1%" : `${Math.round(pct)}%`);
  const node = card("Month budget", right);
  const line = el("div", "plan-line");
  line.append(
    el("span", "sub", `${usd(used)} of ${usd(state.budget)}`),
    el("span", "muted", pct >= 100 ? "over budget" : `${usd(Math.max(0, state.budget - used))} left`),
  );
  node.append(line, bar(pct, tone));
  content.append(node);
}

function renderChart(data: MuseSummary): void {
  const days = data.spend.days;
  const node = card("Daily spend", el("span", "subtle", `${days.length} days`));
  const max = Math.max(...days.map((day) => day.usd), 0);
  const bars = el("div", "bars");

  for (const day of days) {
    const wrap = el("div", "bar-wrap");
    const barNode = el("div", `bar-col${day.usd > 0 ? "" : " is-zero"}`);
    const height = max > 0 ? Math.max(3, (day.usd / max) * 100) : 3;
    barNode.style.height = `${height}%`;
    const isToday = day.day === days[days.length - 1]?.day;
    if (isToday) barNode.classList.add("is-today");
    wrap.title = `${shortDay(day.day)} · ${usd(day.usd)}`;
    wrap.append(barNode);
    bars.append(wrap);
  }

  const axis = el("div", "chart-axis");
  axis.append(
    el("span", "", days[0] ? shortDay(days[0].day) : ""),
    el("span", "", max > 0 ? `peak ${usd(max)}` : ""),
    el("span", "", days[days.length - 1] ? "today" : ""),
  );

  node.append(bars, axis);
  content.append(node);
}

function renderModels(data: MuseSummary): void {
  const node = card("Models", el("span", "subtle", "30 days"));
  if (data.models.length === 0) {
    node.append(el("div", "empty", "No Muse Code requests yet."));
    content.append(node);
    return;
  }
  const rows = el("div", "rows");
  for (const model of data.models) {
    const row = el("div", "row");
    const name = el("span", "name mono", model.model.replace(/^muse-/, ""));
    name.title = model.model;
    const val = el("span", "val");
    val.textContent = `${compactTokens(model.tokens30)} tok`;
    if (model.requests30) val.textContent += ` · ${model.requests30} req`;
    if (model.tokensToday > 0) val.classList.add("today");
    row.append(name, val);
    rows.append(row);
  }
  node.append(rows);
  content.append(node);
}

function renderMessage(title: string, body: string, tone: "muted" | "warn" = "muted"): void {
  const node = el("div", `notice ${tone}`);
  node.append(el("div", "notice-title", title), el("div", "notice-body", body));
  content.append(node);
}

/* ---------- data ---------- */

function errorText(payload: Exclude<MuseResponse, { ok: true }>): string {
  const error = payload.error;
  if (error.candidates && error.candidates.length > 0) {
    return `${error.message}\nLooked in:\n${error.candidates.map((path) => `• ${path}`).join("\n")}`;
  }
  return error.message;
}

async function fetchSummary(): Promise<void> {
  const generation = ++fetchGeneration;
  loading = true;
  refreshButton.classList.add("spinning");

  try {
    const query: Record<string, string> = { days: "14" };
    if (state.dbPath) query.path = state.dbPath;
    const result = await host.serviceRequest({ method: "GET", path: "/summary", query });
    if (generation !== fetchGeneration) return;

    let payload: MuseResponse;
    try {
      payload = JSON.parse(result.body) as MuseResponse;
    } catch {
      throw new Error(`The service answered ${result.status} with something that is not JSON.`);
    }

    content.replaceChildren();
    if (!payload.ok) {
      lastSummary = null;
      if (payload.error.code === "DB_MISSING") {
        renderMessage("Tracker database not found", errorText(payload), "warn");
        openSettings(true);
      } else {
        renderMessage("Cannot read Muse data", errorText(payload), "warn");
      }
      statusNote = "Not connected";
      return;
    }

    lastSummary = payload.data;
    lastUpdated = Date.now();
    statusNote = null;
    renderAll(payload.data);
    updateStatusLine();
  } catch (error) {
    if (generation !== fetchGeneration) return;
    content.replaceChildren();
    lastSummary = null;
    const code = error instanceof HostRequestError ? error.code : "";
    const message = error instanceof Error ? error.message : String(error);
    if (code === "NO_SERVICE") {
      renderMessage(
        "Service not running",
        "Approve the Muse Spend service in Settings → Extensions, then reload this panel.",
        "warn",
      );
    } else {
      renderMessage("Muse spend unavailable", message, "warn");
    }
    statusNote = code === "NO_SERVICE" ? "Service not running" : "Offline";
  } finally {
    if (generation === fetchGeneration) {
      loading = false;
      refreshButton.classList.remove("spinning");
      updateStatusLine();
    }
  }
}

function renderAll(data: MuseSummary): void {
  renderHero(data);
  renderPlan(data);
  renderStats(data);
  renderBudget(data);
  renderChart(data);
  renderModels(data);
}

function updateStatusLine(): void {
  if (loading) {
    statusLine.textContent = "Refreshing…";
    return;
  }
  if (statusNote) {
    statusLine.textContent = statusNote;
    return;
  }
  statusLine.textContent = lastUpdated ? `Updated ${relative(lastUpdated)}` : "Waiting for data";
}

/* ---------- settings ---------- */

function openSettings(open = true): void {
  settingsOpen = open;
  settingsRoot.classList.toggle("open", open);
  if (open) mountSettings();
}

function mountSettings(): void {
  if (settingsHandles.length > 0) return;
  settingsRoot.replaceChildren();

  const dbField = el("div");
  const budgetField = el("div");
  const urlField = el("div");
  const actions = el("div", "settings-row");
  const hint = el("div", "subtle settings-hint", "Leave the path empty to auto-detect the tracker database.");

  let dbDraft = state.dbPath;
  let budgetDraft = state.budget ? String(state.budget) : "";
  let urlDraft = state.trackerUrl;

  const db = mountTextField(dbField, {
    label: "Tracker database",
    value: dbDraft,
    placeholder: "/DATA/AppData/ai-usage-tracker/data/tracker.db",
    mono: true,
    onChange: (value) => {
      dbDraft = value;
    },
  });

  const budget = mountTextField(budgetField, {
    label: "Monthly budget (USD)",
    value: budgetDraft,
    placeholder: "0",
    helper: "Optional. Shows a progress bar for the current month.",
    onChange: (value) => {
      budgetDraft = value;
    },
  });

  const url = mountTextField(urlField, {
    label: "Tracker address",
    value: urlDraft,
    placeholder: DEFAULT_TRACKER,
    onChange: (value) => {
      urlDraft = value;
    },
  });

  const save = mountButton(actions, {
    label: "Save",
    variant: "secondary",
    size: "sm",
    onClick: () => {
      state.dbPath = dbDraft.trim();
      state.budget = numberOrZero(budgetDraft);
      state.trackerUrl = urlDraft.trim() || DEFAULT_TRACKER;
      void host.storage.set("settings", { ...state });
      openSettings(false);
      void fetchSummary();
    },
  });

  settingsHandles = [db, budget, url, save];
  settingsRoot.append(dbField, budgetField, urlField, hint, actions);
}

/* ---------- wiring ---------- */

refreshButton.addEventListener("click", () => void fetchSummary());

gearButton.addEventListener("click", () => openSettings(!settingsOpen));

openTrackerButton.addEventListener("click", () => {
  const url = state.trackerUrl || DEFAULT_TRACKER;
  void host.openUrl(url).catch(() => {
    void host.toast({ kind: "error", message: `Cannot open ${url}` });
  });
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && lastUpdated && Date.now() - lastUpdated > AUTO_REFRESH_MS) {
    void fetchSummary();
  }
});

host.onReady((ctx) => {
  applyHostReady(ctx, document.documentElement);
  if (mounted) return;
  mounted = true;

  void (async () => {
    const stored = (await host.storage.get("settings")) as Partial<Stored> | undefined;
    if (stored) {
      state.dbPath = typeof stored.dbPath === "string" ? stored.dbPath : "";
      state.budget = typeof stored.budget === "number" ? stored.budget : 0;
      state.trackerUrl =
        typeof stored.trackerUrl === "string" && stored.trackerUrl ? stored.trackerUrl : DEFAULT_TRACKER;
    }
    await fetchSummary();
  })();

  window.setInterval(() => {
    updateStatusLine();
    if (document.visibilityState === "visible" && !loading) void fetchSummary();
  }, AUTO_REFRESH_MS);
});

window.setInterval(updateStatusLine, 30_000);
