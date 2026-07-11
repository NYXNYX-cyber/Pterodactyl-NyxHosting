import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { createHash, randomBytes, timingSafeEqual } from "crypto";
import { SessionData, sessionOptions } from "@/lib/session/options";

const prisma = new PrismaClient();

function hashPassword(password: string, salt: string): string {
  return createHash("sha256").update(salt + password).digest("hex");
}

async function findUser(email: string) {
  try {
    return await prisma.user.findUnique({ where: { email } });
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const { email, password } = (await request.json()) as { email?: string; password?: string };
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 });
    }

    const user = await findUser(email.toLowerCase().trim());
    if (!user) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const [salt, storedHash] = user.passwordHash.split(":");
    const inputHash = hashPassword(password, salt);

    if (!salt || !storedHash || inputHash !== storedHash) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const apiKey = process.env.PTERO_CLIENT_KEY || process.env.PTERO_APPLICATION_KEY || "";

    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    session.userId = user.id;
    session.username = user.username;
    session.email = user.email;
    session.apiKey = apiKey;
    await session.save();

    return NextResponse.json({ username: user.username, email: user.email });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
