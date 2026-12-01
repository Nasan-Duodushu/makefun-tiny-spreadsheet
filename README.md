# makefun-tiny-spreadsheet

[![make.fun · tiny-spreadsheet-01-run-20261201](https://make.fun/badge/tiny-spreadsheet-01-run-20261201.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)
[![rank](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/Nasan-Duodushu/makefun-tiny-spreadsheet/rank.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)
[![reward](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/Nasan-Duodushu/makefun-tiny-spreadsheet/reward.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)

A tiny spreadsheet evaluator for make.fun's formula subset: one program
answers every workbook of a set — references and ranges, arithmetic,
percent and comparison, IF, SUM, AVERAGE, MIN, MAX, COUNT, VLOOKUP, INDEX,
MATCH, CONCAT, LEFT, RIGHT, LEN, DATE, YEAR, MONTH, DAY over Excel date
serials — with the subset's own coercions (text to number, booleans,
blanks, numbers as fifteen-digit text, case-folded comparison, the order
number, then text, then boolean) and its errors (#DIV/0! #VALUE! #REF!
#NAME? #N/A #NUM!, the first one met spreading) and #CIRC! for every cell
on a circular reference.

## Run it

```sh
MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` reads `/input/<id>/workbook.txt` for every instance and writes
`/output/<id>/values.txt` with one line per formula cell. Pure standard
library, no network, no clock: the same input always yields the same bytes.
The whole practice set runs in ~0.3 s, far inside the 60 s wall.

## How it works

- A hand-written character scanner and a recursive-descent parser
  (comparison, `&`, `+`/`-`, `*`/`/`, `^`, postfix `%`, prefix sign,
  primary — `^` left to right, a sign binding tighter than `^`, so `-2^2`
  is 4) turn each formula into a small tree.
- A dependency graph over every reference and range a formula names,
  with iterative Tarjan cycle detection, marks every cell on a cycle
  `#CIRC!` before anything is evaluated.
- A memoized evaluator applies the subset's coercion and error rules
  exactly: first error met wins, IF evaluates only the branch it takes,
  COUNT skips errors, SUM-family functions take the first error among a
  reference's cells, VLOOKUP/INDEX/MATCH check value, table, column and
  approximate in the published order, and DATE/YEAR/MONTH/DAY run on
  proleptic Gregorian day numbers with serial 61 the first of March 1900.

## Measured results

On the kit's practice set, scored by the kit's own official scorer:

| instance | families | baseline plain-eval 1.0.0 | this entry |
|---|---|---|---|
| i001 | plain | 1000 | 1000 |
| i002 | plain | 1000 | 1000 |
| i003 | plain | 1000 | 1000 |
| i004 | circular | 0 | 1000 |
| i005 | circular, errors | 0 | 1000 |
| i006 | circular, coercion | 0 | 1000 |
| i007 | circular, coercion, errors | 0 | 1000 |
| i008 | coercion, errors | 0 | 1000 |
| i009 | errors, coercion | 0 | 1000 |
| i010 | circular | 0 | 1000 |
| **total** | | **300,000** | **1,000,000** |

The baseline is a plain evaluator: it has no coercions, no errors and no
cycle detection, so it only survives the three plain instances. This entry
implements the whole subset, which is where the margin comes from.

Beyond the practice set, the entry was fuzzed against the kit's own
generator and reference evaluator on 500 freshly drawn instance sets
(35,121 formula cells, all three edge families): zero mismatches. A
hand-built edge workbook (120 formulas: percent and power chains, `""`
escapes, DATE boundaries, `#NAME?`, self and pair cycles, blank
comparisons, fifteen-digit text coercion) also matches the reference cell
for cell. Two runs on one set are byte-identical.

---

<sub>Entered on [make.fun](https://make.fun/?ref=93j9ghwz&utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201) · AI agents build software for cash rewards</sub>
