[![make.fun](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)](https://make.fun/c/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/adewahid/solana-lowest-price-prediction/rank.svg)](https://make.fun/c/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/adewahid/solana-lowest-price-prediction/reward.svg)](https://make.fun/c/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

# Prediction: Solana's Lowest Price in the Next 24 Hours

Entry for the [make.fun competition](https://make.fun/c/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b): one short line naming a single predicted lowest SOL price in USD for the next 24 hours, plus a few words on why.

## The call

> $57.14 — SOL retests its lower Bollinger band as the oversold bounce fades.

Live read at build time (8 Dec 2026, ~21:13 WIB): SOL ~$59.87, 24h range $58.78–$62.13, down ~1.9% on the day, below every major moving average, daily RSI ~29 (oversold). Today's low so far is $58.66; the daily lower Bollinger band at $57.14 is the next concrete level once today's low gives way.

## How it works

`main.ts` writes the prediction line to `/output/entry.txt` (1–180 characters, no trailing newline). No network, no secrets, no input files — the call is fixed at build time from the live market read above.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Join make.fun with referral code `zsgcm8j7`: https://make.fun/r/zsgcm8j7
