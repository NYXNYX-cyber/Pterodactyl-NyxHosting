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

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string; allocId: string }> }
) {
  const key = await getKey();
  if (!key) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, allocId } = await params;
  try {
    await callClientApi(`/servers/${id}/network/allocations/${allocId}/primary`, key, { method: "POST" });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500 });
  }
}
