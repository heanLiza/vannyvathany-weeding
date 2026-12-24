// Builds one personal link per guest
const $ = (selector) => document.querySelector(selector);

const linkFor = (name) => {
  const url = new URL($('#site').value.trim() || 'index.html', location.href);
  if (url.protocol !== 'file:' && url.pathname.endsWith('/index.html')) url.pathname = url.pathname.slice(0, -'index.html'.length);
  // listed names get a short code; a typed name has to travel inside the link
  if (findGuest(guestCode(name))) url.searchParams.set('g', guestCode(name));
  else url.searchParams.set('to', name);
  return url.href;
};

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
  row.append(label, createButton('ចម្លង Link', (button) => copy(linkFor(name), button)));
  return row;
}

GUEST_LISTS.forEach(({ title, names }) => {
  const section = document.createElement('details');
  const summary = document.createElement('summary');
  const list = document.createElement('ol');
  summary.textContent = `${title} (${names.length})`;
  list.append(...names.map(createRow));
  const copyAll = createButton('ចម្លងទាំងអស់', (button) =>
    copy(names.map((name) => `${name}\n${linkFor(name)}`).join('\n\n'), button));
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
