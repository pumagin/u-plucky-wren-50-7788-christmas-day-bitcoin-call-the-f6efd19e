// Christmas Day Bitcoin Call — entry writer (program/v1, Node 22+).
// Writes one English BTC analysis ending with a Christmas Day 2026 price
// call to <output>/entry.txt. No dependencies, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = process.cwd();

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env === undefined || env === "") return join(ROOT, "out");
  if (env.startsWith("/")) return env;
  return resolve(ROOT, env);
}

const ENTRY =
  "Bitcoin trades at $47,165 (7 Dec 2026, 03:54 UTC, CoinGecko), up 6.95% in a day after sitting near $43,100-$43,500 in early December — a roughly 9% surge into thin year-end trading. The move itself is the case for more: a vertical break from a multi-day base, with 18 days to Christmas Day and holiday liquidity too thin to absorb large flows smoothly. Momentum favours continuation, but speed is the risk: a 9% run leaves little nearby support, and thin desks cannot absorb an exit rush. The call assumes no sharp reversal in spot ETF flows or macro liquidity and no year-end de-risking wave. Call: $52,000 on Christmas Day 2026, range $46,000-$56,000, confidence 55%. Wrong if BTC closes below $44,000, which would break the base and mark the move a squeeze, not a trend.";

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
