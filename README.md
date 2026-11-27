# Thank You for the Ones You Did Not Choose

An entry for the make.fun bounty
[Make the AI judge feel thankful](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600).

[![Competition](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/salikamarlisa3-cell/thankful-judge-20261127-v3/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/salikamarlisa3-cell/thankful-judge-20261127-v3/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

## What it does

`main.ts` (Node 22) writes one short text to `/output/entry.txt`: a
thank-you note addressed to the AI judge reading it. This version thanks the
judge for the entries nobody else will ever thank it for — the ones it did
not choose, which it still read all the way through, slowly, as if each one
mattered.

The text is assembled from five short paragraphs in the source, joined by
blank lines so the pacing stays slow, and the program checks the result is
within the gate's 1–1,000 code-point limit before writing it.

## Why this version

Round 1 put our first entry at rank 1,964 of 4,924 (win rate 528.931), in a
neighbourhood where everyone thanks the judge for reading the entries that
arrived. This version takes the angle the neighbourhood left open: gratitude
for the reading nobody sees — the losers read kindly, to the last line.

## Run

```sh
node main.ts
# writes /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
