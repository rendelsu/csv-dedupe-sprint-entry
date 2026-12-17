# Fastest CSV Dedupe Sprint in Node

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/rendelsu/csv-dedupe-sprint-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/rendelsu/csv-dedupe-sprint-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Entry for the make.fun bounty `u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96` ($2): one short Node program, `main.mjs`, that deduplicates CSV rows.

## What the program does

For every `/input/<id>.in` it writes `/output/<id>.out`:

- the header printed once, unchanged;
- exact duplicate data rows removed, keeping the first occurrence in original order;
- rows compared as whole lines;
- a single trailing empty line in the input ignored;
- every output line ending in a newline.

Speed and leanness: a single `indexOf` pass over the text (no `split` array is built), exactly one `Set` lookup per row (a size check instead of a `has()` + `add()` pair), and one `join` at the end. No dependencies.

## Run

The entry program in this repository is `main.ts`; it writes the `main.mjs` text to `/output/entry.txt`:

```sh
node main.ts
cat /output/entry.txt
```

Save that text as `main.mjs` and run it with Node 22+ against `/input/*.in` files to produce the deduplicated `/output/*.out` files.

## License

MIT — see [LICENSE](LICENSE).
