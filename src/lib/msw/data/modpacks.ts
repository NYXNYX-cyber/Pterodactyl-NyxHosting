import type { MockPlugin } from "./plugins";

export const mockModpacks: MockPlugin[] = [
  {
    slug: "all-the-mods-9", title: "All the Mods 9", description: "Packed with over 400 mods. Quests, tech, magic, exploration — the ultimate kitchen-sink pack.",
    author: "ATM Team", iconUrl: "https://cdn.modrinth.com/data/atm9/icon.png", downloads: 3200000, follows: 4200,
    updatedAt: "2026-07-03T18:00:00Z", createdAt: "2023-06-01T00:00:00Z",
    categories: ["technology", "magic", "quests"], clientSide: "required", serverSide: "required",
    body: "All the Mods 9 is the latest iteration of the legendary ATM series. With over 400 mods, expansive quest lines, and a balanced progression system.\n\n## Features\n- 400+ mods\n- Extensive quest system\n- Tech: Mekanism, Create, Thermal\n- Magic: Ars Nouveau, Botania, Occultism\n- Custom endgame content\n\n## Requirements\n- 8GB+ RAM recommended\n- Forge 1.20.1",
    versions: [{
      id: "atm1", name: "ATM9 1.0.8", versionNumber: "1.0.8",
      gameVersions: ["1.20.1"], loaders: ["forge"], downloads: 1200000,
      datePublished: "2026-07-03T18:00:00Z",
      files: [
        { name: "ATM9-1.0.8.zip", url: "#", size: 420000000 },
      ]
    }],
  },
  {
    slug: "better-mc", title: "Better MC", description: "Transform vanilla Minecraft with 250+ mods. New biomes, structures, dungeons, and QoL features.",
    author: "LunaPixel", iconUrl: "https://cdn.modrinth.com/data/better-mc/icon.png", downloads: 4200000, follows: 5600,
    updatedAt: "2026-07-06T10:00:00Z", createdAt: "2020-11-01T00:00:00Z",
    categories: ["adventure", "worldgen", "quests"], clientSide: "required", serverSide: "required",
    body: "Better MC is a comprehensive modpack that enhances every aspect of Minecraft without changing its core identity.\n\n## Features\n- 250+ mods balanced for vanilla+ experience\n- New biomes and terrain generation\n- Dungeons and structures to explore\n- Quest book with over 500 quests\n- Performance optimizations\n\n## Requirements\n- 4GB+ RAM\n- Forge/Fabric 1.20.1, 1.21",
    versions: [{
      id: "bmc1", name: "Better MC 26.5", versionNumber: "26.5",
      gameVersions: ["1.21", "1.20.1"], loaders: ["forge", "fabric"], downloads: 1800000,
      datePublished: "2026-07-06T10:00:00Z",
      files: [{ name: "Better-MC-1.21-26.5.zip", url: "#", size: 350000000 }]
    }],
  },
  {
    slug: "fabulously-optimized", title: "Fabulously Optimized", description: "Performance-focused modpack. Better FPS with shader support, while keeping vanilla experience.",
    author: "Fabulously Optimized Team", iconUrl: "https://cdn.modrinth.com/data/fabulously-optimized/icon.png", downloads: 5600000, follows: 6800,
    updatedAt: "2026-07-08T16:00:00Z", createdAt: "2021-09-01T00:00:00Z",
    categories: ["optimization", "utility"], clientSide: "required", serverSide: "unsupported",
    body: "Fabulously Optimized is a simple modpack focused on performance and graphics improvements.\n\n## Features\n- Sodium + Iris for max FPS + shaders\n- 50+ optimization mods\n- Vanilla experience preserved\n- Built-in shader pack\n\n## Requirements\n- Fabric 1.21",
    versions: [{
      id: "fo1", name: "FO 6.4.1", versionNumber: "6.4.1",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1"],
      loaders: ["fabric"], downloads: 2100000,
      datePublished: "2026-07-08T16:00:00Z",
      files: [{ name: "Fabulously-Optimized-6.4.1.mrpack", url: "#", size: 25000000 }]
    }],
  },
  {
    slug: "rlcraft", title: "RLCraft", description: "The hardest modpack. Realistic survival with thirst, temperature, dragons, and permadeath options.",
    author: "Shivaxi", iconUrl: "https://cdn.modrinth.com/data/rlcraft/icon.png", downloads: 6800000, follows: 8900,
    updatedAt: "2026-05-15T20:00:00Z", createdAt: "2018-09-01T00:00:00Z",
    categories: ["adventure", "magic", "challenging"], clientSide: "required", serverSide: "required",
    body: "RLCraft is a realistic survival modpack. You will die. A lot.\n\n## Features\n- Realistic mechanics: thirst, temperature, injuries\n- Dragons that destroy everything\n- Lycanites mobs (brutal enemies)\n- Skill system\n- Dungeon crawling\n\n## Requirements\n- 4GB+ RAM\n- Forge 1.12.2",
    versions: [{
      id: "rl1", name: "RLCraft 2.9.3", versionNumber: "2.9.3",
      gameVersions: ["1.12.2"], loaders: ["forge"], downloads: 3400000,
      datePublished: "2026-05-15T20:00:00Z",
      files: [{ name: "RLCraft-2.9.3.zip", url: "#", size: 580000000 }]
    }],
  },
  {
    slug: "stoneblock-3", title: "Stoneblock 3", description: "Start in a world of solid stone. Mine through layers, complete quests, and reach the surface.",
    author: "FTB Team", iconUrl: "https://cdn.modrinth.com/data/stoneblock-3/icon.png", downloads: 1800000, follows: 2800,
    updatedAt: "2026-04-01T12:00:00Z", createdAt: "2023-01-01T00:00:00Z",
    categories: ["technology", "quests"], clientSide: "required", serverSide: "required",
    body: "Stoneblock 3 traps you in a world completely filled with stone. Break through with tech and automation.\n\n## Requirements\n- 4GB+ RAM\n- Forge 1.18.2",
    versions: [{
      id: "sb1", name: "Stoneblock 3 1.10.1", versionNumber: "1.10.1",
      gameVersions: ["1.18.2"], loaders: ["forge"], downloads: 780000,
      datePublished: "2026-04-01T12:00:00Z",
      files: [{ name: "Stoneblock-3-1.10.1.zip", url: "#", size: 320000000 }]
    }],
  },
  {
    slug: "skyfactory-4", title: "SkyFactory 4", description: "Survive on a single tree in the void. Build factories, automate everything, and conquer the sky.",
    author: "Darkosto", iconUrl: "https://cdn.modrinth.com/data/skyfactory-4/icon.png", downloads: 2500000, follows: 3400,
    updatedAt: "2026-03-20T14:00:00Z", createdAt: "2020-04-01T00:00:00Z",
    categories: ["technology", "quests"], clientSide: "required", serverSide: "required",
    body: "SkyFactory 4 offers a brand new skyblock experience. Automate resource production with trees, machines, and magic.\n\n## Requirements\n- 3GB+ RAM\n- Forge 1.12.2",
    versions: [{
      id: "sf1", name: "SkyFactory 4 4.2.4", versionNumber: "4.2.4",
      gameVersions: ["1.12.2"], loaders: ["forge"], downloads: 1100000,
      datePublished: "2026-03-20T14:00:00Z",
      files: [{ name: "SkyFactory-4-4.2.4.zip", url: "#", size: 280000000 }]
    }],
  },
];

export const mockModpackCategories = [
  { name: "technology", label: "Technology" },
  { name: "magic", label: "Magic" },
  { name: "quests", label: "Quests" },
  { name: "adventure", label: "Adventure" },
  { name: "worldgen", label: "World Gen" },
  { name: "optimization", label: "Optimization" },
  { name: "challenging", label: "Challenging" },
  { name: "utility", label: "Utility" },
];
