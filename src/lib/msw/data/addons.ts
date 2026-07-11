import type { MockPlugin } from "./plugins";

export const mockAddons: MockPlugin[] = [
  {
    slug: "more-tools-addon", title: "More Tools Addon", description: "Adds 30+ new tools, weapons, and armor sets: emerald, copper, amethyst, and more.",
    author: "Vatonage", iconUrl: "https://cdn.modrinth.com/data/more-tools/icon.png", downloads: 1200000, follows: 1800,
    updatedAt: "2026-07-01T10:00:00Z", createdAt: "2022-03-01T00:00:00Z",
    categories: ["equipment", "tools"], clientSide: "required", serverSide: "unsupported",
    body: "More Tools adds new tools, weapons, and armor sets using materials already in the game.\n\n## Features\n- Emerald, Copper, Amethyst, and Ruby tools\n- Each set has unique stats\n- Craftable with vanilla recipes\n\n## Requirements\n- Bedrock Edition 1.20+",
    versions: [{
      id: "mt1", name: "More Tools v8.2", versionNumber: "8.2",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1"],
      loaders: ["bedrock"], downloads: 420000,
      datePublished: "2026-07-01T10:00:00Z", files: [
        { name: "more-tools-bp.mcpack", url: "#", size: 450000 },
        { name: "more-tools-rp.mcpack", url: "#", size: 280000 },
      ]
    }],
  },
  {
    slug: "furniture-addon", title: "Furniture Addon", description: "Over 200 furniture items: chairs, tables, sofas, TVs, laptops, kitchen counters. Decorate your world.",
    author: "XP Games", iconUrl: "https://cdn.modrinth.com/data/furniture-addon/icon.png", downloads: 2500000, follows: 3800,
    updatedAt: "2026-07-05T14:00:00Z", createdAt: "2021-06-01T00:00:00Z",
    categories: ["building", "decoration"], clientSide: "required", serverSide: "unsupported",
    body: "Furniture Addon adds over 200 decorative furniture blocks to Minecraft Bedrock.\n\n## Requirements\n- Bedrock Edition 1.20+",
    versions: [{
      id: "fu1", name: "Furniture Addon 5.2", versionNumber: "5.2",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1"],
      loaders: ["bedrock"], downloads: 890000,
      datePublished: "2026-07-05T14:00:00Z", files: [
        { name: "furniture-addon-bp.mcaddon", url: "#", size: 8200000 },
      ]
    }],
  },
  {
    slug: "tree-capitator", title: "Tree Capitator", description: "Sneak while chopping to fell an entire tree instantly. No more floating treetops.",
    author: "Keyyard", iconUrl: "https://cdn.modrinth.com/data/tree-capitator/icon.png", downloads: 980000, follows: 1400,
    updatedAt: "2026-06-20T12:00:00Z", createdAt: "2021-09-01T00:00:00Z",
    categories: ["utility", "tools"], clientSide: "required", serverSide: "unsupported",
    body: "Tree Capitator lets you chop down entire trees by breaking one block while sneaking.\n\n## Requirements\n- Bedrock Edition 1.20+",
    versions: [{
      id: "tc1", name: "Tree Capitator 3.1", versionNumber: "3.1",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1"],
      loaders: ["bedrock"], downloads: 340000,
      datePublished: "2026-06-20T12:00:00Z", files: [
        { name: "tree-capitator-bp.mcpack", url: "#", size: 120000 },
      ]
    }],
  },
  {
    slug: "backpack-addon", title: "Backpack Addon", description: "Craftable backpacks with upgradeable tiers. Portable inventory expansion for adventuring.",
    author: "AgentMindStorm", iconUrl: "https://cdn.modrinth.com/data/backpack-addon/icon.png", downloads: 2100000, follows: 3100,
    updatedAt: "2026-06-28T16:00:00Z", createdAt: "2020-11-01T00:00:00Z",
    categories: ["equipment", "utility"], clientSide: "required", serverSide: "unsupported",
    body: "Backpack Addon adds portable storage to Minecraft Bedrock. Craft small, medium, and large backpacks.\n\n## Requirements\n- Bedrock Edition 1.20+",
    versions: [{
      id: "bp1", name: "Backpack Addon 4.5", versionNumber: "4.5",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1"],
      loaders: ["bedrock"], downloads: 720000,
      datePublished: "2026-06-28T16:00:00Z", files: [
        { name: "backpack-addon-bp.mcpack", url: "#", size: 850000 },
        { name: "backpack-addon-rp.mcpack", url: "#", size: 450000 },
      ]
    }],
  },
  {
    slug: "xp-obelisk", title: "XP Obelisk", description: "Store and retrieve your XP levels safely. Never lose XP again on death.",
    author: "Chickendudeman", iconUrl: "https://cdn.modrinth.com/data/xp-obelisk/icon.png", downloads: 750000, follows: 1100,
    updatedAt: "2026-06-10T08:00:00Z", createdAt: "2022-08-01T00:00:00Z",
    categories: ["utility"], clientSide: "required", serverSide: "unsupported",
    body: "XP Obelisk lets you store your experience in a block and retrieve it later.\n\n## Requirements\n- Bedrock Edition 1.20+",
    versions: [{
      id: "xp1", name: "XP Obelisk 2.8", versionNumber: "2.8",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1"],
      loaders: ["bedrock"], downloads: 280000,
      datePublished: "2026-06-10T08:00:00Z", files: [
        { name: "xp-obelisk-bp.mcpack", url: "#", size: 95000 },
      ]
    }],
  },
  {
    slug: "grave-addon", title: "Grave Stone Addon", description: "Spawn a grave marker on death. Your items are safe inside — break the grave to get them back.",
    author: "GamemodeOne", iconUrl: "https://cdn.modrinth.com/data/grave-addon/icon.png", downloads: 1600000, follows: 2300,
    updatedAt: "2026-07-03T10:00:00Z", createdAt: "2021-04-01T00:00:00Z",
    categories: ["utility"], clientSide: "required", serverSide: "unsupported",
    body: "Grave Stone creates a grave where you die, safely storing your items until you return.\n\n## Requirements\n- Bedrock Edition 1.20+",
    versions: [{
      id: "gs1", name: "Grave Stone 3.4", versionNumber: "3.4",
      gameVersions: ["1.21", "1.20.6", "1.20.4", "1.20.1"],
      loaders: ["bedrock"], downloads: 560000,
      datePublished: "2026-07-03T10:00:00Z", files: [
        { name: "grave-stone-bp.mcpack", url: "#", size: 180000 },
        { name: "grave-stone-rp.mcpack", url: "#", size: 220000 },
      ]
    }],
  },
];

export const mockAddonCategories = [
  { name: "equipment", label: "Equipment" },
  { name: "tools", label: "Tools" },
  { name: "building", label: "Building" },
  { name: "decoration", label: "Decoration" },
  { name: "utility", label: "Utility" },
];
