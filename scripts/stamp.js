// Adds a content hash to local CSS and image URLs in index.html, so browsers
// fetch the new file after every change instead of a stale cached copy.
const fs = require('fs');
const crypto = require('crypto');
const hash = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 10);
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace(/(href|src)="(assets\/[^"?]+\.(?:css|png|webp|svg|jpg))(?:\?v=[^"]*)?"/g,
  (m, attr, path) => `${attr}="${path}?v=${hash(path)}"`);
fs.writeFileSync('index.html', html);
console.log('stamped', (html.match(/\?v=/g) || []).length, 'asset URLs');
