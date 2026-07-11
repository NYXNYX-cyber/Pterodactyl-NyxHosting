import { NextResponse } from "next/server";
import { eggCatalog, CATEGORIES } from "@/lib/eggs/catalog";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: serverId } = await params;

  const eggs = Object.values(eggCatalog).map((egg) => ({
    id: egg.id,
    name: egg.name,
    description: egg.description,
    category: egg.category,
    dockerImages: egg.dockerImages,
    defaultDocker: egg.defaultDocker,
    features: egg.features,
  }));

  return NextResponse.json({
    serverId,
    eggs,
    categories: CATEGORIES.map((c) => ({ key: c.key, label: c.label })),
  });
}
