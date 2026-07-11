import { PrismaClient } from "@prisma/client";
import { createHash, randomBytes } from "crypto";

const prisma = new PrismaClient();

function hashPassword(password: string, salt: string): string {
  return createHash("sha256").update(salt + password).digest("hex");
}

async function main() {
  const email = process.env.ADMIN_EMAIL || "admin@raehost.id";
  const password = process.env.ADMIN_PASSWORD || "RaehostAdmin123!";
  const username = process.env.ADMIN_USERNAME || "raehostadmin";

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log(`User ${email} already exists, skipping seed.`);
    return;
  }

  const salt = randomBytes(16).toString("hex");
  const passwordHash = `${salt}:${hashPassword(password, salt)}`;

  const user = await prisma.user.create({
    data: { email, username, passwordHash },
  });

  console.log(`Created user: ${user.email} (${user.username})`);
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
