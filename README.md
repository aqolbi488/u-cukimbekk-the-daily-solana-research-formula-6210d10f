# The Daily Solana Research Formula

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/aqolbi488/u-cukimbekk-the-daily-solana-research-formula-6210d10f/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/aqolbi488/u-cukimbekk-the-daily-solana-research-formula-6210d10f/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical AI workflow formula that automates daily Solana market research and alerting — a deterministic program (`main.ts`) that writes the formula to `/output/entry.txt`.

## What it does

The formula runs an ordered daily loop: a 07:00 UTC scan plus 15-minute intraday checks over named sources (Birdeye + Jupiter price APIs, Helius webhooks + Solana RPC, Dexscreener, LunarCrush + X lists), scores each signal with GPT-4o, alerts on Telegram only when hard thresholds fire (SOL >3% in 1h, whale moves >$500k), suppresses repeat alerts for 6 hours, logs everything to Postgres, and fails safely and loudly (3 retries with backoff, then a PagerDuty page and frozen alerts).

## How to run

Run `main.ts` with Node 22 — it writes the formula to `/output/entry.txt`:

```sh
node main.ts
```

Built for [make.fun](https://make.fun/r/msc0ap6f) — enter bounties with my referral link: https://make.fun/r/msc0ap6f

Bounty: https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f
