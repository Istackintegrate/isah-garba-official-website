import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis;

export function hasDatabase() {
  return Boolean(process.env.DATABASE_URL);
}

export function getPrisma() {
  if (!hasDatabase()) return null;
  if (!globalForPrisma.__prisma) {
    globalForPrisma.__prisma = new PrismaClient();
  }
  return globalForPrisma.__prisma;
}

// Neon pauses idle databases, so the first query after a quiet spell can fail with a dropped connection.
// Reconnect and retry a couple of times before giving up. (Prisma only, no raw SQL.)
const TRANSIENT = new Set(["P1001", "P1002", "P1008", "P1017", "P2024"]);
export async function withDb(fn, tries = 3) {
  const prisma = getPrisma();
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      return await fn(prisma);
    } catch (err) {
      last = err;
      const transient = TRANSIENT.has(err?.code) || /closed the connection|Can't reach database|Timed out/i.test(String(err?.message));
      if (!transient || i === tries - 1) break;
      try { await prisma.$disconnect(); } catch {}
      await new Promise((r) => setTimeout(r, 700 * (i + 1)));
    }
  }
  throw last;
}
