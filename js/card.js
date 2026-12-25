// Adds a "picture card" button beside every guest: the wedding picture with the guest's name.
// Send it in Messenger as a photo, so the guest sees who it is from before tapping the link.
(() => {
  const picture = new Image();
  picture.src = 'images/share.jpg';

  async function makeCard(name) {
    await Promise.all([picture.decode(), document.fonts.load('40px Moul', name)]);
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(picture, 0, 0, 1200, 630);
    ctx.fillStyle = '#3f4a23';
    ctx.fillRect(0, 630, 1200, 170);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff6d8';
    ctx.font = '30px Moul, serif';
    ctx.fillText('សូមគោរពអញ្ជើញ', 600, 690);
    ctx.fillStyle = '#ffd873';
    ctx.font = '46px Moul, serif';
    ctx.fillText(name, 600, 765, 1120);
    const blob = await new Promise((done) => canvas.toBlob(done, 'image/jpeg', 0.9));
    return new File([blob], 'invitation.jpg', { type: 'image/jpeg' });
  }

  function save(file) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  // phones open the share menu; computers download the picture
  async function send(name) {
    const file = await makeCard(name);
    if (!navigator.canShare?.({ files: [file] })) return save(file);
    try {
      await navigator.share({ files: [file] });
    } catch (error) {
      if (error.name !== 'AbortError') save(file);
    }
  }

  function addButton(row) {
    if (row.querySelector('.card-button')) return;
    const name = row.firstElementChild.textContent;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'card-button';
    button.textContent = 'រូប';
button.addEventListener('click', () => {
  navigator.clipboard?.writeText(linkFor(name)).catch(() => {});
  send(name);
});
(row.querySelector('.messenger') || row).append(button);    row.append(button);
  }

  const addAll = () => document.querySelectorAll('#lists li, #added li').forEach(addButton);
  addAll();
  new MutationObserver(addAll).observe(document.querySelector('#added'), { childList: true });
})();
