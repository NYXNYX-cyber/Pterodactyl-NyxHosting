import { NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { SessionData, sessionOptions } from "@/lib/session/options";
import { callClientApi } from "@/lib/ptero/client";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    if (!session.apiKey) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { id } = await params;
    const key = session.apiKey === "dev-bypass"
      ? process.env.PTERO_CLIENT_KEY || process.env.PTERO_APPLICATION_KEY || session.apiKey
      : session.apiKey;
    const res = await callClientApi(`/servers/${id}/schedules`, key);
    return NextResponse.json(await res.json());
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    if (!session.apiKey) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { id } = await params;
    const body = await request.json();
    const key = session.apiKey === "dev-bypass"
      ? process.env.PTERO_CLIENT_KEY || process.env.PTERO_APPLICATION_KEY || session.apiKey
      : session.apiKey;
    const res = await callClientApi(`/servers/${id}/schedules`, key, { method: "POST", body: JSON.stringify(body) });
    return NextResponse.json(await res.json());
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500 });
  }
}
