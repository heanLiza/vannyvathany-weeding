// Vercel build script.
// Creates one static invitation page per guest so Messenger and Telegram
// can read the correct Open Graph tags before the Vue app starts.

const fs = require('fs');

const rawDomain =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL;

if (!rawDomain) {
  throw new Error(
    'Vercel domain is missing. Enable VERCEL_PROJECT_PRODUCTION_URL in Vercel System Environment Variables.',
  );
}

const site = `https://${rawDomain.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;

const { GUEST_LISTS, guestCode } = new Function(
  `${fs.readFileSync('js/guests.js', 'utf8')}; return { GUEST_LISTS, guestCode };`,
)();

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char]);

function setMeta(html, attribute, key, content) {
  const escaped = escapeHtml(content);
  const tag = `<meta ${attribute}="${key}" content="${escaped}">`;
  const pattern = new RegExp(
    `<meta\\s+[^>]*${attribute}=["']${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["'][^>]*>`,
    'i',
  );

  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }

  return html.replace('</head>', `  ${tag}\n</head>`);
}

function setTitle(html, title) {
  const safeTitle = escapeHtml(title);
  if (/<title>[\s\S]*?<\/title>/i.test(html)) {
    return html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  }
  return html.replace('</head>', `  <title>${safeTitle}</title>\n</head>`);
}

function addRootBase(html) {
  if (/<base\s/i.test(html)) return html;
  return html.replace('<head>', '<head>\n  <base href="/">');
}

const imageUrl = `${site}/images/share.jpg`;
const description =
  'សូមគោរពអញ្ជើញចូលរួមពិធីមង្គលការ គង់ វន្នី និង ឈួន វឌ្ឍនី ថ្ងៃសៅរ៍ ទី១៦ ខែមករា ឆ្នាំ២០២៧ វេលាម៉ោង ៥:០០ ល្ងាច នៅភោជនីយដ្ឋាន លីមាន ក្រុងសិរីសោភ័ណ ខេត្តបន្ទាយមានជ័យ';

// Build the main invitation HTML with absolute URLs.
let page = fs.readFileSync('index.html', 'utf8').replaceAll('__SITE__', site);
page = setMeta(page, 'property', 'og:image', imageUrl);
page = setMeta(page, 'property', 'og:image:secure_url', imageUrl);
page = setMeta(page, 'property', 'og:image:type', 'image/jpeg');
page = setMeta(page, 'property', 'og:image:width', '1200');
page = setMeta(page, 'property', 'og:image:height', '630');
page = setMeta(page, 'property', 'og:description', description);
page = setMeta(page, 'name', 'twitter:card', 'summary_large_image');

fs.writeFileSync('index.html', page);

// Keep the admin page's own preview metadata absolute too.
let invitePage = fs.readFileSync('invite.html', 'utf8').replaceAll('__SITE__', site);
invitePage = setMeta(
  invitePage,
  'property',
  'og:image',
  `${site}/images/share-invite.jpg`,
);
fs.writeFileSync('invite.html', invitePage);

// Generate a separate, crawlable HTML document for every guest link.
for (const name of GUEST_LISTS.flatMap((list) => list.names)) {
  const code = guestCode(name);
  const guestTitle = `សូមគោរពអញ្ជើញ ${name}`;
  const guestUrl = `${site}/g/${code}`;

  let guestPage = addRootBase(page);
  guestPage = setTitle(guestPage, guestTitle);
  guestPage = setMeta(guestPage, 'property', 'og:title', guestTitle);
  guestPage = setMeta(guestPage, 'property', 'og:description', description);
  guestPage = setMeta(guestPage, 'property', 'og:url', guestUrl);
  guestPage = setMeta(guestPage, 'property', 'og:image', imageUrl);
  guestPage = setMeta(guestPage, 'property', 'og:image:secure_url', imageUrl);
  guestPage = setMeta(guestPage, 'property', 'og:image:type', 'image/jpeg');
  guestPage = setMeta(guestPage, 'property', 'og:image:width', '1200');
  guestPage = setMeta(guestPage, 'property', 'og:image:height', '630');
  guestPage = setMeta(
    guestPage,
    'property',
    'og:image:alt',
    'សំបុត្រអញ្ជើញមង្គលការ វន្នី និង វឌ្ឍនី',
  );

  const outputDir = `g/${code}`;
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(`${outputDir}/index.html`, guestPage);
}

// TEST: a text-only preview page at /test
const testPage = setMeta(
  addRootBase(page).replace(/<meta[^>]+(og:image|twitter:card)[^>]*>\s*/g, ''),
  'property', 'og:url', `${site}/test`,
);
fs.mkdirSync('test', { recursive: true });
fs.writeFileSync('test/index.html', testPage);