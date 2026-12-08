import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "1. 07:00 UTC scan, 15-min checks: Birdeye + Jupiter APIs track SOL price/volume; Helius webhooks + Solana RPC watch whale wallets, new pools, big transfers; Dexscreener flags new pairs; LunarCrush + X lists gauge sentiment. " +
  "2. GPT-4o scores each signal 0-100; keep >=70 with volume >2x 24h median. " +
  "3. Telegram alert when SOL moves >3% in 1h or a whale moves >$500k; suppress repeats 6h unless price moves another 2%. " +
  "4. Log to Postgres; 23:00 UTC summary ranks top 5. " +
  "5. 429 backoff, cap GPT-4o 200 calls/day; retry failed calls 3x; on 3rd failure page PagerDuty, freeze alerts, mark data stale.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
