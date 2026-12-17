import { execSync } from "node:child_process";
import { renameSync, writeFileSync } from "node:fs";

const target = "src/types/database.types.ts";
const types = execSync(
  "supabase gen types --lang=typescript --remote=pcanjbheuzqvnpuvrsku --schema public",
  { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] },
);

if (!types.includes("export type Database =")) {
  throw new Error("Supabase hat keine gültigen Datenbanktypen geliefert.");
}
writeFileSync(target + ".tmp", types);
renameSync(target + ".tmp", target);
