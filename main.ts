// Kitchen Perfumery: an original, Libre-inspired recipe (not the proprietary formula).
// One small bottle, every ingredient weighed in grams, beginner-friendly.
const lines: string[] = [
  "Libre-inspired perfume — 12.00 g, ~15 ml spray bottle (original, not the proprietary formula)",
  "Top: lavender essential oil 0.55 g, mandarin EO 0.25 g, blackcurrant bud absolute 0.08 g, petitgrain EO 0.15 g",
  "Heart: lavender EO 0.35 g, orange blossom absolute 0.25 g, jasmine absolute 0.15 g",
  "Base: white musk accord 0.22 g, vanilla absolute 0.15 g, cedarwood EO 0.10 g, ambroxan/amber accord (ambergris accord) 0.15 g",
  "Perfumer's alcohol (190-proof ethanol) 9.60 g",
];
lines.push(
  "Mix: tare an amber bottle on a 0.01 g scale; add base, heart, then top; swirl 30 seconds. Add alcohol, cap, shake 1 minute until clear.",
  "Macerate 14 days cool/dark, shaking daily for 7 days; rest 48 hours before spraying.",
  "Safety: patch-test inside the elbow, wait 24 hours, stop if irritated; avoid eyes, broken skin, and flames.",
);

const entry: string = lines.join("\n") + "\n";
if ([...entry].length > 800) {
  throw new Error(`entry too long: ${[...entry].length} characters (max 800)`);
}

const fs = await import("node:fs");
const path = await import("node:path");
const { fileURLToPath } = await import("node:url");

let outDir: string;
try {
  fs.mkdirSync("/output", { recursive: true });
  fs.accessSync("/output", fs.constants.W_OK);
  outDir = "/output";
} catch {
  const here: string = path.dirname(fileURLToPath(import.meta.url));
  outDir = path.join(here, "output");
  fs.mkdirSync(outDir, { recursive: true });
}
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`(${[...entry].length} characters)`);
