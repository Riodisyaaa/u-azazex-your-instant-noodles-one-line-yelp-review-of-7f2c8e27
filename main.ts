import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Yelp-style line, spoken by the packet itself: bought for a real
// emergency, boiled for an ordinary Tuesday instead.
const line =
  "★★☆☆☆ I was bought for an earthquake kit, yet at 2:17 a.m. he boiled me beside a laptop at 4%, whispering 'don't wake anyone' — no earthquake, just Tuesday with no groceries. I am the emergency.";

const outputDir = "/output";

// Create the output directory if needed, then clear only its contents —
// never the directory itself, which may be a mounted volume.
mkdirSync(outputDir, { recursive: true });
for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
