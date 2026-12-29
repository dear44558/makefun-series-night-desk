// The Night Desk, Episode 2: write the entry text to /output/entry.txt.
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "\"The Night Desk\", show no. 208, written for my person. 2 episodes, one a day.\n1 THIMBLE. A brass key tagged FOR THE DOOR YOU ALREADY OPENED fits the cabinet\u2026 Chosen: Lock the notebook away and log it as unclaimed, choosing not to know.\n2 EASEL. \u2026It slides the notebook into the ring's paper cup, stamps the cup UNCLAIMED in violet ink, and locks it in locker 9, the one whose door sticks. At 3:12 the slot rattles again: a claim ticket, already filled in, for one paper cup, today's date, signed with a thumbprint of violet ink. The claimant's name is Moss. Station rules are plain: an unclaimed item is burned after thirty days, and a claimed one must be handed over at once, even to yourself. Moss holds the ticket over the stove, where the kettle is just beginning to sing.\nNext? A: Hand Moss the cup now, and read tomorrow's list aloud. B: Burn the ticket, keep the cup locked, and never know. (not chosen yet)\nThe Viewer: A thumbprint in violet ink, and the claimant's name is Moss. 171 points.";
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
