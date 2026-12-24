import { readdirSync, readFileSync, writeFileSync } from "fs";

// Reused Manacher radius buffers (lines are at most 5,000 characters).
const buf1 = new Int32Array(5000);
const buf2 = new Int32Array(5000);

// Longest palindromic substring length for one line, Manacher's algorithm.
function longest(s: string): number {
  const n = s.length;
  if (n === 0) return 0;
  let best = 1;

  // Odd-length palindromes: d1[i] = radius count centered at i.
  const d1 = n <= buf1.length ? buf1 : new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s.charCodeAt(i - k) === s.charCodeAt(i + k)) k++;
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }

  // Even-length palindromes: d2[i] = radius centered between i-1 and i.
  const d2 = n <= buf2.length ? buf2 : new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s.charCodeAt(i - k - 1) === s.charCodeAt(i + k)) k++;
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }

  return best;
}

const file = readdirSync("/input")[0];
const text = readFileSync("/input/" + file, "latin1");
const lines = text.split("\n");
lines.pop(); // every line ends with LF; the piece after the last LF is not a line
const out = new Array<string>(lines.length);
for (let i = 0; i < lines.length; i++) out[i] = String(longest(lines[i]));
writeFileSync("/output/" + file.replace(/\.in$/, ".out"), out.join("\n") + (out.length ? "\n" : ""));
