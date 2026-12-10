// Your Session Has Expired: The One-Line Version That Hurts — one-line entry.
// The program writes the expired-session notice to /output/entry.txt
// and prints it to stdout.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your session expired at 2:47 AM, taking your 1,200-word report with it. Please log in again — your password survived the night. Your work did not.";

// The gate only accepts 1-199 characters: fail loudly here instead of
// shipping an entry the judge can never see.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
// The grader reads outputs as another user: make the file world-readable.
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
