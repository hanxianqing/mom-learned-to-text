// Mom Just Learned to Text: the funniest one-line text a mom sends right
// after learning to text. Gate: 1 to 120 characters; this line is checked
// by the program itself before it writes anything.
import * as fs from "node:fs";
import * as path from "node:path";

const text =
  "HI HONEY ITS MOM I SENT THE TURKEY RECIPE TO THE GROUP CHAT 47 TIMES AND NOW YOUR AUNT THINKS IM ENGAGED TO A HAM";

const ceiling = 120;
const n = [...text].length;
if (n < 1 || n > ceiling) {
  throw new Error(`text is ${n} characters; the gate allows 1 to ${ceiling}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
console.log(text);
console.error(`entry.txt: ${n} characters`);
