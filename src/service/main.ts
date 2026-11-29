import http from "node:http";
import { homedir } from "node:os";
import { join } from "node:path";
import { statSync } from "node:fs";
import type { DatabaseSync as Database } from "node:sqlite";
import type { MuseDay, MuseModelRow, MuseResponse, MuseSummary } from "../shared/types";

const PORT = Number(process.env.OPENCHAMBER_SERVICE_PORT || 0);
const TOKEN = process.env.OPENCHAMBER_SERVICE_TOKEN || "";

const CANDIDATES = [
  "/data/tracker.db",
  join(homedir(), ".local/share/ai-usage-tracker/data/tracker.db"),
  join(homedir(), "ai-usage-tracker/data/tracker.db"),
  "/DATA/AppData/ai-usage-tracker/data/tracker.db",
  join(homedir(), "AppData/ai-usage-tracker/data/tracker.db"),
];

const DAY_MS = 86_400_000;
const HISTORY_DAYS = 14;

let loadError: string | null = null;
let DatabaseCtor: (new (path: string, options?: { readOnly?: boolean }) => Database) | null = null;

try {
  const sqlite = await import("node:sqlite");
  DatabaseCtor = (sqlite as unknown as { DatabaseSync: typeof DatabaseCtor }).DatabaseSync;
} catch (error) {
  loadError = error instanceof Error ? error.message : String(error);
}

const utcDay = (offset = 0): string => new Date(Date.now() + offset * DAY_MS).toISOString().slice(0, 10);

function resolvePath(requested: string | null): { path: string | null; candidates: string[] } {
  if (requested && requested.trim()) {
    const value = requested.trim();
    if (!value.endsWith(".db")) return { path: null, candidates: [] };
    try {
      if (statSync(value).isFile()) return { path: value, candidates: [] };
    } catch {
      // explicit path is wrong: report it instead of silently using another file
      return { path: null, candidates: [value, ...CANDIDATES] };
    }
  }
  for (const candidate of CANDIDATES) {
    try {
      if (statSync(candidate).isFile()) return { path: candidate, candidates: [] };
    } catch {
      // next
    }
  }
  return { path: null, candidates: CANDIDATES };
}

function openReadOnly(path: string): Database {
  if (!DatabaseCtor) throw new Error(loadError || "node:sqlite is unavailable");
  return new DatabaseCtor(path, { readOnly: true });
}

type AccountRow = { id: number; name: string; plan: string };
type CostRow = { day: string; usd: number };
type UsageRow = {
  day: string;
  model: string;
  input: number;
  output: number;
  cache_read: number;
  cache_write: number;
  requests: number;
};
type SnapshotRow = {
  recorded_at: number;
  plan: string;
  weekly_percent: number | null;
  weekly_resets_at: number | null;
  additional_percent: number | null;
  additional_tokens_remaining: number | null;
};

const tokens = (row: UsageRow): number =>
  (row.input || 0) + (row.output || 0) + (row.cache_read || 0) + (row.cache_write || 0);

function summarize(path: string, requestedDays: number): MuseResponse {
  const db = openReadOnly(path);
  try {
    const account = db
      .prepare("SELECT id, name, plan FROM accounts WHERE provider = 'muse' ORDER BY id LIMIT 1")
      .get() as AccountRow | undefined;
    const spendAccount = db
      .prepare("SELECT id, name, plan FROM accounts WHERE provider = 'muse-code' ORDER BY id LIMIT 1")
      .get() as AccountRow | undefined;

    if (!account && !spendAccount) {
      return {
        ok: false,
        error: {
          code: "NO_MUSE_ACCOUNT",
          message: "The tracker database has no Muse or Muse Code account yet.",
        },
      };
    }

    const costs: CostRow[] = spendAccount
      ? (db.prepare("SELECT day, usd FROM daily_cost WHERE account_id = ? ORDER BY day").all(spendAccount.id) as CostRow[])
      : [];
    const usage: UsageRow[] = spendAccount
      ? (db
          .prepare(
            "SELECT day, model, input, output, cache_read, cache_write, requests FROM daily_usage WHERE account_id = ? ORDER BY day",
          )
          .all(spendAccount.id) as UsageRow[])
      : [];

    const snapshots: SnapshotRow[] = account
      ? (db
          .prepare(
            `SELECT recorded_at, plan, weekly_percent, weekly_resets_at, additional_percent, additional_tokens_remaining
             FROM muse_snapshots WHERE account_id = ? ORDER BY recorded_at DESC LIMIT 200`,
          )
          .all(account.id) as SnapshotRow[])
      : [];

    const costByDay = new Map<string, number>();
    for (const row of costs) costByDay.set(row.day, (costByDay.get(row.day) || 0) + (row.usd || 0));

    const today = utcDay();
    const window: MuseDay[] = [];
    for (let i = requestedDays - 1; i >= 0; i -= 1) {
      const day = utcDay(-i);
      window.push({ day, usd: costByDay.get(day) || 0 });
    }

    const sum = (fromDay: string): number => {
      let total = 0;
      for (const [day, usd] of costByDay) if (day >= fromDay) total += usd;
      return total;
    };

    const last7 = sum(utcDay(-6));
    const last30 = sum(utcDay(-29));
    const monthToDate = sum(`${today.slice(0, 8)}01`);

    const now = new Date();
    const dayOfMonth = now.getUTCDate();
    const daysInMonth = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 0)).getUTCDate();
    const projectedMonth = dayOfMonth > 0 ? (monthToDate / dayOfMonth) * daysInMonth : monthToDate;

    const activeDays = costs.filter((row) => (row.usd || 0) > 0).length;

    const models = new Map<string, MuseModelRow>();
    for (const row of usage) {
      if (!row.model.startsWith("muse-")) continue;
      const entry = models.get(row.model) || {
        model: row.model,
        tokensToday: 0,
        tokens30: 0,
        requests30: 0,
      };
      if (row.day === today) entry.tokensToday += tokens(row);
      if (row.day >= utcDay(-29)) {
        entry.tokens30 += tokens(row);
        entry.requests30 += row.requests || 0;
      }
      models.set(row.model, entry);
    }

    let tokensToday = 0;
    let tokens30 = 0;
    for (const row of usage) {
      if (!row.model.startsWith("muse-")) continue;
      if (row.day === today) tokensToday += tokens(row);
      if (row.day >= utcDay(-29)) tokens30 += tokens(row);
    }

    const latest = snapshots[0];
    const previous = snapshots.find(
      (row) => latest && row.weekly_percent !== latest.weekly_percent,
    );

    const plan = latest
      ? {
          plan: latest.plan || account?.plan || "",
          weeklyPercent: latest.weekly_percent,
          weeklyResetsAt: latest.weekly_resets_at ? latest.weekly_resets_at * 1000 : null,
          additionalPercent: latest.additional_percent,
          tokensRemaining: latest.additional_tokens_remaining,
          recordedAt: latest.recorded_at * 1000,
          previousWeeklyPercent: previous?.weekly_percent ?? null,
        }
      : null;

    const planHistory = snapshots
      .slice(0, 120)
      .reverse()
      .filter((row) => row.weekly_percent !== null)
      .map((row) => ({ t: row.recorded_at * 1000, percent: row.weekly_percent as number }));

    const summary: MuseSummary = {
      generatedAt: Date.now(),
      db: { path, mtime: statSync(path).mtimeMs },
      account: account ? { id: account.id, name: account.name, plan: account.plan } : null,
      plan,
      planHistory,
      spend: {
        today: costByDay.get(today) || 0,
        last7,
        last30,
        monthToDate,
        projectedMonth,
        average30: last30 / 30,
        activeDays,
        days: window,
      },
      tokens: { today: tokensToday, last30: tokens30 },
      models: [...models.values()].sort((a, b) => b.tokens30 - a.tokens30),
    };

    return { ok: true, data: summary };
  } finally {
    db.close();
  }
}

function json(response: http.ServerResponse, status: number, body: unknown): void {
  const payload = JSON.stringify(body);
  response.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  });
  response.end(payload);
}

const server = http.createServer((request, response) => {
  if (request.headers.authorization !== `Bearer ${TOKEN}`) {
    json(response, 401, { ok: false, error: { code: "BAD_PATH", message: "unauthorized" } });
    return;
  }

  const url = new URL(request.url || "/", "http://127.0.0.1");

  if (url.pathname === "/health") {
    json(response, 200, { ok: true });
    return;
  }

  if (url.pathname !== "/summary") {
    json(response, 404, { ok: false, error: { code: "BAD_PATH", message: "not found" } });
    return;
  }

  if (!DatabaseCtor) {
    json(response, 200, {
      ok: false,
      error: { code: "SQLITE_UNAVAILABLE", message: `This Node has no node:sqlite (${loadError || "unknown"})` },
    });
    return;
  }

  const resolved = resolvePath(url.searchParams.get("path"));
  if (!resolved.path) {
    json(response, 200, {
      ok: false,
      error: {
        code: "DB_MISSING",
        message: "No tracker database found. Set its path in the panel.",
        candidates: resolved.candidates,
      },
    });
    return;
  }

  const days = Math.min(60, Math.max(7, Number(url.searchParams.get("days")) || HISTORY_DAYS));

  try {
    json(response, 200, summarize(resolved.path, days));
  } catch (error) {
    json(response, 200, {
      ok: false,
      error: {
        code: "DB_UNREADABLE",
        message: error instanceof Error ? error.message : String(error),
      },
    });
  }
});

server.listen(PORT, "127.0.0.1", () => {
  process.stdout.write(`muse-spend service on 127.0.0.1:${PORT}\n`);
});
