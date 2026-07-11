import { NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { SessionData, sessionOptions } from "@/lib/session/options";
import { callClientApi } from "@/lib/ptero/client";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string; allocId: string }> }
) {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    if (!session.apiKey) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { id, allocId } = await params;
    const { notes } = await request.json() as { notes?: string };
    const key = session.apiKey === "dev-bypass"
      ? process.env.PTERO_CLIENT_KEY || process.env.PTERO_APPLICATION_KEY || session.apiKey
      : session.apiKey;
    await callClientApi(`/servers/${id}/network/allocations/${allocId}`, key, {
      method: "POST",
      body: JSON.stringify({ notes: notes || "" }),
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500 });
  }
}
