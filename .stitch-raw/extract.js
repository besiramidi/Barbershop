const fs = require('fs');
const path = require('path');
const base = __dirname;
const out = path.resolve(base, '..');
const map = {
  home: 'index.html',
  services: 'services.html',
  portfolio: 'portfolio.html',
  contact: 'contact.html',
};
Object.entries(map).forEach(([name, file]) => {
  const raw = fs.readFileSync(path.join(base, `${name}.json`), 'utf8');
  const data = JSON.parse(raw);
  if (!data.htmlContent) throw new Error(`no htmlContent for ${name}`);
  fs.writeFileSync(path.join(out, file), data.htmlContent);
  console.log(`wrote ${file} (${data.htmlContent.length} bytes)`);
});
