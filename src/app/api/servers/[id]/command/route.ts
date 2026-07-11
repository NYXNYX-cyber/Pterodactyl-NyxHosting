import { NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { SessionData, sessionOptions } from "@/lib/session/options";
import { callClientApi } from "@/lib/ptero/client";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    if (!session.apiKey) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const { command } = (await request.json()) as { command?: string };

    if (!command || !command.trim()) {
      return NextResponse.json({ error: "Command required" }, { status: 400 });
    }

    const key = session.apiKey === "dev-bypass"
      ? process.env.PTERO_CLIENT_KEY || process.env.PTERO_APPLICATION_KEY || session.apiKey
      : session.apiKey;

    await callClientApi(`/servers/${id}/command`, key, {
      method: "POST",
      body: JSON.stringify({ command: command.trim() }),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to send command";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
