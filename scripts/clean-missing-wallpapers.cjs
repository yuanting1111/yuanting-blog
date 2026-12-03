const fs = require('fs');
const path = require('path');

const cfgPath = path.join(process.cwd(), 'src', 'config', 'backgroundWallpaper.ts');
const backupPath = cfgPath + '.bak';
if (!fs.existsSync(cfgPath)) {
  console.error('config file not found:', cfgPath);
  process.exit(1);
}
fs.copyFileSync(cfgPath, backupPath);
let text = fs.readFileSync(cfgPath, 'utf8');

function existsAny(rel) {
  if (!rel) return false;
  const relNoLead = rel.replace(/^\//, '');
  const src = path.join(process.cwd(), 'src', relNoLead);
  const pub = path.join(process.cwd(), relNoLead);
  return fs.existsSync(src) || fs.existsSync(pub);
}

function cleanArray(key) {
  const re = new RegExp(`(${key}\s*:\s*\[)([\s\S]*?)(\])`, 'm');
  const m = text.match(re);
  if (!m) return null;
  const full = m[0];
  const prefix = m[1];
  const body = m[2];
  const items = [];
  const itemRe = /["']([^"']+)["']\s*,?/g;
  let it;
  while ((it = itemRe.exec(body)) !== null) {
    items.push(it[1]);
  }
  const kept = [];
  const removed = [];
  for (const itPath of items) {
    if (existsAny(itPath)) kept.push(itPath);
    else removed.push(itPath);
  }
  const newBody = kept.map(p => `\t\t\t"${p}",`).join('\n');
  const newBlock = prefix + '\n' + (newBody ? newBody + '\n\t\t' : '') + ']';
  text = text.replace(re, newBlock);
  return { kept, removed };
}

const resDesk = cleanArray('desktop');
const resMob = cleanArray('mobile');
fs.writeFileSync(cfgPath, text, 'utf8');
console.log('Backup saved to', backupPath);
console.log('Desktop: removed', resDesk ? resDesk.removed.length : 0);
if (resDesk && resDesk.removed.length) console.log(JSON.stringify(resDesk.removed, null, 2));
console.log('Mobile: removed', resMob ? resMob.removed.length : 0);
if (resMob && resMob.removed.length) console.log(JSON.stringify(resMob.removed, null, 2));
