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

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string; userId: string }> }
) {
  const key = await getKey();
  if (!key) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, userId } = await params;
  const { permissions } = await request.json() as { permissions?: string[] };
  try {
    await callClientApi(`/servers/${id}/users/${userId}`, key, {
      method: "PATCH",
      body: JSON.stringify({ permissions: permissions || [] }),
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string; userId: string }> }
) {
  const key = await getKey();
  if (!key) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, userId } = await params;
  try {
    await callClientApi(`/servers/${id}/users/${userId}`, key, { method: "DELETE" });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500 });
  }
}
