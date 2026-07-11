import { NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { SessionData, sessionOptions } from "@/lib/session/options";
import { callApplicationApi, callClientApi } from "@/lib/ptero/client";
import { eggCatalog } from "@/lib/eggs/catalog";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    if (!session.apiKey) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id: serverId } = await params;
    const { eggId } = (await request.json()) as { eggId?: string };

    if (!eggId) {
      return NextResponse.json({ error: "Egg ID required" }, { status: 400 });
    }

    const egg = eggCatalog[eggId];
    if (!egg) {
      return NextResponse.json({ error: "Invalid egg" }, { status: 400 });
    }

    const [nestId, eggNumId] = eggId.split("-").length > 1
      ? [1, parseInt(eggId.split("-")[1])]
      : [1, 1];

    await callApplicationApi(`/servers/${serverId}/startup`, {
      method: "PATCH",
      body: JSON.stringify({
        egg: eggNumId,
        docker_image: egg.defaultDocker,
        startup: "java -Xms128M -XX:MaxRAMPercentage=95.0 -Dterminal.jline=false -Dterminal.ansi=true -jar server.jar",
      }),
    });

    await callClientApi(`/servers/${serverId}/settings/reinstall`, session.apiKey, {
      method: "POST",
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
