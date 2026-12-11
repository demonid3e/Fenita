// Decodes the base64 icon files into PNGs at Netlify build time.
// (Icons are stored as .b64 text so they can be committed as plain text.)
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'icons');
for (const file of fs.readdirSync(dir)) {
  if (file.endsWith('.png.b64')) {
    const b64 = fs.readFileSync(path.join(dir, file), 'utf8').replace(/\s/g, '');
    const out = path.join(dir, file.replace(/\.b64$/, ''));
    fs.writeFileSync(out, Buffer.from(b64, 'base64'));
    console.log('wrote', out);
  }
}
