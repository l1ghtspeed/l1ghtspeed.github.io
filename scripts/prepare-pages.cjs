const fs = require('fs');
const path = require('path');
const essay = require('../src/content/productive-work.json');
const build = path.resolve(__dirname, '../build');
const index = fs.readFileSync(path.join(build, 'index.html'));
// GitHub Pages does not provide a server-side SPA fallback. Emit an entry point
// for every public route so direct links and browser refreshes return HTTP 200.
for (const route of ['about', 'photography', 'techblog', `writing/${essay.slug}`]) {
  const destination = path.join(build, route);
  fs.mkdirSync(destination, { recursive: true });
  fs.writeFileSync(path.join(destination, 'index.html'), index);
}
fs.writeFileSync(path.join(build, '404.html'), index);
fs.writeFileSync(path.join(build, '.nojekyll'), '');
