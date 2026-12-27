import { mkdirSync, writeFileSync } from "node:fs";

// The joke puts a food critic's vocabulary in the smoke detector's mouth:
// it watched from the ceiling while garlic bread burned to charcoal.
// The punchline is the chef plating the wreckage anyway and praising it
// with critic-speak, as if cremation were a deliberate texture choice —
// the detector beeped the warning, the chef reviewed the disaster instead.
const entry = "From the ceiling I beeped through garlic bread's cremation; chef plated the charcoal beside the pasta anyway and praised its 'rustic crunch' straight-faced.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
