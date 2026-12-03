const fs = require('fs');
const path = require('path');
const file = path.join(process.cwd(), 'src', 'config', 'backgroundWallpaper.ts');
if (!fs.existsSync(file)) { console.error('config not found'); process.exit(1); }
const text = fs.readFileSync(file,'utf8');

function extractArray(key){
  const re = new RegExp(key+"\\s*:\\s*\\[([\\s\\S]*?)\\]", 'm');
  const m = text.match(re);
  if(!m) return [];
  const body = m[1];
  const itemRe = /['"]([^'"]+)['"]/g;
  const arr = [];
  let it;
  while((it = itemRe.exec(body)) !== null) arr.push(it[1]);
  return arr;
}

const desktopImages = extractArray('desktop');
const mobileImages = extractArray('mobile');

const desktopByFolder = [];
const mobileByFolder = [];
const others = [];
[...desktopImages, ...mobileImages].forEach(p=>{
  const lower = p.toLowerCase();
  if(lower.includes('/mobilewallpaper/') || lower.includes('\\mobilewallpaper\\')) mobileByFolder.push(p);
  else if(lower.includes('/desktopwallpaper/') || lower.includes('\\desktopwallpaper\\')) desktopByFolder.push(p);
  else others.push(p);
});
const finalDesktop = desktopByFolder.length>0 ? desktopByFolder : (desktopImages.length>0?desktopImages:mobileImages);
const finalMobile = mobileByFolder.length>0 ? mobileByFolder : (mobileImages.length>0?mobileImages:desktopImages);

console.log(JSON.stringify({finalDesktop, finalMobile}, null, 2));
