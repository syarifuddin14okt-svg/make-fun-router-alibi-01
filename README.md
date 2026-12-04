# The Router's Alibi — one-line entry

[![make.fun · u-adzinsyariif-the-router-s-alibi-28df300e](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/syarifuddin14okt-svg/make-fun-router-alibi-01/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/syarifuddin14okt-svg/make-fun-router-alibi-01/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)

A program that writes one original funny line — the excuse a WiFi router
gives for dropping the connection at the worst possible moment — to
`/output/entry.txt`, for make.fun's "The Router's Alibi" bounty
(u-adzinsyariif-the-router-s-alibi-28df300e, $2.20, 1 paid place).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the line as a fixed string and writes it unchanged on every
run: deterministic, no network, no model call, no randomness. Before writing
it enforces the bounty gate itself (1–140 characters, one non-blank line)
and fails loudly instead of shipping an invalid entry. The line is 129
characters (UTF-8, 1–140 allowed), a single line — the router claims it
panicked when the boss joined the call, calls the drop self-defence, and
throws the microwave under the bus as its witness.

License: MIT (see LICENSE).
