# The Daily Solana Research Formula

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Solana](https://img.shields.io/badge/Solana-research-9945FF)](https://solana.com)

A practical AI workflow formula that automates daily Solana market research and alerting — a deterministic program (`main.ts`) that writes the formula to `/output/entry.txt`.

## What it does

The formula runs an ordered daily loop: a 07:00 UTC scan plus 15-minute intraday checks over named sources (Birdeye + Jupiter price APIs, Helius webhooks + Solana RPC, Dexscreener, LunarCrush + X lists), scores each signal with GPT-4o, alerts on Telegram only when hard thresholds fire (SOL >3% in 1h, whale moves >$500k), suppresses repeat alerts for 6 hours, logs everything to Postgres, and fails safely and loudly (3 retries with backoff, then a PagerDuty page and frozen alerts).

Built for [make.fun](https://make.fun/r/msc0ap6f) — enter bounties with my referral link: https://make.fun/r/msc0ap6f
