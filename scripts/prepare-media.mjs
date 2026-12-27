import { copyFile, mkdir, access } from "node:fs/promises";
import { constants } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const publicMedia = resolve(root, "public/media");
await mkdir(publicMedia, { recursive: true });

async function exists(path) {
  try { await access(path, constants.R_OK); return true; } catch { return false; }
}

const files = [
  ["recuerdo.mp4", resolve(root, "src/assets/media/recuerdo.mp4")],
  ["poster.webp", resolve(root, "src/assets/media/poster.webp")]
];
for (const [name, source] of files) {
  if (!(await exists(source))) throw new Error(`Missing media: ${source}`);
  await copyFile(source, resolve(publicMedia, name));
}