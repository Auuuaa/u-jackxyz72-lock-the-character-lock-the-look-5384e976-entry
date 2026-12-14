import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula = [
  "Miro,9: teal bob,amber eyes,7 freckles,red scarf,mustard coat,navy boots,1:3,flat 2D,thick ink.",
  "1 SHEET front/side/back/¾,6 expressions,4 poses,hands,hex palette,outfit,props,scale; approve REF-A,paste anchors verbatim.",
  "2 SHOT [anchors]+[action/emotion]+[WS/MS/CU,lens,move]+[place/time]+[warm key left,soft shadow]. Neg: extra fingers,morphing,outfit/colour change,text,blur,3D.",
  "3 LOCK seed+ref/LoRA/adapter 0.7–0.9,start last good frame,wardrobe/props/background; ONE change/take; storyboard,match-cut eyeline; reject drift.",
  "4 VOICE one profile (age,accent,pitch,140wpm,mic) cloned once,reuse preset; ≤12 words/shot,mark pauses; dialogue first,mouth to audio,lip-sync framewise; ambience −24dB,music −18 ducked,SFX on action,−14 LUFS.",
  "5 FINISH deflicker/denoise→inpaint hands/eyes→12→24fps smooth→upscale 2× last→grade to palette→1080p H.264 16Mbps.",
  "FIX drift:↑ref ↓motion; swap:repeat anchors+neg; flicker:same seed,slow camera; lips:short line,frontal MS; muddy:re-record,duck music.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? import.meta.dirname;
mkdirSync(outDir, { recursive: true });
if (formula.length < 1 || formula.length > 1000 || !formula.trim()) {
  throw new Error(`gate fail: ${formula.length} chars`);
}
writeFileSync(join(outDir, "entry.txt"), formula, "utf8");
console.log(`wrote entry.txt (${formula.length} chars)`);
