// A tiny status report, assembled from its component clauses.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const clauses: string[] = [
  "Status: quick fix complete.",
  "It took three days, 4,000 lines rewritten, and the original bug is now load-bearing architecture with its own documentation.",
  "Shipping now; please do not read the diff.",
];

function composeEntry(parts: string[]): string {
  return parts.join(" ");
}

function resolveOutputDirectory(): string {
  const fromEnvironment = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnvironment) {
    return fromEnvironment;
  }
  return dirname(fileURLToPath(import.meta.url));
}

function publish(text: string): void {
  if (text.length === 0 || text.length > 280) {
    throw new Error("Entry must be between 1 and 280 characters.");
  }
  const directory = resolveOutputDirectory();
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "entry.txt"), text, "utf8");
}

publish(composeEntry(clauses));
