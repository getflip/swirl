#!/usr/bin/env node
// Downloads a Material Symbols Rounded icon (weight 400, grade 0, 24px optical
// size) and writes it as <SwirlName>16.svg, <SwirlName>24.svg and
// <SwirlName>28.svg in the Swirl icon format.
//
// Usage: node material-icon.mjs <material_name> <SwirlName> --out <dir> [--filled]

import { mkdirSync, writeFileSync } from "fs";
import { join } from "path";

const SIZES = [16, 24, 28];
const SOURCE_GRID = 960; // Material Symbols viewBox is "0 -960 960 960"

const args = process.argv.slice(2);
const filled = args.includes("--filled");
const outIndex = args.indexOf("--out");
const outDir = outIndex >= 0 ? args[outIndex + 1] : undefined;
const [materialName, swirlName] = args.filter(
  (arg, i) => !arg.startsWith("--") && (outIndex < 0 || i !== outIndex + 1)
);

if (!materialName || !swirlName || !outDir) {
  console.error(
    "Usage: node material-icon.mjs <material_name> <SwirlName> --out <dir> [--filled]"
  );
  process.exit(1);
}

if (!/^[a-z0-9_]+$/.test(materialName)) {
  console.error(`"${materialName}" is not a Material icon name (snake_case).`);
  process.exit(1);
}

// The icon component generator strips "16", "24" and "28" from file names.
if (!/^[A-Z][A-Za-z0-9]*$/.test(swirlName) || /16|24|28/.test(swirlName)) {
  console.error(
    `"${swirlName}" must be PascalCase and must not contain 16, 24 or 28.`
  );
  process.exit(1);
}

const variant = filled ? "fill1" : "default";
const sources = [
  `https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsrounded/${materialName}/${variant}/24px.svg`,
  `https://raw.githubusercontent.com/google/material-design-icons/master/symbols/web/${materialName}/materialsymbolsrounded/${materialName}${
    filled ? "_fill1" : ""
  }_24px.svg`,
];

async function download() {
  for (const url of sources) {
    const response = await fetch(url);
    if (response.ok) {
      const svg = await response.text();
      if (svg.includes('viewBox="0 -960 960 960"')) {
        return { svg, url };
      }
    }
  }
  console.error(
    `No Material Symbols Rounded icon "${materialName}" (${variant}) found. Check the name on https://fonts.google.com/icons.`
  );
  process.exit(2);
}

const PARAMS = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 };

// Scales a path from the 960 grid (y from -960 to 0) to a size x size grid.
function transformPath(d, size) {
  const scale = size / SOURCE_GRID;
  const tokens = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g);
  const format = (n) => String(Math.round(n * 10000) / 10000);
  const out = [];
  let command;
  let i = 0;

  while (i < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[i])) {
      command = tokens[i++];
      out.push(command);
      if (command.toLowerCase() === "z") continue;
    }

    const lower = command.toLowerCase();
    const absolute = command !== lower;
    const values = tokens
      .slice(i, i + PARAMS[lower])
      .map(Number)
      .map((value, index) => {
        if (lower === "a" && index >= 2 && index <= 4) return value; // rotation, flags
        const isY =
          lower === "v" ||
          (lower === "a" ? index === 6 : lower !== "h" && index % 2 === 1);
        const shifted = absolute && isY ? value + SOURCE_GRID : value;
        return shifted * scale;
      });
    i += PARAMS[lower];
    out.push(values.map(format).join(" "));
  }

  return out
    .join(" ")
    .replace(/ -/g, "-")
    .replace(/ ?([a-zA-Z]) ?/g, "$1");
}

const { svg, url } = await download();
const paths = [...svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1]);

if (paths.length === 0) {
  console.error(`No <path> found in ${url}.`);
  process.exit(3);
}

mkdirSync(outDir, { recursive: true });

for (const size of SIZES) {
  const body = paths
    .map((d) => `<path d="${transformPath(d, size)}" fill="black"/>`)
    .join("\n");
  const file = join(outDir, `${swirlName}${size}.svg`);
  writeFileSync(
    file,
    `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">\n${body}\n</svg>\n`
  );
  console.log(file);
}

console.log(`Source: ${url}`);
