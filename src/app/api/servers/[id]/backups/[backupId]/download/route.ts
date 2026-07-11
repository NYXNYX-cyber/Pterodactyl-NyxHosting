import { NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { SessionData, sessionOptions } from "@/lib/session/options";
import { callClientApi } from "@/lib/ptero/client";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string; backupId: string }> }
) {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    if (!session.apiKey) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, backupId } = await params;
    const key = session.apiKey === "dev-bypass"
      ? process.env.PTERO_CLIENT_KEY || process.env.PTERO_APPLICATION_KEY || session.apiKey
      : session.apiKey;

    const res = await callClientApi(`/servers/${id}/backups/${backupId}/download`, key);
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to get download URL";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
