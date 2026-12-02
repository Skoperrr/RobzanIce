import fs from "node:fs";
import path from "node:path";
import { zipSync } from "fflate";

const archive = {};
const root = process.cwd();
function collect(name) {
  const absolute = path.join(root, name);
  if (fs.statSync(absolute).isDirectory()) {
    for (const child of fs.readdirSync(absolute).sort())
      collect(name + "/" + child);
  } else {
    archive["robzan-ice-cubes/" + name] = new Uint8Array(
      fs.readFileSync(absolute),
    );
  }
}
for (const name of [
  "src",
  "public",
  "scripts",
  "index.html",
  "vite.config.js",
  "package.json",
  "package-lock.json",
  "README.md",
  ".gitignore",
])
  collect(name);
fs.mkdirSync("dist/downloads", { recursive: true });
fs.writeFileSync(
  "dist/downloads/robzan-ice-cubes-source.zip",
  zipSync(archive, { level: 6 }),
);
