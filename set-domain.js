// Run by Vercel at build time: writes your real address into the link preview tags.
const fs = require('fs');

const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
if (!domain) throw new Error('VERCEL_PROJECT_PRODUCTION_URL is missing: enable System Environment Variables in Vercel.');

const page = fs.readFileSync('index.html', 'utf8');
fs.writeFileSync('index.html', page.replaceAll('__SITE__', `https://${domain}`));
