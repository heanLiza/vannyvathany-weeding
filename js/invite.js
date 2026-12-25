// Builds one personal link and invitation message per guest
const $ = (selector) => document.querySelector(selector);

const linkFor = (name) => {
  const base = new URL($('#site').value.trim() || 'index.html', location.href);
  const code = guestCode(name);
  const listed = Boolean(findGuest(code));
  const local = base.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(base.hostname);

  // on the real site, each listed guest has their own page with their own link preview
  if (listed && !local) return new URL(`g/${code}`, base).href;

  base.searchParams.set(listed ? 'g' : 'to', listed ? code : name);
  return base.href;
};

// Messenger gets the text-only page (/m/code) instead of the picture page
const messengerLinkFor = (name) => linkFor(name).replace('/g/', '/m/');

// the text a guest receives, readable even if the app shows no preview
const captionFor = (name) => `សូមគោរពអញ្ជើញ ${name}
ចូលរួមពិធីមង្គលការ គង់ វន្នី និង ឈួន វឌ្ឍនី
📅 ថ្ងៃសៅរ៍ ទី១៦ ខែមករា ឆ្នាំ២០២៧
🕔 វេលាម៉ោង ៥:០០ ល្ងាច
📍 ភោជនីយដ្ឋាន លីមាន ក្រុងសិរីសោភ័ណ ខេត្តបន្ទាយមានជ័យ

សូមចុចលើ Link ខាងក្រោម ដើម្បីបើកសំបុត្រអញ្ជើញ៖`;

// Telegram: caption and link in one message
const messageFor = (name) => `${captionFor(name)}
${linkFor(name)}`;

async function copy(text, button) {
  const label = button.textContent;
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = 'បានចម្លង ✓';
  } catch {
    prompt('Copy:', text);
  }
  setTimeout(() => (button.textContent = label), 1500);
}

function createButton(text, onClick) {
  const button = document.createElement('button');
  button.textContent = text;
  button.addEventListener('click', () => onClick(button));
  return button;
}

function createRow(name) {
  const row = document.createElement('li');
  const label = document.createElement('span');
  label.textContent = name;
  const actions = document.createElement('div');
  const telegram = createButton('Telegram', (button) => copy(messageFor(name), button));
  telegram.className = 'telegram';
  // Messenger: caption and link are sent as two messages, so the link stays clickable
  const messenger = document.createElement('div');
  const title = document.createElement('b');
  messenger.className = 'messenger';
  title.textContent = 'Messenger';
  messenger.append(
    title,
    createButton('ចម្លងសារ', (button) => copy(captionFor(name), button)),
    createButton('ចម្លង Link', (button) => copy(messengerLinkFor(name), button)),
  );
  actions.append(telegram, messenger);
  row.append(label, actions);
  return row;
}

GUEST_LISTS.forEach(({ title, names }) => {
  const section = document.createElement('details');
  const summary = document.createElement('summary');
  const list = document.createElement('ol');
  summary.textContent = `${title} (${names.length})`;
  list.append(...names.map(createRow));
  const copyAll = createButton('ចម្លងទាំងអស់', (button) =>
    copy(names.map(messageFor).join('\n\n———\n\n'), button));
  section.append(summary, copyAll, list);
  $('#lists').append(section);
});

// a name typed by hand
$('#add').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = $('#name').value.trim();
  if (!name) return;
  $('#added').prepend(createRow(name));
  $('#name').value = '';
});

$('#search').addEventListener('input', (event) => {
  const query = event.target.value.trim().toLowerCase();
  document.querySelectorAll('details').forEach((section) => {
    section.querySelectorAll('li').forEach((row) => {
      row.hidden = !row.firstChild.textContent.toLowerCase().includes(query);
    });
    section.open = Boolean(query) && Boolean(section.querySelector('li:not([hidden])'));
  });
});

$('#site').value = new URL('index.html', location.href).href;