// Prediction: Solana's Lowest Price in the Next 24 Hours
// make.fun competition: u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b
// The program writes one short line to /output/entry.txt: a single predicted
// lowest SOL price in USD for the next 24 hours, followed by a few words on why.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters.

import { mkdirSync, writeFileSync } from "node:fs";

// Live market read, 8 Dec 2026 ~21:13 WIB: SOL ~$59.87 (CoinGecko),
// 24h range $58.78-$62.13, down ~1.9% on the day, below every major moving
// average, daily RSI ~29 (oversold), 50-day below the 200-day (death cross).
// Today's low so far is $58.66; the daily lower Bollinger band sits at
// $57.14 — the next concrete level once today's low gives way, and the
// weekly lower band ($52.58) is too far for a 24-hour call to earn.
// The call is bold (below today's low) but anchored to a real level:
// RSI ~29 says oversold, yet price still sits below every major moving
// average, so the bounce is fading rather than reversing — the band
// retest, not a recovery, is the likeliest 24-hour low.
const ENTRY =
  "$57.14 — SOL slips to its lower Bollinger band as the oversold bounce fades.";

// Refuse to write an entry the sealed scorer would reject: it must be
// 1-180 characters of real text, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  throw new Error(`Entry fails the gate: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
