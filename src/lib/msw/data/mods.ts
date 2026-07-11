import type { MockPlugin } from "./plugins";

export const mockMods: MockPlugin[] = [
  {
    slug: "sodium", title: "Sodium", description: "A modern rendering engine for Minecraft which greatly improves performance and graphical quality.",
    author: "jellysquid3", iconUrl: "https://cdn.modrinth.com/data/sodium/icon.png", downloads: 11200000, follows: 9800,
    updatedAt: "2026-07-05T14:00:00Z", createdAt: "2020-12-01T00:00:00Z",
    categories: ["optimization"], clientSide: "required", serverSide: "unsupported",
    body: "Sodium is a free and open-source rendering engine replacement for the Minecraft client that greatly improves frame rates, reduces micro-stutter, and fixes graphical issues.\n\n## Features\n- Massive FPS boost (2-5x on most systems)\n- Reduced stuttering and lag spikes\n- Advanced render optimizations\n- Built-in performance metrics overlay\n\n## Requirements\n- Fabric or Quilt loader\n- 1.19.x - 1.21.x",
    versions: [{
      id: "sod1", name: "Sodium 0.6.6", versionNumber: "0.6.6",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1", "1.19.4"],
      loaders: ["fabric", "quilt"], downloads: 3800000,
      datePublished: "2026-07-05T14:00:00Z", files: [{ name: "sodium-fabric-0.6.6.jar", url: "#", size: 980000 }]
    }],
  },
  {
    slug: "iris", title: "Iris Shaders", description: "A modern shader mod for Minecraft intended to be compatible with existing OptiFine shader packs.",
    author: "IrisShaders", iconUrl: "https://cdn.modrinth.com/data/iris/icon.png", downloads: 8700000, follows: 7200,
    updatedAt: "2026-06-28T12:00:00Z", createdAt: "2021-07-01T00:00:00Z",
    categories: ["optimization", "cosmetic"], clientSide: "required", serverSide: "unsupported",
    body: "Iris Shaders brings shader support to modern Minecraft. Works with Sodium for the best performance.\n\n## Requirements\n- Fabric/Quilt\n- Sodium",
    versions: [{
      id: "ir1", name: "Iris 1.8.3", versionNumber: "1.8.3",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1"],
      loaders: ["fabric", "quilt"], downloads: 2900000,
      datePublished: "2026-06-28T12:00:00Z", files: [{ name: "iris-1.8.3.jar", url: "#", size: 2100000 }]
    }],
  },
  {
    slug: "jei", title: "Just Enough Items", description: "View items and recipes in your inventory. The essential recipe viewer mod.",
    author: "mezz", iconUrl: "https://cdn.modrinth.com/data/jei/icon.png", downloads: 15800000, follows: 12500,
    updatedAt: "2026-07-07T10:00:00Z", createdAt: "2015-09-01T00:00:00Z",
    categories: ["utility"], clientSide: "required", serverSide: "unsupported",
    body: "JEI is an item and recipe viewing mod for Minecraft, built from the ground up for stability and performance.\n\n## Features\n- View all items in the game\n- See item recipes and uses\n- Search by name or @mod\n- Cheat mode (creative)\n\n## Requirements\n- Fabric/Forge/NeoForge\n- 1.19.x - 1.21.x",
    versions: [{
      id: "je1", name: "JEI 19.21.0.126", versionNumber: "19.21.0.126",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1", "1.19.4"],
      loaders: ["fabric", "forge", "neoforge"], downloads: 5200000,
      datePublished: "2026-07-07T10:00:00Z", files: [{ name: "jei-1.21-fabric-19.21.0.126.jar", url: "#", size: 1250000 }]
    }],
  },
  {
    slug: "journeymap", title: "JourneyMap", description: "Real-time mapping in-game or in a web browser as you explore. Mark waypoints and see mobs.",
    author: "mysticdrew", iconUrl: "https://cdn.modrinth.com/data/journeymap/icon.png", downloads: 9800000, follows: 8100,
    updatedAt: "2026-06-20T16:00:00Z", createdAt: "2013-04-01T00:00:00Z",
    categories: ["utility"], clientSide: "required", serverSide: "unsupported",
    body: "JourneyMap is a client+server mod for Forge, Fabric, and NeoForge which maps your Minecraft world in real-time.\n\n## Requirements\n- Fabric/Forge\n- 1.18.x - 1.21.x",
    versions: [{
      id: "jm1", name: "JourneyMap 6.1.2", versionNumber: "6.1.2",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1", "1.19.4", "1.18.2"],
      loaders: ["fabric", "forge", "neoforge"], downloads: 2100000,
      datePublished: "2026-06-20T16:00:00Z", files: [{ name: "journeymap-6.1.2-fabric.jar", url: "#", size: 2800000 }]
    }],
  },
  {
    slug: "create", title: "Create", description: "Aesthetics and automation. Build complex machines and beautiful contraptions with gears, belts, and more.",
    author: "simibubi", iconUrl: "https://cdn.modrinth.com/data/create/icon.png", downloads: 13500000, follows: 11200,
    updatedAt: "2026-07-01T08:00:00Z", createdAt: "2020-03-01T00:00:00Z",
    categories: ["technology", "transportation"], clientSide: "required", serverSide: "required",
    body: "Create is a mod offering a variety of tools and blocks for building, decoration, and aesthetic automation.\n\n## Features\n- Kinetic power (rotational force)\n- Mechanical crafting\n- Moving contraptions\n- Trains and railways\n\n## Requirements\n- Forge/Fabric\n- Flywheel (bundled)",
    versions: [{
      id: "cr1", name: "Create 6.0.3", versionNumber: "6.0.3",
      gameVersions: ["1.20.1", "1.19.2", "1.18.2"],
      loaders: ["forge", "fabric"], downloads: 4500000,
      datePublished: "2026-07-01T08:00:00Z", files: [{ name: "create-1.20.1-6.0.3.jar", url: "#", size: 12800000 }]
    }],
  },
  {
    slug: "farmers-delight", title: "Farmer's Delight", description: "Expands farming and cooking with new crops, meals, and a cooking pot system.",
    author: "vectorwing", iconUrl: "https://cdn.modrinth.com/data/farmers-delight/icon.png", downloads: 7200000, follows: 6100,
    updatedAt: "2026-06-15T10:00:00Z", createdAt: "2020-09-01T00:00:00Z",
    categories: ["food"], clientSide: "required", serverSide: "required",
    body: "Farmer's Delight is a mod that gently expands farming and cooking in Minecraft.\n\n## Features\n- New crops: tomato, cabbage, onion, rice\n- Cooking Pot for multi-ingredient meals\n- Cutting Board tool\n- Stove and skillet\n\n## Requirements\n- Forge/Fabric\n- 1.19.x - 1.21.x",
    versions: [{
      id: "fd1", name: "Farmer's Delight 1.2.7", versionNumber: "1.2.7",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1", "1.19.4"],
      loaders: ["forge", "fabric", "neoforge"], downloads: 1800000,
      datePublished: "2026-06-15T10:00:00Z", files: [{ name: "FarmersDelight-1.21-1.2.7.jar", url: "#", size: 4200000 }]
    }],
  },
  {
    slug: "biomes-o-plenty", title: "Biomes O' Plenty", description: "Adds 50+ unique biomes to enhance your world with new trees, plants, and terrain.",
    author: "Glitchfiend", iconUrl: "https://cdn.modrinth.com/data/biomes-o-plenty/icon.png", downloads: 10500000, follows: 8900,
    updatedAt: "2026-06-25T14:00:00Z", createdAt: "2014-01-01T00:00:00Z",
    categories: ["worldgen", "adventure"], clientSide: "required", serverSide: "required",
    body: "Biomes O' Plenty is an expansive biome mod for Minecraft that adds a whole host of new and unique biomes.\n\n## Requirements\n- Forge/Fabric/NeoForge\n- TerraBlender (Fabric)\n- 1.20.x - 1.21.x",
    versions: [{
      id: "bo1", name: "Biomes O' Plenty 21.0.1.7", versionNumber: "21.0.1.7",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1"],
      loaders: ["forge", "fabric", "neoforge"], downloads: 2400000,
      datePublished: "2026-06-25T14:00:00Z", files: [{ name: "BiomesOPlenty-1.21-21.0.1.7.jar", url: "#", size: 8500000 }]
    }],
  },
  {
    slug: "quark", title: "Quark", description: "A fully modular mod that adds small, vanilla-like features to enhance your Minecraft experience.",
    author: "Vazkii", iconUrl: "https://cdn.modrinth.com/data/quark/icon.png", downloads: 7800000, follows: 6200,
    updatedAt: "2026-06-01T12:00:00Z", createdAt: "2016-09-01T00:00:00Z",
    categories: ["utility", "building"], clientSide: "required", serverSide: "required",
    body: "Quark is a mod that aims to enhance the vanilla Minecraft experience without compromising its core feel.\n\n## Features\n- 200+ small features, all toggleable\n- New building blocks\n- Quality of life improvements\n- Entity and mob tweaks\n\n## Requirements\n- Forge/Fabric\n- 1.19.x - 1.21.x",
    versions: [{
      id: "qk1", name: "Quark 4.0-474", versionNumber: "4.0-474",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1", "1.19.4"],
      loaders: ["forge", "fabric"], downloads: 1600000,
      datePublished: "2026-06-01T12:00:00Z", files: [{ name: "Quark-4.0-474.jar", url: "#", size: 5400000 }]
    }],
  },
];

export const mockModCategories = [
  { name: "optimization", label: "Optimization" },
  { name: "utility", label: "Utility" },
  { name: "technology", label: "Technology" },
  { name: "food", label: "Food" },
  { name: "worldgen", label: "World Gen" },
  { name: "adventure", label: "Adventure" },
  { name: "building", label: "Building" },
  { name: "cosmetic", label: "Cosmetic" },
  { name: "transportation", label: "Transportation" },
];
