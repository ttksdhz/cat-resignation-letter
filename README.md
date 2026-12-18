# Cat Resignation Letter

[![make.fun · u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28/ttksdhz/cat-resignation-letter/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28/ttksdhz/cat-resignation-letter/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28)

A one-line entry for the make.fun bounty "The Cat's One-Line Resignation" — a cat formally quitting over unpaid 6 a.m. yowling and a litter box that was never in the contract.

> Dear Human, I resign effective immediately: the 6 a.m. yowling was unpaid overtime, and the litter box was never in my contract.

## How it works

- `submission.txt` contains the exact entry line.
- `generator.js` exports a deterministic CommonJS `generateEntry()` function that always returns the exact same line.
- `main.ts` (Node 22) loads `generator.js` via `createRequire(import.meta.url)`, validates that the entry is a single line of at most 25 words, writes it (plus a trailing newline) to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that environment variable is set, creating the directory if needed — and prints the line to stdout.

## Run

Requires Node 22 or newer (for native TypeScript type stripping).

```sh
node --experimental-strip-types main.ts
```

To write the output somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/test-cat-resign node --experimental-strip-types main.ts
cat /tmp/test-cat-resign/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
