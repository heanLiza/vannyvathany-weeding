// Online invitation list. One name per line: add, edit or remove names here.
const GUEST_LISTS = [
  {
    title: 'List 1 · ខាងបៃលិន',
    names: `
ប្អូនស្រី មុិច នឹង ស្វាមី
ប្អូនស្រី មុំ នឹង ស្វាមី
ប្អូនស្រី លី នឹង ស្វាមី
លោក អ៊ុំ អានចន្ថា
លោកស្រី អ៊ីគា
បងស្រី លាប នឹង ស្វាមី
លោកស្រី សុីវ វិនដា នឹង ស្វាមី
លោកស្រី ឡាញ់ សម្ភស្ស នឹង ស្វាមី
លោកស្រី ឡាញ់ សម្ភស្ស នឹង ស្វាមី
លោក សុីម សីហា នឹង ភរិយា
លោក រស់ លឹមសេង នឹង ភរិយា
លោក សុន សត្យា នឹង ភរិយា
បង សម្ភស្ស នឹង ភរិយា
បង កុសល នឹង ភរិយា
លោកពូបន នឹង ភរិយា
លោក ពូ ផល នឹង ភរិយា
Mr. PANG SOCHEAT
`,
  },
  {
    title: 'List 2',
    names: `
Bong Chea Danet and Wife
Bong Sotheary and Husband
Bong Leak and Husband
Mr. Te Pichkong and Honey
Oun. Chamnan and Husband
Oun. Sokhorn and Husband
Bong Kong Vansak and Honey
Oun. Manu and Husband
Oun. Dara and Husband
Mr. Sathapana and Wife
Oun. Dy and Honey
Bong Kun Bunthan and Wife
Mr. Channou and Wife
Bong EngDa and Wife
Bong Sophat
Oun. Theareach and Wife
Bong Ratha and Wife
Oun. Kunthea and Honey
Oun. Noeurt and Honey
Bong. ThiDa
Bong. Chhairan and Wife
Bong. Polin and Wife
Bong. July and Husband
Mr. Davin and Wife
Bong. Samnang and Wife
Oun. Sun and Wife
Bong. Makara and Husband
Bong. Leap and Husband
Oun. Somontha and Honey
Bong. Kong Sim and Wife
Bong. Manut and Wife
Mr. Chhoeurn Sokha and Wife
Mr. Chhom Yor and Wife
Sister. Long Yanee and Husband
Bong. សាន់ ជោត នឹង ភរិយា
ណប់ចិត្ត ណារ៉េត នឹង ហាន់នី
Oun. KimLay and Honey
Oun. Sophanet and Honey
Oun. Somotha and Husband
Oun. Mean Mean and Honey
Sis. Senoun and Husband
Oun. Leak Leak and Honey
Bong. Vutheany and Husband
Mr. Navin and Honey
Bong. Pin Vannak and Wife
Nob. Teav Marady and Husband
Oun. Channa and Wife
Bong. Thai Thiang and Wife
Bong. Saboeurn and Wife
Oun. Kimeng and Wife
Bong. មាស រិទ្ធី នឹង ភរិយា
Oun.Thuy and Honey
Bong. Tom and Wife
Oun. Chuot Chhhy and Husband
Bong. Sophanha and Wife
Bong. Somaly and Wife
Mrs. Hun Nata and Husband
Mrs. Kimheak and Husband
Mrs. Darinet and Husband
Mrs. Davy and Husband
Ms. Lim and Honey
Ms. Hak Mouy and Honey
Mrs. Roza and Husband
Mrs. Sunly and Husband
A.Lex and Honey
SOPHAL and Honey
Phomphon and Honey
Mr. Kosal and Honey
Karaket and Husband
A. ហួង នឹង ស្វាមី
A. Khin Khin and Honey
A.Leang and Honey
Mrs. Leakhena and Husband
Mr. Kimchhay and Wife
Mr. Donnee
Mr. Khun Chhay and Honey
Mrs. Srey Neath and Husband
Oun. Kheng and Honey
Mouy Alex
Mr. Hun
Mr. Phearon and Wife
Mrs.Yong Channy and Husband
Oun. ESA
Sis.Sokunthea
Sis.Li Li
Nob.MoMo and Husband
Mrs. Sokla and Husband
Mrs. Somrus and Husband
Sis. Kimseak
Mr. Heng and Wife
Mr. BoRa and Honey
Bong. Dy and Honey
Mrs.Ly Sivmey and Husband
Pee Bo
Ms. Haa Naa
Oun. Chheng Brathna
Mrs. Nary and Husband
លោក លី សុផាន់យ៉ា នឹង ភរិយា
Sis. Souvathana and Husband
Oun. Vireak Volika and Husband
A.Tey and Husband
Mr. Ven Thav and Honey
Srey Leap and Husband
Sis. Kham Marina and Husband
បង ប្រុស នឹង ភរិយា
Ms. Ke Sokla
Mr. Sochea Sophy and Wife
Bong Suon Kheun and Wife
Ms. Van Van
Ms. Por Sovanna
`,
  },
  {
    title: 'List 3',
    names: `
Oun. Hak Angkearath
ម៉ាក់ អូនវៃវង្ស នឹង ស្វាមី
Bong. Long Channa and Wife
នេត្រ ដារ៉ាដែត នឹង ភរិយា
Mr. Yet Ratana and Wife
Mrs. Chiv Sokcheng and Husband
Mr. Seu Raksmey and Wife
Mr. Hea Hak and Wife
Mrs. Chhai Vanna
Ms. Leak Leak and Honey
លោក. រិន សុធា នឹង ភរិយា
Mrs. Srey Pov and Husband
Oun. Ning Ning
Bong. Chuoyheng and Wife
Chaing Ngichhong and Honey
Oun. Jii Vin
Ava Ley and Husband
Roeun Rany and Husband
Oun.Kim Seng
Chhai Nam Cheav
Ms. Veasna Sun and Honey
Sis. Chenda
JJ. Liman Hai and Husband
Sou Heang
`,
  },
    {
    title: 'List 4 · ភ្ញៀវនៅភ្នំពេញ ',
    names: `
B.Pho Net 
Oun.Ly Phannith 
Mrs.Srey Pov 
Oun.Kong Kannika 
Mrs.Ghech Hour 
Sister.Nak Chhorvin 
Sister.Lyhov Long with Daddy 
Mr.Sen Chamroeun and Honey
Mr.Yet Ratana
Mrs.Sna Channa 
ពិដោរ​ នឹង​ស្វាមី
​B.Leng Sengrang
Mrs.Tan Kimly
`,
  },
].map((list) => ({ ...list, names: list.names.trim().split('\n') }));

// Short code made from the name, used in links: ?g=code
// It changes only if the name itself is edited.
function guestCode(name) {
  let hash = 2166136261;
  for (const char of name) hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
  return (hash >>> 0).toString(36);
}

const findGuest = (code) => GUEST_LISTS.flatMap((list) => list.names).find((name) => guestCode(name) === code);
