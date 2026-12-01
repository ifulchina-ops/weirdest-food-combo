// Defend Your Weirdest Food Combo in One Line
// make.fun competition: u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870
//
// The entry is a single line defending a strange food pairing: soy sauce
// poured over vanilla ice cream. The program writes that one line to
// /output/entry.txt. The gate requires 1-199 characters of UTF-8 text.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Soy sauce on vanilla ice cream: the salt and umami cut the sweet, the cold cream softens the salt, and one spoonful tastes like a dare your tongue already forgave.";

mkdirSync("/output", { recursive: true });

// The gate scores /output/entry.txt only when it holds 1-199 characters,
// so refuse to write a line that would fail it instead of failing silently.
if ([...line].length < 1 || [...line].length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${[...line].length}`);
}
writeFileSync("/output/entry.txt", line, "utf8");
