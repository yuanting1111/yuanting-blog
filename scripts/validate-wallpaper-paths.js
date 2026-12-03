const fs = require('fs');
const path = require('path');

const file = path.join(process.cwd(), 'src', 'config', 'backgroundWallpaper.ts');
const text = fs.readFileSync(file, 'utf8');

const regex = /["'](\/?assets\/images\/[A-Za-z0-9_\-\/@.\u4e00-\u9fa5]+?\.(?:jpg|jpeg|png|avif|webp))["']/gi;
const matches = new Set();
let m;
while ((m = regex.exec(text)) !== null) {
  matches.add(m[1]);
}

const results = [];
for (const p of matches) {
  const isPublic = p.startsWith('/');
  const rel = isPublic ? p.replace(/^\//, '') : p;
  const srcPath = path.join(process.cwd(), 'src', rel);
  const publicPath = path.join(process.cwd(), rel);
  const existsSrc = fs.existsSync(srcPath);
  const existsPublic = fs.existsSync(publicPath);
  results.push({ path: p, isPublic, existsSrc, existsPublic, srcPath, publicPath });
}

console.log(JSON.stringify(results, null, 2));
