import { NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { SessionData, sessionOptions } from "@/lib/session/options";
import { callClientApi, callApplicationApi } from "@/lib/ptero/client";
import type { ServerListItem } from "@/lib/ptero/types";

export async function GET() {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    if (!session.apiKey) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    let servers: ServerListItem[];

    if (process.env.NODE_ENV === "development" && session.apiKey === "dev-bypass") {
      const res = await callApplicationApi("/servers?per_page=50");
      const body = await res.json();
      servers = (body.data || []).map(
        (entry: { attributes: Record<string, unknown> }) => ({
          uuid: entry.attributes.uuid,
          identifier: entry.attributes.identifier,
          name: entry.attributes.name,
          description: entry.attributes.description || "",
          limits: entry.attributes.limits,
          feature_limits: entry.attributes.feature_limits,
          is_owner: true,
        })
      );
    } else {
      const res = await callClientApi("", session.apiKey);
      const body = await res.json();
      servers = (body.data || []).map(
        (entry: { attributes: Record<string, unknown> }) => ({
          uuid: entry.attributes.uuid,
          identifier: entry.attributes.identifier,
          name: entry.attributes.name,
          description: entry.attributes.description || "",
          limits: entry.attributes.limits,
          feature_limits: entry.attributes.feature_limits,
          is_owner: entry.attributes.server_owner,
        })
      );
    }

    return NextResponse.json({ servers });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch servers";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
