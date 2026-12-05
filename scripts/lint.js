const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const PAGES = [
  '01-home/Home.html',
  '02-about/About.html',
  '03-services/Services.html',
  '04-gallery/Gallery.html',
  '05-book-appointment/BookAppointment.html',
  '06-contact/Contact.html'
];

let failures = 0;
function fail(msg) {
  console.error('FAIL:', msg);
  failures++;
}

// 1. Validate JS syntax in assets/js/salon-config.js
const cfgPath = path.join(ROOT, 'assets/js/salon-config.js');
try {
  new vm.Script(fs.readFileSync(cfgPath, 'utf8'), { filename: 'salon-config.js' });
  console.log('OK: assets/js/salon-config.js syntax valid');
} catch (e) {
  fail('Syntax error in salon-config.js: ' + e.message);
}

// 2. Audit all 6 HTML pages
for (const rel of PAGES) {
  const fullPath = path.join(ROOT, rel);
  if (!fs.existsSync(fullPath)) {
    fail(`Missing page ${rel}`);
    continue;
  }
  const dir = path.dirname(fullPath);
  const html = fs.readFileSync(fullPath, 'utf8');

  // Check meta description
  if (!/<meta\s+name="description"\s+content="[^"]+"/i.test(html)) {
    fail(`${rel}: missing meta description`);
  }

  // Check forbidden external googleusercontent URLs
  if (/lh3\.googleusercontent\.com/i.test(html)) {
    fail(`${rel}: contains external lh3.googleusercontent.com URL`);
  }

  // Check duplicate id attributes
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) fail(`${rel}: duplicate id="${id}"`);
    seen.add(id);
  }

  // Check local src and href targets
  const refs = [...html.matchAll(/\s(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
  for (const rawRef of refs) {
    if (
      !rawRef ||
      rawRef === '#' ||
      rawRef.startsWith('http://') ||
      rawRef.startsWith('https://') ||
      rawRef.startsWith('mailto:') ||
      rawRef.startsWith('tel:') ||
      rawRef.startsWith('#')
    ) {
      if (rawRef === '#instagram' || rawRef === '#pinterest') {
        fail(`${rel}: dead social link ${rawRef}`);
      }
      continue;
    }
    const cleanRef = rawRef.split('#')[0].split('?')[0];
    if (!cleanRef) continue;
    const target = path.resolve(dir, cleanRef);
    if (!fs.existsSync(target)) {
      fail(`${rel}: broken local reference "${rawRef}" -> ${target}`);
    }
  }

  // Check inline script syntax
  const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)];
  scripts.forEach((m, idx) => {
    const code = m[1].trim();
    if (!code) return;
    try {
      new vm.Script(code, { filename: `${rel}#script-${idx}` });
    } catch (e) {
      fail(`${rel} inline script #${idx}: ${e.message}`);
    }
  });

  console.log(`OK: ${rel} audited`);
}

if (failures > 0) {
  console.error(`\nLint finished with ${failures} error(s).`);
  process.exit(1);
}
console.log('\nAll lint & static reference checks PASSED.');
