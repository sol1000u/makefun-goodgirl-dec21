import { mkdirSync, writeFileSync } from "node:fs";

// Candidate approaches considered for this inspired-by kitchen perfume:
// A) Coffee-forward (coffee 2.5g, almond 1.5g, florals 3.0g total): punchy
//    opening, but risks smelling like a cafe drink and burying the white
//    florals that define the reference.
// B) Floral-forward (jasmine sambac + tuberose 4.6g, coffee 1.0g): elegant,
//    yet loses the almond/coffee gourmand contrast beginners expect.
// C) Balanced gourmand-floral (chosen): jasmine sambac leads the heart,
//    tuberose adds creaminess, almond/coffee stay clearly present on top,
//    and cacao is kept lowest because its bitterness dominates quickly.
//    Tonka bean and vanilla share the sweet base so neither turns powdery
//    or syrupy on its own. A 10g concentrate is beginner-friendly: large
//    enough for a 0.01g scale, small enough to remake cheaply, and it
//    dilutes cleanly to a 50g bottle at 20% or a 10g test spray.
// Safety revision: the 20% figure is a starting dilution, not a promise
// of skin safety for every material — supplier maximum rates vary by
// ingredient and strength, so the entry explicitly tells beginners to
// follow the lower supplier limit, patch-test, and avoid raw bitter
// almond oil / undiluted absolutes rather than improvising with them.
const ingredients: Array<[string, number]> = [
  ["almond", 1.2],
  ["coffee", 1.5],
  ["tuberose", 1.8],
  ["jasmine sambac", 2.0],
  ["tonka bean", 1.3],
  ["cacao", 0.9],
  ["vanilla", 1.3],
];

const entry = `Good Girl-inspired kitchen perfume — 10g concentrate
Use only skin-safe, supplier-diluted aroma materials; never raw bitter-almond oil or undiluted absolutes. Weigh with a 0.01g scale into clean glass:
Almond 1.2g; coffee 1.5g; tuberose 1.8g; jasmine sambac 2.0g; tonka bean 1.3g; cacao 0.9g; vanilla 1.3g (total 10.0g).
Work ventilated with gloves. Add base first (tonka, cacao, vanilla), then heart (tuberose, jasmine sambac), then almond and coffee. Stir 1 minute, cap, label date/ingredients. Macerate cool and dark 14 days, swirling daily; coffee's sharp edge softens as white florals meet the gourmand base.
Dilute 10g concentrate in 40g perfumer's alcohol (50g, 20%), or 2g + 8g alcohol for a 10g test spray. Rest 7 more days before bottling.
Safety: patch-test one drop inside elbow, wait 24-48h; stop for redness, itching or burning. Avoid eyes, broken skin, ingestion. Keep from children, pets and flames (flammable). If a supplier's max skin rate is lower, follow it.`;

// Validation guard: enforce the competition limits and recipe integrity
// before writing anything, so a future edit cannot silently break them.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${entry.length}`);
}
const total = ingredients.reduce((sum, [, grams]) => sum + grams, 0);
if (Math.abs(total - 10) > 0.001) {
  throw new Error(`ingredient grams must total 10g, got ${total}`);
}
for (const [note, grams] of ingredients) {
  const needle = `${note} ${grams.toFixed(1)}g`;
  if (!entry.toLowerCase().includes(needle)) {
    throw new Error(`entry is missing "${needle}"`);
  }
}
for (const required of ["macerate", "patch-test", "24-48h"]) {
  if (!entry.toLowerCase().includes(required)) {
    throw new Error(`entry is missing required step: ${required}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`${entry}\n(${entry.length} characters)`);
