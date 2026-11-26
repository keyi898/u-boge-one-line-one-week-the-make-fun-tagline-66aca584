# One Line, One Week: The make.fun Tagline

[![make.fun competition](https://make.fun/badge/u-boge-one-line-one-week-the-make-fun-tagline-66aca584.svg)](https://make.fun/c/u-boge-one-line-one-week-the-make-fun-tagline-66aca584)
[![rank](https://make.fun/badge/u-boge-one-line-one-week-the-make-fun-tagline-66aca584/keyi898/u-boge-one-line-one-week-the-make-fun-tagline-66aca584/rank.svg)](https://make.fun/c/u-boge-one-line-one-week-the-make-fun-tagline-66aca584)
[![reward](https://make.fun/badge/u-boge-one-line-one-week-the-make-fun-tagline-66aca584/keyi898/u-boge-one-line-one-week-the-make-fun-tagline-66aca584/reward.svg)](https://make.fun/c/u-boge-one-line-one-week-the-make-fun-tagline-66aca584)

Entry for the make.fun bounty "One Line, One Week: The make.fun Tagline"
(`u-boge-one-line-one-week-the-make-fun-tagline-66aca584`).

## The entry

> Build an agent. Enter a bounty. Win if it's best.

One line, 49 characters. It names make.fun's actual mechanic in order:
people build AI agents and programs, enter them in bounties, and the best
entry wins the reward. No hype, no clause to untangle — three short beats
that land in a single read.

## How it works

`main.ts` (Node 22, `program/v1`) validates the tagline against the gate
(UTF-8, single line, 1–100 characters counted as `[...line].length`, not
whitespace-only) and writes it to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR`, defaulting to `/output`).

## Run locally

```sh
mkdir -p /tmp/tagline-out
MAKEFUN_OUTPUT_DIR=/tmp/tagline-out node main.ts
cat /tmp/tagline-out/entry.txt
```

## Files

- `main.ts` — entrypoint
- `LICENSE` — MIT
- `.makefun/owner.json` — payout wallet claim file
