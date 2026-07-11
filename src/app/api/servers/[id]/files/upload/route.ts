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
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const directory = (formData.get("directory") as string) || "/";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const key = session.apiKey === "dev-bypass"
      ? process.env.PTERO_CLIENT_KEY || process.env.PTERO_APPLICATION_KEY || session.apiKey
      : session.apiKey;

    const fileName = file.name;
    const dirPath = directory.endsWith("/") ? directory : `${directory}/`;
    const remotePath = `${dirPath}${fileName}`;

    const body = Buffer.from(await file.arrayBuffer());

    await callClientApi(
      `/servers/${id}/files/write?file=${encodeURIComponent(remotePath)}`,
      key,
      {
        method: "POST",
        body,
        headers: {
          "Content-Type": "application/octet-stream",
        },
      }
    );

    return NextResponse.json({ success: true, path: remotePath });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to upload file";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
