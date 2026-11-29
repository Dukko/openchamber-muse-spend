# Muse Spend for OpenChamber

[![CI](https://github.com/Dukko/openchamber-muse-spend/actions/workflows/ci.yml/badge.svg)](https://github.com/Dukko/openchamber-muse-spend/actions/workflows/ci.yml) [![Release](https://img.shields.io/github/v/release/Dukko/openchamber-muse-spend)](https://github.com/Dukko/openchamber-muse-spend/releases)

A rail panel and Work Status section for what your Muse models cost and how much of your Muse plan is left, read from your
[AI Usage Tracker](https://github.com/Dukko/ai-usage-tracker) database on the same machine.

![Muse Spend panel, dark theme](docs/panel-dark.png)

## What it shows

- **Today's spend** on `muse-*` models, with the last 14 days as bars.
- **7-day and 30-day totals**, active days, and a month-to-date pace forecast.
- **Weekly limit** from Muse's own usage pushes: percent used, reset countdown, extra tokens left, and when Muse last pushed.
- **Per-model totals** for the last 30 days, in tokens and requests.
- **Optional monthly budget** with a progress bar and what's left.
- A compact **Muse** section in Work Status with today's spend and the weekly limit.

Read-only: the extension never writes to the tracker database and never talks to Muse.

![Muse Spend panel, light theme](docs/panel-light.png)

## Requirements

- OpenChamber 2.8 or newer, on web or desktop (VS Code loads no extensions).
- A local [AI Usage Tracker](https://github.com/Dukko/ai-usage-tracker) with a **Muse** account and/or a **Muse Code (via proxy)**
  account. The Muse card reads `muse_snapshots`; spend reads `daily_cost` and `daily_usage`.
- Node 22.5 or newer on the OpenChamber server, for `node:sqlite` in the extension's local service.

## Install

1. In OpenChamber, open **Settings → Extensions**.
2. Paste this repository's URL and choose **Add**:

   ```
   https://github.com/Dukko/openchamber-muse-spend
   ```

   A folder install works too: point it at a checkout of this repository.
3. Approve the **local service** line. The service opens the tracker database read-only and answers the panel over loopback.
   Nothing leaves the machine.
4. Open **Muse Spend** on the rail. If it can't find the database, the settings pane opens and asks for the path.

To update, raise `version` and push; OpenChamber checks git installs on its own.

## Where it reads

The service opens the tracker's SQLite file read-only and uses four tables: `accounts`, `daily_cost`, `daily_usage`, `muse_snapshots`.
Days are UTC, matching the tracker.

Auto-detected paths, first match wins:

| Path | Setup |
| --- | --- |
| `/data/tracker.db` | Docker with `TRACKER_DATA_DIR=/data` |
| `~/.local/share/ai-usage-tracker/data/tracker.db` | Linux user checkout |
| `~/ai-usage-tracker/data/tracker.db` | checkout in your home folder |
| `/DATA/AppData/ai-usage-tracker/data/tracker.db` | custom `AppData` layout |

Anything else: set **Tracker database** in the panel's settings. Empty means auto-detect.

Note the tracker's own caveat: rows for subscription-key traffic through the proxy count as usage, not billed spend.

## Settings

Click the gear in the panel footer.

| Field | |
| --- | --- |
| Tracker database | Absolute path to `tracker.db`. Empty means auto-detect. |
| Monthly budget (USD) | Optional. Adds the budget card. |
| Tracker address | What the **Tracker** link opens. Default `http://127.0.0.1:8780`. |

Settings live in OpenChamber's extension storage and survive reloads and updates.

## Why a local service

OpenChamber pages run sandboxed and cannot open a local SQLite file. The extension ships a small service that runs under the
server's Node, opens the database with `node:sqlite` in read-only mode, and exposes two routes on `127.0.0.1`:
`GET /health` and `GET /summary?days=14&path=…`. It requires the bearer token OpenChamber passes in `OPENCHAMBER_SERVICE_TOKEN`.

The service runs with your user's access, which is why OpenChamber asks before starting it. The code is `src/service/main.ts` and
the built `service/main.js`; there is no other process and no outbound network call.

## Development

```sh
bun install
bun run build      # panel/main.js, status/main.js, service/main.js
bun run typecheck
bun run check      # OpenChamber's package validator
```

OpenChamber does not build extensions when installing, so the bundled `.js` files are committed. Source layout:

```
src/panel    rail panel
src/status   Work Status section
src/service  local SQLite reader
src/shared   types and formatting
```

CI builds the bundles and fails if they differ from what is committed.

## License

MIT. Not affiliated with Meta or Muse.
