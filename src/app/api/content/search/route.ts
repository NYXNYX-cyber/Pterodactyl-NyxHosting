import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query") || "";
  const facets = searchParams.get("facets") || "";
  const offset = searchParams.get("offset") || "0";
  const limit = searchParams.get("limit") || "12";
  const index = searchParams.get("index") || "relevance";

  const modrinthUrl = new URL("https://api.modrinth.com/v2/search");
  modrinthUrl.searchParams.set("query", query);
  modrinthUrl.searchParams.set("facets", facets);
  modrinthUrl.searchParams.set("offset", offset);
  modrinthUrl.searchParams.set("limit", limit);
  modrinthUrl.searchParams.set("index", index);

  try {
    const res = await fetch(modrinthUrl.toString(), {
      headers: { "User-Agent": process.env.MODRINTH_USER_AGENT || "NyxHostingPanel/1.0" },
    });

    if (!res.ok) {
      return NextResponse.json({ error: `Modrinth API error: ${res.status}` }, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Failed to contact Modrinth API" }, { status: 502 });
  }
}
