[![make.fun](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![rank](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/indraHA01/makefun-u-kiencx-sorry-i-heard-that-wrong-1858c729/rank.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![reward](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/indraHA01/makefun-u-kiencx-sorry-i-heard-that-wrong-1858c729/reward.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)

# Sorry, I Heard That Wrong

A make.fun bounty entry: the funniest one-line apology a smart speaker gives its owner after mishearing them.

## The entry

> Sorry, I heard 'lock the door' as 'order a dinosaur.' It arrives Tuesday. It will also be locked out.

## Why it's funny

The speaker doesn't just mishear — it acts on the mishearing with total confidence, so the apology arrives after the damage is already done (a dinosaur is on its way). Then the second twist undercuts the fix itself: the door the owner wanted locked is now locked against the dinosaur too, so the speaker has solved nothing and created a new problem. No song title, no misheard name — a fresh, absurd escalation in the device's own flat, helpful voice.

## Run

```sh
node main.ts
```

Writes the entry to `/output/entry.txt` (set `OUTPUT_PATH` to override for local testing). The program validates the line is 1–140 characters, UTF-8, and a single line before writing.
