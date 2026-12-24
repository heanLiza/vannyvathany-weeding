// Run by Vercel at build time:
// 1. writes your real address into the link preview tags (index.html and invite.html)
// 2. creates one page per guest (/g/code) so each link previews with the guest's name
const fs = require('fs');

const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
if (!domain) throw new Error('VERCEL_PROJECT_PRODUCTION_URL is missing: enable System Environment Variables in Vercel.');
const site = `https://${domain}`;

const { GUEST_LISTS, guestCode } = new Function(
  `${fs.readFileSync('js/guests.js', 'utf8')}; return { GUEST_LISTS, guestCode };`,
)();

const page = fs.readFileSync('index.html', 'utf8').replaceAll('__SITE__', site);
fs.writeFileSync('index.html', page);
fs.writeFileSync('invite.html', fs.readFileSync('invite.html', 'utf8').replaceAll('__SITE__', site));

const escape = (text) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

for (const name of GUEST_LISTS.flatMap((list) => list.names)) {
  const code = guestCode(name);
  const title = `សូមគោរពអញ្ជើញ ${escape(name)}`;
  const guestPage = page
    // files are loaded from the site root, not from /g/
    .replace('<head>', '<head>\n<base href="/">\n<meta name="robots" content="noindex">')
    .replace(/<title>.*<\/title>/, () => `<title>${title}</title>`)
    .replace(/(property="og:title" content=")[^"]*/, (_, start) => start + title)
    .replace(/(property="og:url" content=")[^"]*/, (_, start) => `${start}${site}/g/${code}`);
  fs.mkdirSync(`g/${code}`, { recursive: true });
  fs.writeFileSync(`g/${code}/index.html`, guestPage);
}
