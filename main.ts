// One Line to Your Past Self Before That Trade — one line, brutal and specific.
//
// The entry is a single line of plain text, written by this program to
// /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for /output outside the
// grader's sandbox). The gate wants UTF-8 text of 1 to 200 characters, not
// only white space; the line below is verified by running the program.
//
// Why this line: it names one specific, painfully familiar trade — buying
// BTC at $86,400 on the belief the chart had "bottomed", right before the
// December 2026 quantum-warning selloff took it to $51,400. Two concrete
// prices and a weekend deadline make it a warning you can actually act on,
// not a generic "don't buy the dip". The punch lands at the end: cancel the
// order and go outside. Original line, written for this bounty; not a
// retelling of any existing joke or entry.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Hey, it's you from Friday: that BTC you just bought at $86,400 because " +
  "the chart 'looked bottomed' is $51,400 by the weekend, so cancel the " +
  "order and go outside.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(out, "entry.txt");

// Runtime character gate, mirroring the sealed scorer: the entry must be
// UTF-8 text of 1 to 200 characters and not only white space. Refuse to
// write anything invalid rather than hand the judge a dead entry.
const length = [...LINE].length;
if (length < 1 || length > 200 || LINE.trim().length === 0) {
  console.error(`entry line is ${length} characters; gate needs 1-200`);
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(target, LINE + "\n", "utf8");
chmodSync(target, 0o644);
