import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "MILO LOCK: orange tabby kitten, amber eyes, white chest patch, green scarf; " +
  "same proportions, same amber/teal/rain-grey palette in every shot — paste " +
  "this block into every prompt. SOUND LOCK: soft piano + steady rain bed at " +
  "-18dB, lantern hum 220Hz, Milo's voice warm and curious, never louder than " +
  "the rain; same mix every scene. TEMPLATE: 'Milo the orange cat [action] in " +
  "[place], rain falling, lantern glowing warm amber, cinematic 2.5D, consistent " +
  "character, 24fps.' WORKFLOW: lock sheet → keyframe per scene → animate → " +
  "sound mix → QC drift check (re-render any frame drifting >5% from the lock " +
  "sheet). TOOLS: Midjourney (character ref --cw 100), Runway Gen-4 (camera " +
  "lock), ElevenLabs (voice), DaVinci (grade: teal shadows, amber highlights). " +
  "SCENES: 1) rainy street, Milo finds the lantern; 2) lantern lights, rain " +
  "softens; 3) glow spreads down the street, Milo smiles, hum rises.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const text = ENTRY.trim();
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry length ${text.length} outside gate 1-1000`);
}
if (!/\S/.test(text)) {
  throw new Error("entry must not be only whitespace");
}
if (!text.includes("MILO LOCK") || !text.includes("SOUND LOCK")) {
  throw new Error("entry must carry both the character lock and the sound lock");
}
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
