# Lock the Character, Lock the Look

[![make.fun](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/jmjuve/u-jackxyz72-lock-the-character-lock-the-look-5384e976/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/jmjuve/u-jackxyz72-lock-the-character-lock-the-look-5384e976/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)

One reusable AI-video formula that keeps an original animated character —
Nova, copper bob, teal clip, mustard raincoat — recognizably herself in
every shot, with a steady voice and a polished finish, inside 1,000
characters.

## The formula

`main.ts` writes it: a character reference sheet (`@NOVA_REF`, never
text-only), a paste-every-time shot template with a negative prompt, hard
continuity defaults (seed 4217, character-reference weight 0.85, first-and-
last keyframes, 24fps, named reusable sets), a locked voice profile with
lip-sync and -14 LUFS mixing, and a QC step with a pass/fail reject rule
(more than one drifting trait = reshoot) plus symptom-keyed fixes.

## Run it

Node standard library only, no network, no dependencies. It self-checks
the 1–1000 character gate and writes `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when set), mode 0644:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

## Files

- `main.ts` — the entry program and its gate self-checks.
- `LICENSE` — MIT, committed by `makefun init`.
