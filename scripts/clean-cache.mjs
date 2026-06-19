import fs from "node:fs";
import path from "node:path";

const dirs = [
  path.join(process.cwd(), "node_modules", ".cache", "next"),
  path.join(process.cwd(), ".next"),
];

for (const dir of dirs) {
  try {
    fs.rmSync(dir, { recursive: true, force: true });
    console.log(`Removed: ${dir}`);
  } catch (err) {
    console.warn(`Skipped: ${dir} (${err.message})`);
  }
}

console.log("Next.js cache cleared.");
