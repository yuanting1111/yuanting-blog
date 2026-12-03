import fs from "fs";
import path from "path";
import sharp from "sharp";

const root = path.resolve(process.cwd());
const srcDirs = [
  path.join(root, "src", "assets", "images", "DesktopWallpaper"),
  path.join(root, "src", "assets", "images", "MobileWallpaper"),
];
const widths = [1920, 1280, 819, 480];
const quality = 80;

function isImageFile(name: string) {
  return /\.(jpe?g|png)$/i.test(name);
}

async function processFile(filePath: string) {
  const ext = path.extname(filePath).toLowerCase();
  const dir = path.dirname(filePath);
  const base = path.basename(filePath, ext);

  // Skip files that already look like generated variants (e.g., @1920)
  if (/@\d+$/.test(base)) return;

  for (const w of widths) {
    const outName = `${base}@${w}.jpg`;
    const outPath = path.join(dir, outName);
    try {
      // If output exists and is newer than source, skip
      if (fs.existsSync(outPath)) {
        const outStat = fs.statSync(outPath);
        const inStat = fs.statSync(filePath);
        if (outStat.mtimeMs >= inStat.mtimeMs) continue;
      }

      const img = sharp(filePath).rotate();
      const metadata = await img.metadata();
      if (metadata.width && metadata.width <= w) {
        // If source smaller than target width, skip resizing for this width
        // but still produce a jpeg copy at the target name if not exists
        await img.jpeg({ quality }).toFile(outPath);
      } else {
        await img.resize({ width: w, withoutEnlargement: true }).jpeg({ quality }).toFile(outPath);
      }
      console.log(`Generated ${outPath}`);
    } catch (err) {
      console.error(`Failed ${outPath}:`, err);
    }
  }
}

(async function main(){
  for (const d of srcDirs) {
    if (!fs.existsSync(d)) continue;
    const files = fs.readdirSync(d);
    for (const f of files) {
      const full = path.join(d, f);
      const stat = fs.statSync(full);
      if (stat.isFile() && isImageFile(f)) {
        await processFile(full);
      }
    }
  }
  console.log('Done');
})();
