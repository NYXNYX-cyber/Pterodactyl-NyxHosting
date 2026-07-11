import { NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { SessionData, sessionOptions } from "@/lib/session/options";
import { callClientApi } from "@/lib/ptero/client";

async function getKey() {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  if (!session.apiKey) return null;
  return session.apiKey === "dev-bypass"
    ? process.env.PTERO_CLIENT_KEY || process.env.PTERO_APPLICATION_KEY || session.apiKey
    : session.apiKey;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const key = await getKey();
  if (!key) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  try {
    const res = await callClientApi(`/servers/${id}/users`, key);
    return NextResponse.json(await res.json());
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const key = await getKey();
  if (!key) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const { email, permissions } = await request.json() as { email?: string; permissions?: string[] };
  if (!email) return NextResponse.json({ error: "email required" }, { status: 400 });
  try {
    const res = await callClientApi(`/servers/${id}/users`, key, {
      method: "POST",
      body: JSON.stringify({ email, permissions: permissions || [] }),
    });
    return NextResponse.json(await res.json());
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500 });
  }
}
