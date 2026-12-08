[![make.fun · u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/calonrajaofficial/ai-shorts-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/calonrajaofficial/ai-shorts-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

# AI Shorts Formula — Lock Hook, Caption & Retention

An entry for the make.fun bounty
[Best AI Shorts Formula — Lock Hook, Caption & Retention](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703).

A 279-character formula for making AI Shorts of 60 seconds or under that
another creator can rerun tomorrow: one hook template for the first two
seconds, one caption system, one second-by-second retention beat map, and
one tool chain, applied beat by beat to the example Short "I Let My AI
Farm a Testnet While I Slept".

## How to run

```sh
node main.ts
```

It writes the formula to `/output/entry.txt` (279 characters, inside the
1–280 gate) and prints its length. No dependencies, runs on Node 22.
Run it twice and the output is byte-identical.

## How the formula works

The formula locks three things, and the same three locks carry from one
Short to the next in a series. The hook covers the first two seconds: the
opening frame is a phone alarm at 06:00 with the balance jumping from $12
to $47, the first spoken line is "AI farmed all night", and the open loop
it plants is "What broke?" Captions run word by word in bold, placed low,
with money and time highlighted in yellow, because those are the numbers
the viewer came to check. The retention beat map runs 30 seconds: at 3s
the agent's 02:00 swap, at 9s its 03:30 stake, at 15s its 05:00 claim, at
20s the one thing that went wrong (gas ate the profit), at 25s the balance
now, and at 28s "Fix it tomorrow?" loops the viewer back to the start. The
tool chain is CapCut for captions and cutting, ElevenLabs voice at 1x
speed, 9:16 vertical, and a cut every 2 seconds.

## Files

main.ts holds the formula as a constant, checks it stays within 1-280
characters, and writes it to /output/entry.txt. LICENSE is MIT.
.makefun/owner.json holds the payout wallet for this entry.
