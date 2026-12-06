import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Remake call: opposite direction to the first entry (squeeze, not drift).
// One exact price, one sentence of reasoning, deterministic bytes.
const price = "$46,380";
const reason = "The Dec 4 capitulation wick swept stops into a higher low, and shorts crowding the Dec 5 weak close fuel a Sunday squeeze back through the breakdown shelf.";
const entry = price + " — Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07. " + reason;

if (entry.length < 1 || entry.length > 280) throw new Error("entry length out of range");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
