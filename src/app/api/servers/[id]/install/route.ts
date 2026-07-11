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
    const { url, filename, directory } = (await request.json()) as {
      url?: string;
      filename?: string;
      directory?: string;
    };

    if (!url || !filename) {
      return NextResponse.json({ error: "url and filename required" }, { status: 400 });
    }

    const key = session.apiKey === "dev-bypass"
      ? process.env.PTERO_CLIENT_KEY || process.env.PTERO_APPLICATION_KEY || session.apiKey
      : session.apiKey;

    const targetDir = directory || "";
    const remotePath = targetDir ? `${targetDir}/${filename}` : filename;

    const downloadRes = await fetch(url, {
      headers: { "User-Agent": process.env.MODRINTH_USER_AGENT || "NyxHostingPanel/1.0" },
    });

    if (!downloadRes.ok) {
      return NextResponse.json({ error: `Download failed: ${downloadRes.status}` }, { status: 502 });
    }

    await callClientApi(
      `/servers/${id}/files/write?file=${encodeURIComponent(remotePath)}`,
      key,
      {
        method: "POST",
        body: await downloadRes.arrayBuffer(),
        headers: {
          "Content-Type": "application/octet-stream",
        },
      }
    );

    return NextResponse.json({ success: true, path: remotePath });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to install";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
