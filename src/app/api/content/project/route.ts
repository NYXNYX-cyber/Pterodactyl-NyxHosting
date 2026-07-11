import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  const type = searchParams.get("type") || "project";

  if (!slug) {
    return NextResponse.json({ error: "Slug required" }, { status: 400 });
  }

  const userAgent = process.env.MODRINTH_USER_AGENT || "NyxHostingPanel/1.0";

  try {
    if (type === "versions") {
      const res = await fetch(`https://api.modrinth.com/v2/project/${encodeURIComponent(slug)}/version`, {
        headers: { "User-Agent": userAgent },
      });
      if (!res.ok) return NextResponse.json({ error: `Modrinth API error: ${res.status}` }, { status: res.status });
      return NextResponse.json(await res.json());
    }

    const res = await fetch(`https://api.modrinth.com/v2/project/${encodeURIComponent(slug)}`, {
      headers: { "User-Agent": userAgent },
    });
    if (!res.ok) return NextResponse.json({ error: `Modrinth API error: ${res.status}` }, { status: res.status });
    return NextResponse.json(await res.json());
  } catch {
    return NextResponse.json({ error: "Failed to contact Modrinth API" }, { status: 502 });
  }
}
