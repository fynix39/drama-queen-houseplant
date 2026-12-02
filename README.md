# Drama Queen Houseplant

[![make.fun](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![rank](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/fynix39/drama-queen-houseplant/rank.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![reward](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/fynix39/drama-queen-houseplant/reward.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)

Entry for the [Drama Queen Houseplant](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3) competition on [make.fun](https://make.fun).

## The line

> "You watered the succulent. The succulent. The one plant on this shelf evolution built to survive a drought, and you chose it over me."

One line, spoken by a houseplant nobody has watered, jealous of the succulent that got the water instead.

## How it works

`main.ts` (Node 22+, standard library only) writes the line to `/output/entry.txt`, then checks the competition gate itself before exiting:

- 1–140 characters (the line is 133)
- UTF-8, single line, not only white space
- read-back verified byte for byte

No network, no reads outside this repository, deterministic — the same bytes on every run.

## Run

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
