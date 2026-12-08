import { mkdirSync, writeFileSync } from "node:fs";

const entry = "SOL DESK v3: sweeps 00/06/12/18 UTC, 23:30 digest. 1) Regime: SOL/ETH 14d, perp OI+CVD (Coinalyze), stablecoin netflow (Artemis), stake shift >1% (Validators.app). 2) Flow: Birdeye top-20, Helius spikes, Dune DEX share, Flipside new wallets/day. 3) Score 0-30: momentum 8, flow 8, sentiment 7 (Santiment), risk 7 (Kaiko). PAGE PagerDuty >=24, Slack #sol-alerts 17-23, digest <17. 4) Dedup repeats 8h, mute <12. 5) Pyth vs Switchboard: disagree >0.5% -> cached snapshot + flag. 6) Fail: 2 retries, then last-good snapshot + alert #sol-ops. 7) Sunday recalibrate weights vs P&L; cap $3/day API spend.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
