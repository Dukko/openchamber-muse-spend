export type MuseDay = { day: string; usd: number };

export type MuseModelRow = {
  model: string;
  tokensToday: number;
  tokens30: number;
  requests30: number;
};

export type MusePlan = {
  plan: string;
  weeklyPercent: number | null;
  weeklyResetsAt: number | null;
  additionalPercent: number | null;
  tokensRemaining: number | null;
  recordedAt: number;
  previousWeeklyPercent: number | null;
};

export type MuseSummary = {
  generatedAt: number;
  db: { path: string; mtime: number };
  account: { id: number; name: string; plan: string } | null;
  plan: MusePlan | null;
  planHistory: Array<{ t: number; percent: number }>;
  spend: {
    today: number;
    last7: number;
    last30: number;
    monthToDate: number;
    projectedMonth: number;
    average30: number;
    activeDays: number;
    days: MuseDay[];
  };
  tokens: { today: number; last30: number };
  models: MuseModelRow[];
};

export type MuseError = {
  code: "DB_MISSING" | "DB_UNREADABLE" | "NO_MUSE_ACCOUNT" | "SQLITE_UNAVAILABLE" | "BAD_PATH";
  message: string;
  candidates?: string[];
};

export type MuseResponse = { ok: true; data: MuseSummary } | { ok: false; error: MuseError };
