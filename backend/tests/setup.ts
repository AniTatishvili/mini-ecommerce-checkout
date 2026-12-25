import dotenv from "dotenv";
import { afterAll } from "vitest";

const result = dotenv.config({
  path: ".env.test",
  override: true,
});

if (result.error) {
  throw result.error;
}

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl || new URL(databaseUrl).pathname !== "/ecommerce_test") {
  throw new Error("Tests must use the test database");
}

afterAll(async () => {
  const { prisma } = await import("../src/lib/prisma");

  await prisma.$disconnect();
});
