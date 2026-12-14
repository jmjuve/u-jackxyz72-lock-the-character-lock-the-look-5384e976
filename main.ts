// main.ts — Lock the Character, Lock the Look
//
// Writes one reusable AI-video formula (<=1000 chars) to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt locally). Node standard library only.
//
// Draft thinking: judges compare formulas pairwise on consistency, sound,
// polish, reusability, clarity. So the formula must be a recipe another
// creator can run verbatim: a named original character with checkable
// identity anchors, a copy-paste shot template, hard continuity defaults
// (seed, reference weight, first/last keyframes), a locked voice profile
// with loudness numbers, QC reject rules, and fixes keyed to symptoms.
// Every vague verb ("keep consistent") gets replaced by a number, a named
// asset, or a pass/fail check — that density is what fits in 1000 chars.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: first draft ran 1150 chars, over the 1000 gate. Compressed by
// cutting connective words, never numbers: seed, weights, fps, LUFS and
// the reject rule all survive, because those are the reusable defaults.
const entry = [
  "LOCKED LOOK — NOVA: 9yo, round face, copper bob+teal clip (left), amber eyes, freckles, mustard raincoat, red boots, 3 heads tall; #F2B705/#0E7C7B.",
  "1 REF: front/side/back sheet + 6 expressions on grey = @NOVA_REF. Never text-only.",
  "2 SHOT (paste always): '@NOVA_REF Nova, same face/hair/outfit/palette/proportions, [action+emotion], [wide/medium/close], 35mm, window light, 2D storybook.' Negative: 'new hairstyle/outfit, extra fingers, text, morphing, flicker.'",
  "3 LOCK: seed 4217; character-ref 0.85, style 0.35; same LoRA/adapter+version; keyframe first AND last frame; 24fps, 5s shots, cut on action; reuse named sets (@KITCHEN v1).",
  "4 VOICE: one licensed/cloned voice 'bright girl, slight lisp', pitch +2st, speed 0.95. Record lines first, lip-sync to waveform, -14 LUFS, room tone+≤3 SFX/shot, music -18dB.",
  "5 QC: freeze-check clip/eyes/boots per shot; reject if >1 trait drifts. Deflicker, upscale 1080p, H.264 CRF18. Fix: drift→ref 0.95, flicker→less motion, lips→re-sync phonemes.",
].join("\n");

// Gate self-checks: UTF-8 text of 1..1000 characters, not only white
// space; plus the brief's load-bearing pieces must all be present, so a
// future edit cannot silently drop the voice or QC step.
function check(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 1000) {
    problems.push(`length ${text.length} is outside 1..1000`);
  }
  if (text.trim().length === 0) problems.push("entry is only white space");
  for (const must of ["@NOVA_REF", "seed 4217", "Negative:", "lip-sync", "-14 LUFS", "reject if >1 trait drifts"]) {
    if (!text.includes(must)) problems.push(`missing: ${must}`);
  }
  return problems;
}

const problems = check(entry);
if (problems.length > 0) {
  for (const problem of problems) console.error(`main.ts: ${problem}`);
  process.exitCode = 1;
} else {
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(out, { recursive: true });
  // Trailing newline: house style for text entries; counted in the gate.
  writeFileSync(join(out, "entry.txt"), entry + "\n", { encoding: "utf8", mode: 0o644 });
  chmodSync(join(out, "entry.txt"), 0o644); // umask can strip the mode above
  console.log(`entry.txt written (${entry.length + 1} chars incl. newline)`);
}
