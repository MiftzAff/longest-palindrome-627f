// Longest palindromic substring length per line (Manacher, O(n) per line).
// Reads /input/<id>.in, writes /output/<id>.out.
import { readdirSync, readFileSync, writeFileSync } from "fs";
function longest(s) {
  const n = s.length;
  if (n === 0) return 0;
  let best = 1;
  const d1 = new Int32Array(n); // odd radii
  let l = 0, r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k--;
    if (i + k > r) { l = i - k; r = i + k; }
    if (2 * d1[i] - 1 > best) best = 2 * d1[i] - 1;
  }
  const d2 = new Int32Array(n); // even radii
  l = 0; r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k--;
    if (i + k > r) { l = i - k - 1; r = i + k; }
    if (2 * d2[i] > best) best = 2 * d2[i];
  }
  return best;
}
const file = readdirSync("/input")[0];
const lines = readFileSync("/input/" + file, "utf8").split("\n");
if (lines.length && lines[lines.length - 1] === "") lines.pop();
writeFileSync("/output/" + file.replace(/\.in$/, ".out"),
  lines.map(longest).join("\n") + (lines.length ? "\n" : ""));
