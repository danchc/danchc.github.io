// GitHub Pages serves docs/ as web root, but @angular/build writes to docs/browser/.
// Flatten docs/browser/* into docs/ so Pages can serve index.html from the root.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'docs');
const browser = path.join(out, 'browser');

if (!fs.existsSync(browser)) {
  console.error('flatten-docs: docs/browser not found, run ng build first');
  process.exit(1);
}

// remove stale docs content (keep nothing from previous builds)
for (const entry of fs.readdirSync(out)) {
  if (entry === 'browser') continue;
  fs.rmSync(path.join(out, entry), { recursive: true, force: true });
}

fs.cpSync(browser, out, { recursive: true });
fs.rmSync(browser, { recursive: true, force: true });
console.log('flatten-docs: docs/browser flattened into docs/');