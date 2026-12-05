const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const COPY_ITEMS = [
  'index.html',
  '01-home',
  '02-about',
  '03-services',
  '04-gallery',
  '05-book-appointment',
  '06-contact',
  'assets'
];

if (fs.existsSync(DIST)) {
  fs.rmSync(DIST, { recursive: true, force: true });
}
fs.mkdirSync(DIST, { recursive: true });

function copyRecursive(src, dst) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dst, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dst, entry));
    }
  } else {
    fs.copyFileSync(src, dst);
  }
}

let fileCount = 0;
let totalBytes = 0;
for (const item of COPY_ITEMS) {
  const src = path.join(ROOT, item);
  const dst = path.join(DIST, item);
  if (!fs.existsSync(src)) {
    console.error('Missing build input:', src);
    process.exit(1);
  }
  copyRecursive(src, dst);
}

function countStats(dir) {
  for (const entry of fs.readdirSync(dir)) {
    const p = path.join(dir, entry);
    const st = fs.statSync(p);
    if (st.isDirectory()) countStats(p);
    else {
      fileCount++;
      totalBytes += st.size;
    }
  }
}
countStats(DIST);
console.log(`Production build complete: ${fileCount} files (${(totalBytes / 1024 / 1024).toFixed(2)} MB) in dist/`);
