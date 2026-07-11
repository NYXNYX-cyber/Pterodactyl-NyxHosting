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
  request: Request,
  { params }: { params: Promise<{ id: string; scheduleId: string; taskId: string }> }
) {
  const key = await getKey();
  if (!key) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, scheduleId, taskId } = await params;
  const body = await request.json();
  try {
    const res = await callClientApi(`/servers/${id}/schedules/${scheduleId}/tasks/${taskId}`, key, { method: "POST", body: JSON.stringify(body) });
    return NextResponse.json(await res.json().catch(() => ({ success: true })));
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string; scheduleId: string; taskId: string }> }
) {
  const key = await getKey();
  if (!key) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, scheduleId, taskId } = await params;
  try {
    await callClientApi(`/servers/${id}/schedules/${scheduleId}/tasks/${taskId}`, key, { method: "DELETE" });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500 });
  }
}
