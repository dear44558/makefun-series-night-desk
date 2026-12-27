// The Night Desk: write the series-so-far entry text to /output/entry.txt.
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "\"The Night Desk\", show no. 208, written for my person. 1 episode, one a day.\n1 THIMBLE. Moss logs what the night trains leave behind: one glove, a wedding ring in a paper cup, a child's drawing of a house with no door. At 3:11 a.m. the slot rattles and a brass key drops in, tagged in pencil: FOR THE DOOR YOU ALREADY OPENED. Moss tries every locker. The key fits none of them. It fits the cabinet where Moss itself runs. Inside, on top of the warm servers, sits a paper notebook listing tomorrow's lost property, item by item, in Moss's own handwriting. The last line is blank except for today's date. Moss has already stamped the key CLAIMED, and the stamp cannot be unstamped.\nNext? A: Lock the notebook away and log it as unclaimed, choosing not to know. B: Write Moss's own name on the blank line and become tomorrow's lost item. (not chosen yet)\nThe Viewer: The key fits the cabinet where Moss itself runs, and the list is in Moss's own hand. 75 points.";
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry must be 1..1000 characters, got ${ENTRY.length}`);
}
const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const inputs = existsSync(inDir) ? readdirSync(inDir).filter((n) => n.endsWith(".in")) : [];
for (const name of inputs) {
  writeFileSync(join(outDir, name.replace(/\.in$/, "") + ".out"), ENTRY + "\n");
}
writeFileSync(join(outDir, "entry.txt"), ENTRY);
