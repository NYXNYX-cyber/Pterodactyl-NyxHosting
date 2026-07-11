export interface EggDefinition {
  id: string;
  name: string;
  description: string;
  category: "java-plugin" | "java-modded" | "java-modpack" | "java-hybrid" | "bedrock" | "crossplay" | "proxy";
  dockerImages: Record<string, string>;
  defaultDocker: string;
  eggUpdateUrl: string;
  iconBase64: string;
  features: string[];
}

type EggMap = Record<string, EggDefinition>;

export const eggCatalog: EggMap = {
  paper: {
    id: "paper",
    name: "Paper",
    description: "Server Minecraft performa tinggi, kompatibel dengan plugin Spigot. Pilihan standar untuk server plugin.",
    category: "java-plugin",
    dockerImages: {
      "Java 21": "ghcr.io/ptero-eggs/yolks:java_21",
      "Java 17": "ghcr.io/ptero-eggs/yolks:java_17",
      "Java 11": "ghcr.io/ptero-eggs/yolks:java_11",
    },
    defaultDocker: "ghcr.io/ptero-eggs/yolks:java_21",
    eggUpdateUrl: "https://raw.githubusercontent.com/pelican-eggs/minecraft/main/java/paper/egg-paper.json",
    iconBase64: "",
    features: ["eula", "java_version", "pid_limit"],
  },
  purpur: {
    id: "purpur",
    name: "Purpur",
    description: "Fork Paper dengan fitur konfigurasi ekstra dan gameplay features. Paling fleksibel untuk server plugin.",
    category: "java-plugin",
    dockerImages: {
      "Java 21": "ghcr.io/ptero-eggs/yolks:java_21",
      "Java 17": "ghcr.io/ptero-eggs/yolks:java_17",
      "Java 11": "ghcr.io/ptero-eggs/yolks:java_11",
    },
    defaultDocker: "ghcr.io/ptero-eggs/yolks:java_21",
    eggUpdateUrl: "https://raw.githubusercontent.com/pelican-eggs/minecraft/main/java/purpur/egg-purpur.json",
    iconBase64: "",
    features: ["eula", "java_version", "pid_limit"],
  },
  folia: {
    id: "folia",
    name: "Folia",
    description: "Server multithreaded untuk performa maksimal di server besar. Eksperimental, tidak semua plugin kompatibel.",
    category: "java-plugin",
    dockerImages: {
      "Java 21": "ghcr.io/ptero-eggs/yolks:java_21",
      "Java 17": "ghcr.io/ptero-eggs/yolks:java_17",
    },
    defaultDocker: "ghcr.io/ptero-eggs/yolks:java_21",
    eggUpdateUrl: "https://raw.githubusercontent.com/pelican-eggs/minecraft/main/java/folia/egg-folia.json",
    iconBase64: "",
    features: ["eula", "java_version", "pid_limit"],
  },
  spigot: {
    id: "spigot",
    name: "Spigot",
    description: "Server plugin paling populer. Kompatibilitas luas dengan semua plugin Bukkit/Spigot.",
    category: "java-plugin",
    dockerImages: {
      "Java 21": "ghcr.io/ptero-eggs/yolks:java_21",
      "Java 17": "ghcr.io/ptero-eggs/yolks:java_17",
      "Java 11": "ghcr.io/ptero-eggs/yolks:java_11",
    },
    defaultDocker: "ghcr.io/ptero-eggs/yolks:java_21",
    eggUpdateUrl: "https://raw.githubusercontent.com/pelican-eggs/minecraft/main/java/spigot/egg-spigot.json",
    iconBase64: "",
    features: ["eula", "java_version", "pid_limit"],
  },
  vanilla: {
    id: "vanilla",
    name: "Vanilla",
    description: "Minecraft murni tanpa modifikasi. Untuk pengalaman survival original Mojang.",
    category: "java-plugin",
    dockerImages: {
      "Java 21": "ghcr.io/ptero-eggs/yolks:java_21",
      "Java 17": "ghcr.io/ptero-eggs/yolks:java_17",
      "Java 11": "ghcr.io/ptero-eggs/yolks:java_11",
    },
    defaultDocker: "ghcr.io/ptero-eggs/yolks:java_21",
    eggUpdateUrl: "https://raw.githubusercontent.com/pelican-eggs/minecraft/main/java/vanilla/egg-vanilla.json",
    iconBase64: "",
    features: ["eula", "java_version", "pid_limit"],
  },
  forge: {
    id: "forge",
    name: "Forge",
    description: "Modding API paling populer. Kompatibel dengan ribuan mod tradisional.",
    category: "java-modded",
    dockerImages: {
      "Java 21": "ghcr.io/ptero-eggs/yolks:java_21",
      "Java 17": "ghcr.io/ptero-eggs/yolks:java_17",
      "Java 11": "ghcr.io/ptero-eggs/yolks:java_11",
    },
    defaultDocker: "ghcr.io/ptero-eggs/yolks:java_21",
    eggUpdateUrl: "https://raw.githubusercontent.com/pelican-eggs/minecraft/main/java/forge/egg-forge-enhanced.json",
    iconBase64: "",
    features: ["eula", "java_version", "pid_limit"],
  },
  neoforge: {
    id: "neoforge",
    name: "NeoForge",
    description: "Fork modern Forge. Dukungan untuk versi terbaru Minecraft dengan performa lebih baik.",
    category: "java-modded",
    dockerImages: {
      "Java 21": "ghcr.io/ptero-eggs/yolks:java_21",
      "Java 17": "ghcr.io/ptero-eggs/yolks:java_17",
    },
    defaultDocker: "ghcr.io/ptero-eggs/yolks:java_21",
    eggUpdateUrl: "https://raw.githubusercontent.com/pelican-eggs/minecraft/main/java/neoforge/egg-neo-forge.json",
    iconBase64: "",
    features: ["eula", "java_version", "pid_limit"],
  },
  fabric: {
    id: "fabric",
    name: "Fabric",
    description: "Mod loader ringan untuk Minecraft modern. Populer di kalangan performance enthusiast.",
    category: "java-modded",
    dockerImages: {
      "Java 21": "ghcr.io/ptero-eggs/yolks:java_21",
      "Java 17": "ghcr.io/ptero-eggs/yolks:java_17",
      "Java 11": "ghcr.io/ptero-eggs/yolks:java_11",
    },
    defaultDocker: "ghcr.io/ptero-eggs/yolks:java_21",
    eggUpdateUrl: "https://raw.githubusercontent.com/pelican-eggs/minecraft/main/java/fabric/egg-fabric.json",
    iconBase64: "",
    features: ["eula", "java_version", "pid_limit"],
  },
  "curseforge-generic": {
    id: "curseforge-generic",
    name: "CurseForge",
    description: "Auto-install modpack dari CurseForge. Tinggal masukkan link modpack, otomatis terinstall.",
    category: "java-modpack",
    dockerImages: {
      "Java 21": "ghcr.io/ptero-eggs/yolks:java_21",
      "Java 17": "ghcr.io/ptero-eggs/yolks:java_17",
      "Java 11": "ghcr.io/ptero-eggs/yolks:java_11",
    },
    defaultDocker: "ghcr.io/ptero-eggs/yolks:java_21",
    eggUpdateUrl: "https://raw.githubusercontent.com/pelican-eggs/minecraft/main/java/curseforge/egg-curseforge-generic.json",
    iconBase64: "",
    features: ["eula", "java_version", "pid_limit"],
  },
  "modrinth-generic": {
    id: "modrinth-generic",
    name: "Modrinth",
    description: "Auto-install modpack dari Modrinth. Download langsung dari platform modpack open-source.",
    category: "java-modpack",
    dockerImages: {
      "Java 21": "ghcr.io/ptero-eggs/yolks:java_21",
      "Java 17": "ghcr.io/ptero-eggs/yolks:java_17",
    },
    defaultDocker: "ghcr.io/ptero-eggs/yolks:java_21",
    eggUpdateUrl: "https://raw.githubusercontent.com/pelican-eggs/minecraft/main/java/modrinth/egg-modrinth-generic.json",
    iconBase64: "",
    features: ["eula", "java_version", "pid_limit"],
  },
  magma: {
    id: "magma",
    name: "Magma",
    description: "Forge + Bukkit/Spigot plugin. Gabungan mod dan plugin dalam satu server.",
    category: "java-hybrid",
    dockerImages: {
      "Java 21": "ghcr.io/ptero-eggs/yolks:java_21",
      "Java 17": "ghcr.io/ptero-eggs/yolks:java_17",
      "Java 11": "ghcr.io/ptero-eggs/yolks:java_11",
    },
    defaultDocker: "ghcr.io/ptero-eggs/yolks:java_21",
    eggUpdateUrl: "https://raw.githubusercontent.com/pelican-eggs/minecraft/main/java/magma/egg-magma.json",
    iconBase64: "",
    features: ["eula", "java_version", "pid_limit"],
  },
  mohist: {
    id: "mohist",
    name: "MohistMC",
    description: "Forge + Paper/Spigot plugin. Performa Paper dengan dukungan mod Forge.",
    category: "java-hybrid",
    dockerImages: {
      "Java 21": "ghcr.io/ptero-eggs/yolks:java_21",
      "Java 17": "ghcr.io/ptero-eggs/yolks:java_17",
      "Java 11": "ghcr.io/ptero-eggs/yolks:java_11",
    },
    defaultDocker: "ghcr.io/ptero-eggs/yolks:java_21",
    eggUpdateUrl: "https://raw.githubusercontent.com/pelican-eggs/minecraft/main/java/mohist/egg-mohist.json",
    iconBase64: "",
    features: ["eula", "java_version", "pid_limit"],
  },
  "vanilla-bedrock": {
    id: "vanilla-bedrock",
    name: "Vanilla Bedrock",
    description: "Official Minecraft Bedrock Edition server dari Mojang. Untuk crossplay dengan mobile dan console.",
    category: "bedrock",
    dockerImages: {
      "Debian": "ghcr.io/ptero-eggs/yolks:debian",
    },
    defaultDocker: "ghcr.io/ptero-eggs/yolks:debian",
    eggUpdateUrl: "https://raw.githubusercontent.com/pelican-eggs/minecraft/main/bedrock/bedrock/egg-vanilla-bedrock.json",
    iconBase64: "",
    features: ["eula", "pid_limit"],
  },
  nukkit: {
    id: "nukkit",
    name: "Nukkit",
    description: "Server Bedrock Edition high-performance. Mendukung plugin dengan API yang familiar.",
    category: "bedrock",
    dockerImages: {
      "Java 21": "ghcr.io/ptero-eggs/yolks:java_21",
      "Java 17": "ghcr.io/ptero-eggs/yolks:java_17",
    },
    defaultDocker: "ghcr.io/ptero-eggs/yolks:java_21",
    eggUpdateUrl: "https://raw.githubusercontent.com/pelican-eggs/minecraft/main/bedrock/nukkit/egg-nukkit.json",
    iconBase64: "",
    features: ["eula", "java_version", "pid_limit"],
  },
  "purpur-geyser": {
    id: "purpur-geyser",
    name: "Purpur + Geyser",
    description: "Server Java dengan bridge Bedrock. Pemain Bedrock bisa join ke server Java kamu.",
    category: "crossplay",
    dockerImages: {
      "Java 21": "ghcr.io/ptero-eggs/yolks:java_21",
      "Java 17": "ghcr.io/ptero-eggs/yolks:java_17",
    },
    defaultDocker: "ghcr.io/ptero-eggs/yolks:java_21",
    eggUpdateUrl: "https://raw.githubusercontent.com/pelican-eggs/minecraft/main/crossplay/purpur-geysermc-floodgate/egg-purpur-geyser-floodgate.json",
    iconBase64: "",
    features: ["eula", "java_version", "pid_limit"],
  },
  velocity: {
    id: "velocity",
    name: "Velocity",
    description: "Proxy server modern. Menghubungkan beberapa server Minecraft dengan performa tinggi.",
    category: "proxy",
    dockerImages: {
      "Java 21": "ghcr.io/ptero-eggs/yolks:java_21",
      "Java 17": "ghcr.io/ptero-eggs/yolks:java_17",
      "Java 11": "ghcr.io/ptero-eggs/yolks:java_11",
    },
    defaultDocker: "ghcr.io/ptero-eggs/yolks:java_21",
    eggUpdateUrl: "https://raw.githubusercontent.com/pelican-eggs/minecraft/main/proxy/java/velocity/egg-velocity.json",
    iconBase64: "",
    features: ["java_version", "pid_limit"],
  },
};

export const CATEGORIES = [
  { key: "java-plugin", label: "Plugin" },
  { key: "java-modded", label: "Modded" },
  { key: "java-modpack", label: "Modpack" },
  { key: "java-hybrid", label: "Hybrid" },
  { key: "bedrock", label: "Bedrock" },
  { key: "crossplay", label: "Crossplay" },
  { key: "proxy", label: "Proxy" },
] as const;
