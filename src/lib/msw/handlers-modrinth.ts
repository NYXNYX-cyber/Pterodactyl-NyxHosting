import { http, HttpResponse, delay } from "msw";
import { mockPlugins } from "./data/plugins";
import { mockMods } from "./data/mods";
import { mockModpacks } from "./data/modpacks";
import { mockResourcepacks } from "./data/resourcepacks";
import { mockAddons } from "./data/addons";
import type { MockPlugin } from "./data/plugins";

const allContent: Record<string, MockPlugin[]> = {
  plugin: mockPlugins,
  mod: mockMods,
  modpack: mockModpacks,
  resourcepack: mockResourcepacks,
  addon: mockAddons,
};

function getProjectType(facets: string | null): string | null {
  if (!facets) return null;
  try {
    const parsed = JSON.parse(facets);
    if (Array.isArray(parsed) && parsed.length > 0 && Array.isArray(parsed[0]) && parsed[0].length > 0) {
      const val = parsed[0][0] as string;
      if (val.startsWith("project_type:")) return val.replace("project_type:", "");
    }
  } catch {}
  return null;
}

function getVersionFilter(facets: string | null): string[] {
  if (!facets) return [];
  try {
    const parsed = JSON.parse(facets);
    if (Array.isArray(parsed) && parsed.length > 1) {
      const v = parsed[1] as string[];
      if (v?.length) return v.map((s: string) => s.replace("versions:", ""));
    }
  } catch {}
  return [];
}

export const modrinthHandlers = [
  http.get("https://api.modrinth.com/v2/search", async ({ request }) => {
    await delay(400);
    const url = new URL(request.url);
    const q = url.searchParams.get("query")?.toLowerCase() || "";
    const offset = parseInt(url.searchParams.get("offset") || "0");
    const limit = parseInt(url.searchParams.get("limit") || "12");
    const facets = url.searchParams.get("facets");

    const projectType = getProjectType(facets) || "plugin";
    let results = [...(allContent[projectType] || [])];

    if (q) {
      results = results.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.author.toLowerCase().includes(q) ||
          p.slug.toLowerCase().includes(q)
      );
    }

    const versions = getVersionFilter(facets);
    if (versions.length) {
      results = results.filter((p) =>
        p.versions.some((v) => v.gameVersions.some((gv) => versions.includes(gv)))
      );
    }

    const total = results.length;
    const paged = results.slice(offset, offset + limit);

    return HttpResponse.json({
      hits: paged.map((p) => ({
        slug: p.slug,
        title: p.title,
        description: p.description,
        author: p.author,
        icon_url: p.iconUrl,
        downloads: p.downloads,
        follows: p.follows,
        date_created: p.createdAt,
        date_modified: p.updatedAt,
        categories: p.categories,
        client_side: p.clientSide,
        server_side: p.serverSide,
        latest_version: p.versions[0].versionNumber,
        project_type: projectType,
      })),
      offset,
      limit,
      total_hits: total,
    });
  }),

  http.get("https://api.modrinth.com/v2/project/:slug", async ({ params }) => {
    await delay(300);
    let found: MockPlugin | undefined;
    for (const type of Object.keys(allContent)) {
      found = allContent[type].find((p) => p.slug === params.slug);
      if (found) break;
    }
    if (!found) return new HttpResponse(null, { status: 404 });

    return HttpResponse.json({
      slug: found.slug,
      title: found.title,
      description: found.description,
      body: found.body,
      author: found.author,
      icon_url: found.iconUrl,
      downloads: found.downloads,
      follows: found.follows,
      date_created: found.createdAt,
      date_modified: found.updatedAt,
      categories: found.categories,
      client_side: found.clientSide,
      server_side: found.serverSide,
      project_type: "mod",
      game_versions: found.versions.flatMap((v) => v.gameVersions).filter((v, i, a) => a.indexOf(v) === i),
    });
  }),

  http.get("https://api.modrinth.com/v2/project/:slug/version", async ({ params }) => {
    await delay(300);
    let found: MockPlugin | undefined;
    for (const type of Object.keys(allContent)) {
      found = allContent[type].find((p) => p.slug === params.slug);
      if (found) break;
    }
    if (!found) return new HttpResponse(null, { status: 404 });

    return HttpResponse.json(
      found.versions.map((v) => ({
        id: v.id,
        name: v.name,
        version_number: v.versionNumber,
        game_versions: v.gameVersions,
        loaders: v.loaders,
        downloads: v.downloads,
        date_published: v.datePublished,
        files: v.files.map((f) => ({
          filename: f.name,
          url: f.url,
          size: f.size,
        })),
      }))
    );
  }),
];
