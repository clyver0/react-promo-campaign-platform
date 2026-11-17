import { readdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const SOURCE_EXTENSIONS = new Set([".js", ".jsx", ".css", ".mjs", ".html", ".ts", ".tsx"]);

export async function convertPngsInDir(dir, { quality = 82 } = {}) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const full = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await convertPngsInDir(full, { quality })).files);
      continue;
    }

    if (!entry.isFile() || path.extname(entry.name).toLowerCase() !== ".png") {
      continue;
    }

    const out = full.replace(/\.png$/i, ".webp");
    await sharp(full).webp({ quality, alphaQuality: quality }).toFile(out);
    await unlink(full);
    files.push(full);
  }

  return { converted: files.length, files };
}

export async function replacePngRefsInTree(dir, pairs) {
  if (pairs.length === 0) return { updated: 0 };

  const entries = await readdir(dir, { withFileTypes: true });
  let updated = 0;

  for (const entry of entries) {
    const full = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (entry.name === "node_modules") continue;
      updated += (await replacePngRefsInTree(full, pairs)).updated;
      continue;
    }

    if (!SOURCE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) continue;

    const original = await readFile(full, "utf8");
    let next = original;
    for (const [from, to] of pairs) {
      next = next.replaceAll(from, to);
    }
    if (next !== original) {
      await writeFile(full, next);
      updated += 1;
    }
  }

  return { updated };
}

const isDirectRun =
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectRun) {
  const root = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "../public/images/home/festival",
  );
  const { converted, files } = await convertPngsInDir(root);
  const publicRoot = path.resolve(root, "../../..");
  const pairs = files.map((file) => {
    const url = `/${path.relative(publicRoot, file).split(path.sep).join("/")}`;
    return [url, url.replace(/\.png$/i, ".webp")];
  });
  const srcRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");
  const { updated } = await replacePngRefsInTree(srcRoot, pairs);
  console.log(`webp: ${converted} arquivo(s) em ${root}; caminhos atualizados: ${updated}`);
}
