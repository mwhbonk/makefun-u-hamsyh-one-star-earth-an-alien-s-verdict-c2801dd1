// One-Star Earth: An Alien's Verdict — entry program (Node 22).
// Writes one two-sentence, one-star review of planet Earth, filed by a
// disappointed alien tourist, to /output/entry.txt.
//
// The review follows the judge brief: a visitor's fresh-eyes complaint
// (human traffic customs treated as a strange amenity), one specific
// vivid grievance a traveller would actually log, deadpan understatement
// instead of shouting, and a closing verdict a real review site would
// publish. No network, no randomness, no clock: the output is fixed.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "I pressed the crossing button seventeen times with my third hand and the light never changed, while the locals crossed anyway and called me patient. One star \u2014 I am still standing on the wrong side of the road.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
