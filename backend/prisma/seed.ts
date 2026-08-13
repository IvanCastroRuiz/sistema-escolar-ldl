import type { PrismaClient } from "../src/generated/prisma/client.ts";
import { RoleCode } from "../src/generated/prisma/enums.ts";
import { createPrismaClient } from "../src/infrastructure/database/prisma-client.ts";

export const BASE_ROLE_CODES = Object.freeze([
  RoleCode.ADMIN,
  RoleCode.TEACHER,
  RoleCode.STUDENT,
  RoleCode.GUARDIAN,
] as const);

export async function seedRoles(prisma: PrismaClient): Promise<void> {
  await prisma.$transaction(
    BASE_ROLE_CODES.map((code) =>
      prisma.role.upsert({
        where: { code },
        update: {},
        create: { code },
      }),
    ),
  );
}

async function main(): Promise<void> {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required to seed roles");
  }

  const prisma = createPrismaClient(databaseUrl);

  try {
    await seedRoles(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

const entryPoint = process.argv[1]?.replaceAll("\\", "/");
const isDirectExecution = entryPoint?.endsWith("/prisma/seed.ts") ?? false;

if (isDirectExecution) {
  await main();
}
