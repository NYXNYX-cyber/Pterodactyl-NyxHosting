const ansiColors: Record<number, string> = {
  30: "text-black",
  31: "text-red-700",
  32: "text-green-700",
  33: "text-yellow-600",
  34: "text-blue-700",
  35: "text-purple-600",
  36: "text-cyan-600",
  37: "text-gray-400",
  90: "text-gray-600",
  91: "text-red-500",
  92: "text-green-400",
  93: "text-yellow-300",
  94: "text-blue-400",
  95: "text-purple-400",
  96: "text-cyan-400",
  97: "text-gray-100",
};

const ansiBgs: Record<number, string> = {
  40: "bg-black",
  41: "bg-red-700",
  42: "bg-green-700",
  43: "bg-yellow-600",
  44: "bg-blue-700",
  45: "bg-purple-600",
  46: "bg-cyan-600",
  47: "bg-gray-400",
  100: "bg-gray-600",
  101: "bg-red-500",
  102: "bg-green-400",
  103: "bg-yellow-300",
  104: "bg-blue-400",
  105: "bg-purple-400",
  106: "bg-cyan-400",
  107: "bg-gray-100",
};

interface AnsiToken {
  text: string;
  classes: string[];
}

export function parseAnsi(text: string): AnsiToken[] {
  const tokens: AnsiToken[] = [];
  const classes: string[] = [];

  const parts = text.split(/\x1b\[/);
  tokens.push({ text: parts[0], classes: [...classes] });

  for (let i = 1; i < parts.length; i++) {
    const match = parts[i].match(/^([\d;]*)m(.*)/);
    if (!match) {
      tokens[tokens.length - 1].text += "\x1b[" + parts[i];
      continue;
    }

    const codes = match[1] ? match[1].split(";").map(Number) : [0];
    const rest = match[2];

    for (const code of codes) {
      if (code === 0) {
        classes.length = 0;
      } else if (code === 1) {
        classes.push("font-bold");
      } else if (code === 3) {
        classes.push("italic");
      } else if (code === 4) {
        classes.push("underline");
      } else if (code === 9) {
        classes.push("line-through");
      } else if (code === 22) {
        const idx = classes.indexOf("font-bold");
        if (idx >= 0) classes.splice(idx, 1);
      } else if (code === 23) {
        const idx = classes.indexOf("italic");
        if (idx >= 0) classes.splice(idx, 1);
      } else if (code === 24) {
        const idx = classes.indexOf("underline");
        if (idx >= 0) classes.splice(idx, 1);
      } else if (code === 29) {
        const idx = classes.indexOf("line-through");
        if (idx >= 0) classes.splice(idx, 1);
      } else if (code >= 30 && code <= 37) {
        for (let c = 30; c <= 37; c++) {
          const key = Object.keys(ansiColors).find(k => Number(k) === c);
          if (key) {
            const ci = classes.indexOf(ansiColors[Number(key)]);
            if (ci >= 0) classes.splice(ci, 1);
          }
        }
        classes.push(ansiColors[code] || "");
      } else if (code >= 90 && code <= 97) {
        for (let c = 90; c <= 97; c++) {
          const key = Object.keys(ansiColors).find(k => Number(k) === c);
          if (key) {
            const ci = classes.indexOf(ansiColors[Number(key)]);
            if (ci >= 0) classes.splice(ci, 1);
          }
        }
        classes.push(ansiColors[code] || "");
      } else if (code >= 40 && code <= 47) {
        classes.push(ansiBgs[code] || "");
      } else if (code >= 100 && code <= 107) {
        classes.push(ansiBgs[code] || "");
      }
    }

    tokens.push({ text: rest, classes: [...classes] });
  }

  return tokens;
}
