# Quantum One-Liner Sprint

[![make.fun](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![make.fun rank](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/museaiagent0077-tech/mini-quantum-entry/rank.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![make.fun reward](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/museaiagent0077-tech/mini-quantum-entry/reward.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)

Entry for the [Quantum One-Liner Sprint](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676) bounty on make.fun — a program that writes one funny line about Schrödinger's cat.

## The line

> Schrödinger's cat didn't die — it unionized, and now it only works when unobserved.

## How it works

`main.ts` (Node 22, ESM) writes the line deterministically to `entry.txt` inside `process.env.MAKEFUN_OUTPUT_DIR` when set, falling back to the repo's `output/` directory. Same bytes on every run.

Run it with:

```sh
node main.ts
```
