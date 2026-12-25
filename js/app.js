const VENUE = 'ភោជនីយដ្ឋាន លីមាន ក្រុងសិរីសោភ័ណ ខេត្តបន្ទាយមានជ័យ';
const DEFAULT_GUEST = 'ភ្ញៀវកិត្តិយស';

// [icon number, time, event]
const SCHEDULE = [
  [1, '០៥:០០ ព្រឹក', 'កូនកំលោះងើបយកវេលា'],
  [2, '០៧:០០ ព្រឹក', 'ពិធីសែនក្រុងពាលី'],
  [3, '០៧:៤០ ព្រឹក', 'ពិធីហែជំនូនកំណត់ចូលរោងជ័យ'],
  [4, '០៩:០០ ព្រឹក', 'អញ្ជើញភ្ញៀវកិត្តិយសពិសាបបរ'],
  [5, '០៩:៣០ ព្រឹក', 'ពិធីបំពាក់ចិញ្ចៀន'],
  [6, '១១:០០ ព្រឹក', 'ពិធីកាត់សក់បង្កក់សិរី កូនប្រុស-កូនស្រី'],
  [7, '១២:០០ ថ្ងៃត្រង់', 'អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារថ្ងៃត្រង់'],
  [8, '០១:០០ រសៀល', 'ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត'],
  [9, '០២:០០ រសៀល', 'ពិធីសំពះផ្ទឹមសែនចងដៃ បង្វិលពពិល'],
  [11, '០៣:៣០ រសៀល', 'រៀបចំទទួលភ្ញៀវកិត្តិយស'],
  [12, '០៥:០០ ល្ងាច', 'អញ្ជើញភ្ញៀវកិត្តិយសពិសាភោជនាហារ'],
];

// Gallery groups: blue uniform, Khmer red, white suit, khaki uniform
// Each photo: [file name, layout class]
const SETS = [
  [['9100','wide'],['9120',''],['9121',''],['9122','']],
  [['a2','wide'],['a1','half'],['a3','half'],['a5','wide'],['a4','wide tall']],
  [['8999','wide'],['9005',''],['9006',''],['9007',''],['9008',''],['9013',''],['9186',''],['9184','half'],['9185','half']],
  [['p1','half'],['8995','half'],['9011',''],['9018',''],['9160','']],
];

const { createApp, ref } = Vue;

createApp({
  directives: {
    // fade an element in when it first becomes visible
    rv: {
      mounted(el) {
        el.classList.add('rv');
        new IntersectionObserver(([entry], observer) => {
          if (entry.isIntersecting) {
            el.classList.add('in');
            observer.disconnect();
          }
        }).observe(el);
      },
    },
  },
  setup() {
    const open = ref(false);
    const saveDate = ref(false);
    const playing = ref(false);
    const music = ref();
    const big = ref('');
    let timer;
    let changedAt = 0; // when the screen last changed
    let touchY = 0;

    const play = () => music.value.play()
      .then(() => {
        playing.value = true;
        removeEventListener('pointerdown', unlockMusic);
      })
      .catch(() => (playing.value = false));

    const toggle = () => {
      if (!playing.value) return play();
      music.value.pause();
      playing.value = false;
    };

    const skip = () => {
      clearTimeout(timer);
      if (!open.value) play();
      open.value = true;
      saveDate.value = false;
    };

    const start = () => {
      open.value = true;
      saveDate.value = true;
      play();
      changedAt = Date.now();
      timer = setTimeout(skip, 4000);
    };

    // tap, scroll or swipe goes to the next screen
    const next = () => {
      // one long scroll must not jump over two screens
      if (Date.now() - changedAt < 600) return;
      if (!open.value) start();
      else if (saveDate.value) skip();
    };
    const onWheel = (event) => event.deltaY > 0 && next();
    const onTouchStart = (event) => (touchY = event.touches[0].clientY);
    const onTouchEnd = (event) => touchY - event.changedTouches[0].clientY > 30 && next();

    // browsers block music after a mouse-wheel scroll, so the next tap starts it
    function unlockMusic(event) {
      if (open.value && !event.target.closest('.tools')) play();
    }
    addEventListener('pointerdown', unlockMusic);

    // the guest name comes from the link: /g/code, /m/code or ?g=code (or ?to=Name for a name not in the list)
    const params = new URLSearchParams(location.search);
    const code = params.get('g') || location.pathname.match(/\/[gm]\/([a-z0-9]+)/)?.[1];
    const guest = findGuest(code) || params.get('to') || DEFAULT_GUEST;

    return {
      open, saveDate, playing, music, big, guest, toggle, skip, next, onWheel, onTouchStart, onTouchEnd,
      venue: VENUE,
      schedule: SCHEDULE,
      sets: SETS,
      hide: (event) => (event.target.style.display = 'none'),
      photo: (name) => ({ backgroundImage: `url(images/photos/${name}.webp)` }),
    };
  },
}).mount('#app');