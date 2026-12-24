// Build pipeline: generate the Prisma client, sync the schema to Neon when a
// database is connected, then build Next.js. Schema changes go through
// `prisma db push`, so the project never ships hand-written SQL.
import { execSync } from "node:child_process";

const run = (cmd, env = process.env) => execSync(cmd, { stdio: "inherit", env });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Neon's free tier sleeps when idle; give it time to wake up.
function withTimeout(url) {
  if (!url || /connect_timeout=/.test(url)) return url;
  return url + (url.includes("?") ? "&" : "?") + "connect_timeout=30";
}

if (process.env.DATABASE_URL && !process.env.DATABASE_URL_UNPOOLED) {
  process.env.DATABASE_URL_UNPOOLED = process.env.DATABASE_URL;
}

run("npx prisma generate");

if (process.env.DATABASE_URL) {
  const env = {
    ...process.env,
    DATABASE_URL: withTimeout(process.env.DATABASE_URL),
    DATABASE_URL_UNPOOLED: withTimeout(process.env.DATABASE_URL_UNPOOLED),
  };
  let synced = false;
  for (let attempt = 1; attempt <= 4 && !synced; attempt++) {
    try {
      console.log(`Syncing Prisma schema to the database (attempt ${attempt})`);
      run("npx prisma db push --skip-generate", env);
      synced = true;
    } catch {
      if (attempt < 4) await sleep(attempt * 5000);
    }
  }
  if (!synced) {
    console.warn("WARNING: could not reach the database to sync the schema. The site will still deploy; redeploy once the database is reachable.");
  } else {
    try {
      run("node scripts/seed-hausa.mjs", env);
    } catch {
      console.warn("Hausa seed step failed; continuing with the build.");
    }
  }
} else {
  console.log("No DATABASE_URL: skipping schema sync (contact form falls back to email)");
}

run("npx next build");
