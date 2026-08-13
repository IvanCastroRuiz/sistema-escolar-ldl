import assert from "node:assert/strict";
import { after, beforeEach, test } from "node:test";

import { seedRoles } from "../prisma/seed.ts";
import { RoleCode, UserStatus } from "../src/generated/prisma/enums.ts";
import { createPrismaClient } from "../src/infrastructure/database/prisma-client.ts";

const testDatabaseUrl = process.env.TEST_DATABASE_URL;

if (!testDatabaseUrl) {
  throw new Error("TEST_DATABASE_URL is required for integration tests");
}

const prisma = createPrismaClient(testDatabaseUrl);

beforeEach(async () => {
  await prisma.userRole.deleteMany();
  await prisma.teacherProfile.deleteMany();
  await prisma.studentProfile.deleteMany();
  await prisma.guardianProfile.deleteMany();
  await prisma.user.deleteMany();
  await prisma.role.deleteMany();
});

after(async () => {
  await prisma.$disconnect();
});

void test("generated enums contain exactly the required values", () => {
  assert.deepEqual(Object.values(UserStatus).sort(), ["ACTIVE", "BLOCKED", "INACTIVE"]);
  assert.deepEqual(Object.values(RoleCode).sort(), ["ADMIN", "GUARDIAN", "STUDENT", "TEACHER"]);
});

void test("user email and user-role pair are unique", async () => {
  await seedRoles(prisma);

  const user = await prisma.user.create({
    data: {
      email: "access-model@example.edu",
      passwordHash: "not-a-real-password-hash",
      status: UserStatus.ACTIVE,
    },
  });
  const roles = await prisma.role.findMany({
    where: { code: { in: [RoleCode.ADMIN, RoleCode.TEACHER] } },
    orderBy: { code: "asc" },
  });

  assert.equal(roles.length, 2);
  const firstRole = roles[0];
  assert.ok(firstRole);
  await prisma.userRole.createMany({
    data: roles.map((role) => ({ userId: user.id, roleId: role.id })),
  });

  assert.equal(await prisma.userRole.count({ where: { userId: user.id } }), 2);
  await assert.rejects(
    prisma.user.create({
      data: {
        email: user.email,
        passwordHash: "another-not-real-password-hash",
        status: UserStatus.INACTIVE,
      },
    }),
  );
  await assert.rejects(
    prisma.userRole.create({
      data: { userId: user.id, roleId: firstRole.id },
    }),
  );
});

void test("each school profile has a one-to-one relation by profile type", async () => {
  const users = await Promise.all(
    ["teacher", "student", "guardian"].map((profileType) =>
      prisma.user.create({
        data: {
          email: `${profileType}@example.edu`,
          passwordHash: "not-a-real-password-hash",
          status: UserStatus.ACTIVE,
        },
      }),
    ),
  );

  const [teacher, student, guardian] = users;
  assert.ok(teacher);
  assert.ok(student);
  assert.ok(guardian);
  await prisma.teacherProfile.create({ data: { userId: teacher.id } });
  await prisma.studentProfile.create({ data: { userId: student.id } });
  await prisma.guardianProfile.create({ data: { userId: guardian.id } });

  assert.equal(await prisma.teacherProfile.count(), 1);
  assert.equal(await prisma.studentProfile.count(), 1);
  assert.equal(await prisma.guardianProfile.count(), 1);
  await assert.rejects(
    prisma.teacherProfile.create({ data: { userId: teacher.id } }),
  );
});

void test("role seed is idempotent", async () => {
  await seedRoles(prisma);
  await seedRoles(prisma);

  const roles = await prisma.role.findMany({
    select: { code: true },
  });

  assert.deepEqual(
    roles.map(({ code }) => code).sort(),
    [RoleCode.ADMIN, RoleCode.GUARDIAN, RoleCode.STUDENT, RoleCode.TEACHER],
  );
});
