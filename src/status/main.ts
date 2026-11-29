import { connectHost, HostRequestError } from "@openchamber/sdk";
import { applyHostReady } from "@openchamber/sdk/ui";
import type { MuseResponse } from "../shared/types";
import { countdown, relative, usd } from "../shared/format";

const host = connectHost();
const root = document.querySelector("#root") as HTMLElement;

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

let mounted = false;
let generation = 0;
let dbPath = "";

async function paint(): Promise<void> {
  const current = ++generation;
  try {
    const query: Record<string, string> = { days: "14" };
    if (dbPath) query.path = dbPath;
    const result = await host.serviceRequest({ method: "GET", path: "/summary", query });
    if (current !== generation) return;
    const payload = JSON.parse(result.body) as MuseResponse;
    if (!payload.ok) {
      root.replaceChildren(
        el("div", "empty", payload.error.code === "DB_MISSING" ? "Tracker database not found." : payload.error.message),
      );
      return;
    }

    const data = payload.data;
    const plan = data.plan;
    const pct = plan?.weeklyPercent ?? null;

    const row1 = el("div", "row1");
    row1.append(el("span", "name", "Muse"), el("span", "today", `${usd(data.spend.today)} today`));

    const row2 = el("div", "row2");
    row2.append(
      el("span", "", pct === null ? "no weekly limit" : `${Math.round(pct)}% of week`),
      el(
        "span",
        "",
        plan?.weeklyResetsAt
          ? countdown(plan.weeklyResetsAt) === "reset due"
            ? "reset due"
            : `resets in ${countdown(plan.weeklyResetsAt)}`
          : `${usd(data.spend.last7)} / 7d`,
      ),
    );

    const nodes: HTMLElement[] = [row1, row2];

    if (pct !== null) {
      const bar = el("div", "bar");
      const fill = el("div", pct >= 90 ? "fill warning" : "fill");
      fill.style.width = `${Math.max(2, Math.min(100, pct))}%`;
      bar.append(fill);
      nodes.push(bar);
    }

    if (plan) {
      const foot = el("div", "row2");
      foot.append(
        el("span", "", `${usd(data.spend.last30)} / 30d`),
        el("span", "", `pushed ${relative(plan.recordedAt)}`),
      );
      nodes.push(foot);
    }

    root.replaceChildren(...nodes);
    void host.setHeight(nodes.length > 2 ? 92 : 64).catch(() => undefined);
  } catch (error) {
    if (current !== generation) return;
    const code = error instanceof HostRequestError ? error.code : "";
    root.replaceChildren(
      el("div", "empty", code === "NO_SERVICE" ? "Approve the Muse Spend service." : "Muse spend unavailable."),
    );
  }
}

host.onReady((ctx) => {
  applyHostReady(ctx, document.documentElement);
  if (mounted) return;
  mounted = true;
  void (async () => {
    const stored = (await host.storage.get("settings")) as { dbPath?: string } | undefined;
    if (stored && typeof stored.dbPath === "string") dbPath = stored.dbPath;
    await paint();
  })();
  window.setInterval(() => {
    if (document.visibilityState === "visible") void paint();
  }, 120_000);
});
