import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const root = path.resolve(process.cwd());
const dirs = [
  { dir: path.join(root, 'src', 'assets', 'images', 'DesktopWallpaper'), expected: 'landscape' },
  { dir: path.join(root, 'src', 'assets', 'images', 'MobileWallpaper'), expected: 'portrait' },
];

function isImage(name: string) {
  return /\.(jpe?g|png|avif|webp)$/i.test(name);
}

(async function main(){
  const report: any[] = [];
  for (const entry of dirs) {
    if (!fs.existsSync(entry.dir)) continue;
    const files = fs.readdirSync(entry.dir);
    for (const f of files) {
      if (!isImage(f)) continue;
      const full = path.join(entry.dir, f);
      try {
        const meta = await sharp(full).metadata();
        const w = meta.width || 0;
        const h = meta.height || 0;
        const actual = w > h ? 'landscape' : 'portrait';
        const ok = actual === entry.expected;
        report.push({ file: path.relative(root, full), width: w, height: h, expected: entry.expected, actual, ok });
      } catch (err) {
        report.push({ file: path.relative(root, full), error: String(err) });
      }
    }
  }

  const mismatches = report.filter(r => r.ok === false || r.error);
  console.log('REPORT_SUMMARY');
  console.log(`scanned: ${report.length}, mismatches: ${mismatches.length}`);
  if (mismatches.length) {
    console.log(JSON.stringify(mismatches, null, 2));
  } else {
    console.log('All images match expected orientation.');
  }
})();
