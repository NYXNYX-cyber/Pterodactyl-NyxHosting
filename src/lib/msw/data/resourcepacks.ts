import type { MockPlugin } from "./plugins";

export const mockResourcepacks: MockPlugin[] = [
  {
    slug: "faithful-64x", title: "Faithful 64x", description: "Double the resolution, keep the vanilla feel. The most popular faithful resource pack.",
    author: "Faithful Team", iconUrl: "https://cdn.modrinth.com/data/faithful/icon.png", downloads: 8500000, follows: 9500,
    updatedAt: "2026-07-02T10:00:00Z", createdAt: "2011-05-01T00:00:00Z",
    categories: ["resourcepack"], clientSide: "required", serverSide: "unsupported",
    body: "Faithful 64x doubles the resolution of default Minecraft textures while keeping the vanilla aesthetic.\n\n## Features\n- 64x resolution textures\n- Matches vanilla style exactly\n- Connected textures\n- Custom models for some blocks\n\n## Requirements\n- OptiFine, Iris, or Sodium\n- 1.17+",
    versions: [{
      id: "ff1", name: "Faithful 64x 1.21-r1", versionNumber: "r1",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1", "1.19.4"],
      loaders: ["vanilla"], downloads: 2800000,
      datePublished: "2026-07-02T10:00:00Z", files: [{ name: "Faithful-64x-1.21.zip", url: "#", size: 42000000 }]
    }],
  },
  {
    slug: "stay-true", title: "Stay True", description: "Enhanced vanilla textures with connected grass, custom leaves, and subtle visual improvements.",
    author: "haimcyfly", iconUrl: "https://cdn.modrinth.com/data/stay-true/icon.png", downloads: 3200000, follows: 4100,
    updatedAt: "2026-06-25T14:00:00Z", createdAt: "2020-08-01T00:00:00Z",
    categories: ["resourcepack"], clientSide: "required", serverSide: "unsupported",
    body: "Stay True enhances vanilla Minecraft textures with subtle improvements while keeping the original style.\n\n## Requirements\n- 1.17+",
    versions: [{
      id: "st1", name: "Stay True 4.2", versionNumber: "4.2",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1"],
      loaders: ["vanilla"], downloads: 1200000,
      datePublished: "2026-06-25T14:00:00Z", files: [{ name: "Stay-True-4.2.zip", url: "#", size: 18000000 }]
    }],
  },
  {
    slug: "fresh-animations", title: "Fresh Animations", description: "Dynamic, fluid player and mob animations. Creepers actually crawl, villagers actually gesture.",
    author: "FreshLX", iconUrl: "https://cdn.modrinth.com/data/fresh-animations/icon.png", downloads: 2800000, follows: 3800,
    updatedAt: "2026-07-01T18:00:00Z", createdAt: "2021-03-01T00:00:00Z",
    categories: ["resourcepack"], clientSide: "required", serverSide: "unsupported",
    body: "Fresh Animations overhauls entity animations to be more dynamic and expressive.\n\n## Requirements\n- OptiFine or Entity Model Features\n- 1.17+",
    versions: [{
      id: "fa1", name: "Fresh Animations 1.9.2", versionNumber: "1.9.2",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1", "1.19.4"],
      loaders: ["vanilla"], downloads: 980000,
      datePublished: "2026-07-01T18:00:00Z", files: [{ name: "Fresh-Animations-1.9.2.zip", url: "#", size: 3200000 }]
    }],
  },
  {
    slug: "bare-bones", title: "Bare Bones", description: "Clean, simple, plastic-style textures. Perfect for cartoon-ish aesthetics and trailers.",
    author: "RobotPants", iconUrl: "https://cdn.modrinth.com/data/bare-bones/icon.png", downloads: 2100000, follows: 2900,
    updatedAt: "2026-06-15T12:00:00Z", createdAt: "2020-12-01T00:00:00Z",
    categories: ["resourcepack"], clientSide: "required", serverSide: "unsupported",
    body: "Bare Bones strips textures down to clean, simple, flat colors for a unique cartoon look.\n\n## Requirements\n- 1.17+",
    versions: [{
      id: "bb1", name: "Bare Bones 1.21", versionNumber: "1.21",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1"],
      loaders: ["vanilla"], downloads: 850000,
      datePublished: "2026-06-15T12:00:00Z", files: [{ name: "Bare-Bones-1.21.zip", url: "#", size: 12000000 }]
    }],
  },
  {
    slug: "complementary-reimagined", title: "Complementary Reimagined", description: "The most popular shader for Minecraft. Stunning visuals with excellent performance.",
    author: "EminGTR", iconUrl: "https://cdn.modrinth.com/data/complementary/icon.png", downloads: 4500000, follows: 6700,
    updatedAt: "2026-07-05T20:00:00Z", createdAt: "2022-01-01T00:00:00Z",
    categories: ["resourcepack"], clientSide: "required", serverSide: "unsupported",
    body: "Complementary Reimagined is a shader pack designed for excellent visuals and performance.\n\n## Features\n- Dynamic lighting and shadows\n- Water reflections and caustics\n- Volumetric clouds\n- PBR support\n\n## Requirements\n- Iris or OptiFine\n- 1.17+",
    versions: [{
      id: "cr1", name: "Complementary Reimagined r5.3", versionNumber: "r5.3",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1", "1.19.4"],
      loaders: ["vanilla"], downloads: 1500000,
      datePublished: "2026-07-05T20:00:00Z", files: [{ name: "ComplementaryReimagined-r5.3.zip", url: "#", size: 8500000 }]
    }],
  },
  {
    slug: "default-dark-mode", title: "Default Dark Mode", description: "Dark mode themed GUI for Minecraft. Easier on the eyes during late-night sessions.",
    author: "nepJr", iconUrl: "https://cdn.modrinth.com/data/dark-mode/icon.png", downloads: 1800000, follows: 2400,
    updatedAt: "2026-06-20T08:00:00Z", createdAt: "2022-06-01T00:00:00Z",
    categories: ["resourcepack"], clientSide: "required", serverSide: "unsupported",
    body: "Default Dark Mode applies a dark theme to all Minecraft GUIs while keeping the vanilla font and style.\n\n## Requirements\n- 1.17+",
    versions: [{
      id: "dd1", name: "Default Dark Mode 1.21.1", versionNumber: "1.21.1",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1", "1.19.4"],
      loaders: ["vanilla"], downloads: 680000,
      datePublished: "2026-06-20T08:00:00Z", files: [{ name: "Default-Dark-Mode-1.21.1.zip", url: "#", size: 5000000 }]
    }],
  },
];

export const mockResourcepackCategories = [
  { name: "resourcepack", label: "Resource Pack" },
];
