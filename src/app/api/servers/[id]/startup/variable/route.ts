import { NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { SessionData, sessionOptions } from "@/lib/session/options";
import { callClientApi } from "@/lib/ptero/client";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    if (!session.apiKey) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { id } = await params;
    const { key: varKey, value } = await request.json() as { key?: string; value?: string };
    if (!varKey) return NextResponse.json({ error: "key required" }, { status: 400 });
    const apiKey = session.apiKey === "dev-bypass"
      ? process.env.PTERO_CLIENT_KEY || process.env.PTERO_APPLICATION_KEY || session.apiKey
      : session.apiKey;
    const res = await callClientApi(`/servers/${id}/startup/variable`, apiKey, {
      method: "PUT",
      body: JSON.stringify({ key: varKey, value }),
    });
    return NextResponse.json(await res.json());
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500 });
  }
}
