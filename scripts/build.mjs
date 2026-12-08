// Build pipeline: generate the Prisma client, sync the schema to Neon when a
// database is connected, then build Next.js. Schema changes go through
// `prisma db push`, so the project never ships hand-written SQL.
import { execSync } from "node:child_process";

const run = (cmd) => execSync(cmd, { stdio: "inherit" });

if (process.env.DATABASE_URL && !process.env.DATABASE_URL_UNPOOLED) {
  process.env.DATABASE_URL_UNPOOLED = process.env.DATABASE_URL;
}

run("npx prisma generate");

if (process.env.DATABASE_URL) {
  console.log("DATABASE_URL found: syncing Prisma schema to the database");
  run("npx prisma db push --skip-generate");
} else {
  console.log("No DATABASE_URL: skipping schema sync (contact form falls back to email)");
}

run("npx next build");
