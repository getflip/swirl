#!/usr/bin/env node
// Downloads a Material Symbols Rounded icon (weight 400, grade 0, 24px optical
// size) and writes it as <SwirlName>16.svg, <SwirlName>24.svg and
// <SwirlName>28.svg in the Swirl icon format into packages/swirl-icons/icons.
//
// Usage: node material-icon.mjs <material_name> <SwirlName> [--filled]

import { existsSync, writeFileSync } from "fs";
import { dirname, join, relative } from "path";
import { fileURLToPath, pathToFileURL } from "url";

const SIZES = [16, 24, 28];
const SOURCE_GRID = 960; // Material Symbols viewBox is "0 -960 960 960"
const ICONS_DIR = join(
  dirname(fileURLToPath(import.meta.url)),
  "../../../../packages/swirl-icons/icons"
);

const PARAMS = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 };

// Scales a path from the 960 grid (y from -960 to 0) to a size x size grid.
// Coordinates are rounded in absolute space, and relative values are taken
// from the rounded positions, so rounding errors do not add up along a path.
export function transformPath(d, size) {
  const scale = size / SOURCE_GRID;
  const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g);
  const round = (n) => Math.round(n * 10000) / 10000;
  const format = (n) => String(round(n) || 0);
  const out = [];
  let command;
  let i = 0;
  // Current point and subpath start: exact source values and rounded targets.
  let cur = { x: 0, y: 0, rx: 0, ry: 0 };
  let start = cur;

  while (i < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[i])) {
      command = tokens[i++];
      if (!(command.toLowerCase() in PARAMS)) {
        throw new Error(`Unsupported path command "${command}".`);
      }
      out.push(command);
      if (command.toLowerCase() === "z") {
        cur = start;
        continue;
      }
    } else if (command === undefined) {
      throw new Error("Path does not start with a command.");
    }

    const lower = command.toLowerCase();
    if (lower === "a") {
      throw new Error("Arcs are not supported; Material Symbols uses none.");
    }
    const relativeCommand = command === lower;
    const raw = tokens.slice(i, i + PARAMS[lower]).map(Number);
    if (raw.length < PARAMS[lower] || raw.some(Number.isNaN)) {
      throw new Error(`Incomplete parameters for "${command}".`);
    }
    i += PARAMS[lower];

    // Exact absolute source coordinates of each x/y pair.
    const points = [];
    if (lower === "h") {
      points.push({ x: relativeCommand ? cur.x + raw[0] : raw[0], y: cur.y });
    } else if (lower === "v") {
      points.push({ x: cur.x, y: relativeCommand ? cur.y + raw[0] : raw[0] });
    } else {
      for (let p = 0; p < raw.length; p += 2) {
        points.push({
          x: relativeCommand ? cur.x + raw[p] : raw[p],
          y: relativeCommand ? cur.y + raw[p + 1] : raw[p + 1],
        });
      }
    }

    // Target coordinates, rounded once in absolute space.
    const targets = points.map((p) => ({
      x: p.x,
      y: p.y,
      rx: round(p.x * scale),
      ry: round((p.y + SOURCE_GRID) * scale),
    }));
    const values = targets.flatMap((t) => {
      const x = relativeCommand ? t.rx - cur.rx : t.rx;
      const y = relativeCommand ? t.ry - cur.ry : t.ry;
      return lower === "h" ? [x] : lower === "v" ? [y] : [x, y];
    });
    out.push(values.map(format).join(" "));

    cur = targets[targets.length - 1];
    if (lower === "m") {
      start = cur;
      // Pairs after a moveto are linetos of the same case.
      command = relativeCommand ? "l" : "L";
    }
  }

  return out
    .join(" ")
    .replace(/ -/g, "-")
    .replace(/ ?([a-zA-Z]) ?/g, "$1");
}

export function toSwirlSvg(paths, size) {
  const body = paths
    .map((d) => `<path d="${transformPath(d, size)}" fill="black"/>`)
    .join("\n");
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">\n${body}\n</svg>\n`;
}

async function download(materialName, filled) {
  const variant = filled ? "fill1" : "default";
  const sources = [
    `https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsrounded/${materialName}/${variant}/24px.svg`,
    `https://raw.githubusercontent.com/google/material-design-icons/master/symbols/web/${materialName}/materialsymbolsrounded/${materialName}${
      filled ? "_fill1" : ""
    }_24px.svg`,
  ];

  for (const url of sources) {
    try {
      const response = await fetch(url);
      const svg = response.ok ? await response.text() : "";
      if (svg.includes('viewBox="0 -960 960 960"')) {
        return { svg, url };
      }
    } catch {
      // Network error: try the next source.
    }
  }

  console.error(
    `No Material Symbols Rounded icon "${materialName}" (${variant}) found. Check the name on https://fonts.google.com/icons.`
  );
  process.exit(2);
}

async function main() {
  const args = process.argv.slice(2);
  const filled = args.includes("--filled");
  const [materialName, swirlName] = args.filter((arg) => !arg.startsWith("--"));

  if (!materialName || !swirlName) {
    console.error(
      "Usage: node material-icon.mjs <material_name> <SwirlName> [--filled]"
    );
    process.exit(1);
  }

  if (!/^[a-z0-9_]+$/.test(materialName)) {
    console.error(
      `"${materialName}" is not a Material icon name (snake_case).`
    );
    process.exit(1);
  }

  // The icon component generator strips "16", "24" and "28" from file names.
  if (!/^[A-Z][A-Za-z0-9]*$/.test(swirlName) || /16|24|28/.test(swirlName)) {
    console.error(
      `"${swirlName}" must be PascalCase and must not contain 16, 24 or 28.`
    );
    process.exit(1);
  }

  const files = SIZES.map((size) => join(ICONS_DIR, `${swirlName}${size}.svg`));
  const existing = files.filter((file) => existsSync(file));
  if (existing.length > 0) {
    console.error(`Already exists: ${existing.join(", ")}`);
    process.exit(4);
  }

  const { svg, url } = await download(materialName, filled);

  // Material Symbols files hold exactly one bare <path d="…"/>. Anything else
  // (more elements, fill-rule, transforms) would be lost in the conversion.
  const elements = svg.match(/<(?!\/|svg\b)[a-zA-Z]+[^>]*>/g) ?? [];
  const paths = elements.map((el) => el.match(/^<path d="([^"]+)"\s*\/?>$/));
  if (paths.length === 0 || paths.some((match) => !match)) {
    console.error(`Unexpected SVG content in ${url}:\n${elements.join("\n")}`);
    process.exit(3);
  }

  SIZES.forEach((size, index) => {
    writeFileSync(
      files[index],
      toSwirlSvg(
        paths.map((match) => match[1]),
        size
      )
    );
    console.log(relative(process.cwd(), files[index]));
  });

  console.log(`Source: ${url}`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
