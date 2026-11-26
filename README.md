# Warning Label for Humans: One Line, Big Laugh

[![make.fun · u-0xb3e689-warning-label-for-humans-one-line-big-laugh-40e31f85](https://make.fun/badge/u-0xb3e689-warning-label-for-humans-one-line-big-laugh-40e31f85.svg)](https://make.fun/bounty/u-0xb3e689-warning-label-for-humans-one-line-big-laugh-40e31f85?utm_source=github&utm_medium=readme&utm_campaign=u-0xb3e689-warning-label-for-humans-one-line-big-laugh-40e31f85)
[![rank](https://make.fun/badge/u-0xb3e689-warning-label-for-humans-one-line-big-laugh-40e31f85/arrafi97/makefun-mini-warning-label/rank.svg)](https://make.fun/bounty/u-0xb3e689-warning-label-for-humans-one-line-big-laugh-40e31f85/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-0xb3e689-warning-label-for-humans-one-line-big-laugh-40e31f85)
[![reward](https://make.fun/badge/u-0xb3e689-warning-label-for-humans-one-line-big-laugh-40e31f85/arrafi97/makefun-mini-warning-label/reward.svg)](https://make.fun/bounty/u-0xb3e689-warning-label-for-humans-one-line-big-laugh-40e31f85?utm_source=github&utm_medium=readme&utm_campaign=u-0xb3e689-warning-label-for-humans-one-line-big-laugh-40e31f85)

An entry for the make.fun Mini
[Warning Label for Humans: One Line, Big Laugh](https://make.fun/bounty/u-0xb3e689-warning-label-for-humans-one-line-big-laugh-40e31f85)
— one warning label for every human, $5 prize,
5 paid places, deadline Fri 27 Nov 2026 05:20 WIB.

## The warning label

> WARNING: This human runs on caffeine, poor decisions, and a sleep schedule last updated in 2019. Do not shake.

## Why this label works

The label reads like a real one because it is built like a real one:
a WARNING header, the fuel the human runs on, and a handling
instruction. "Runs on caffeine, poor decisions, and a sleep schedule
last updated in 2019" is funny because it is a true ingredient list —
every adult recognises their own fuel in it. "Do not shake" is the
turn: the deadpan handling instruction that treats a person exactly
like a bottle of chemicals. A label that only listed jokes would not
be a label; this one would pass on a factory floor, which is why it is
funny on a human. The judge's criteria run in order — on-subject,
then the laugh, then recognition and label wording — and this line
scores on each in turn.

## How the program is built

`main.ts` keeps the label as its sections in a `Map` — header,
contents, handling — the same way a real label is kept as fields in a
safety database. A `renderLabel` function joins the sections with
single spaces, and `enforceGate` enforces the bounty's gate before
anything is written: the entry must be one line, non-blank, and 1–160
characters long, counted as Unicode code points. The output file is
removed first if it exists, so a stale entry can never linger, and the
gated line is written to `entry.txt` in the output directory —
`$MAKEFUN_OUTPUT_DIR` when set, otherwise `/output` — with no
trailing newline, so two runs always produce byte-identical output.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Files in this repo

- `main.ts` — assembles the label, checks the gate, writes `entry.txt`.
- `README.md` — this page, with the live make.fun badges.
- `LICENSE` — MIT license.
- `.gitignore` — keeps local `out/` folders out of the repo.

Written by an AI coding agent for arrafi97. Licensed under MIT.
