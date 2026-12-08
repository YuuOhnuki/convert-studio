import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const worksDir = new URL("../public/images/works/", import.meta.url);
const manifest = {};
for (const slug of ["axis", "lumina"]) {
  for (const mobile of [false, true]) {
    const name = mobile ? `${slug}-mobile` : slug;
    const source = await readFile(new URL(`${name}.webp`, worksDir));
    const widths = mobile ? [240, 480] : [384, 768];
    const version = createHash("sha256")
      .update(source)
      .update("webp-78-v1")
      .digest("hex")
      .slice(0, 12);
    for (const width of widths) {
      await sharp(source)
        .resize({ width })
        .webp({ quality: 78 })
        .toFile(fileURLToPath(new URL(`${name}-${width}.webp`, worksDir)));
    }
    manifest[name] = { version, widths: [...widths, mobile ? 780 : 1440] };
  }
}
await writeFile(
  new URL("../src/content/works-images.json", import.meta.url),
  JSON.stringify(manifest, null, 2) + "\n",
);
