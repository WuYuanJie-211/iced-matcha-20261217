import { mkdirSync, writeFileSync, readFileSync, chmodSync, statSync } from "node:fs";
import { dirname } from "node:path";

const entry = `Bold cafe-style iced matcha latte, 280g total, 1:10 matcha-to-water. Weigh 4g ceremonial matcha, 40g water at 75C, 126g cold whole milk, 10g maple syrup, 100g ice (4+40+126+10+100=280g). Sift matcha into a bowl, add the 75C water, whisk hard in a zigzag until glossy and clump-free. Add ice to a glass, stir syrup into milk, pour milk over ice, then float the matcha shot on top. Only 40g water lets the melting 100g ice finish diluting, so it stays bold, not watery, after five minutes.`;

if (entry.length < 1 || entry.length > 500) {
  throw new Error(`entry length ${entry.length} out of range 1..500`);
}

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, { encoding: "utf8" });
chmodSync(outPath, 0o644);

const back = readFileSync(outPath, "utf8");
if (back !== entry) {
  throw new Error("read-back mismatch");
}
const mode = statSync(outPath).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`mode ${mode.toString(8)} !== 644`);
}
console.log(`wrote ${entry.length} chars to ${outPath} mode 644`);
