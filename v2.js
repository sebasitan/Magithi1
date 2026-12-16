/* Magithi v2 — shared data + components (home + category) */
(function(){
const P = {
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  heart:'<path d="M12 20s-7-4.4-9-9.2C1.7 7.4 4 4 7.4 4c2 0 3.6 1.2 4.6 2.8C13 5.2 14.6 4 16.6 4 20 4 22.3 7.4 21 10.8 19 15.6 12 20 12 20z"/>',
  cart:'<path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="20.5" r="1.3"/><circle cx="17.5" cy="20.5" r="1.3"/>',
  phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  truck:'<path d="M2 6h12v10H2zM14 9h4l3 3.5V16h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  leaf:'<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 13 11"/>',
  flask:'<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
  shield:'<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  left:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  chev:'<path d="m6 9 6 6 6-6"/>',
  chevr:'<path d="m9 6 6 6-6 6"/>',
  chevl:'<path d="m15 6-6 6 6 6"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
  check:'<path d="m5 12 5 5 9-10"/>',
  gift:'<path d="M4 10h16v11H4zM2 7h20v3H2zM12 7v14M12 7S10 3 7.5 3 5 5.5 7 7M12 7s2-4 4.5-4S19 5.5 17 7"/>',
  filter:'<path d="M4 5h16l-6 8v6l-4 1v-7z"/>',
  grid:'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  home:'<path d="M3 11 12 4l9 7M5 10v10h14V10"/>',
  hands:'<path d="M12 21c-4-2-8-5-8-10a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5-4 8-8 10z"/>',
  pot:'<path d="M4 10h16l-1.5 9a2 2 0 0 1-2 1.7h-9a2 2 0 0 1-2-1.7zM3 10h18M9 6c0-1.5 1-2 1-3M14 6c0-1.5 1-2 1-3"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  quote:'<path d="M9 7H5v6h4c0 2-1 3-3 4M19 7h-4v6h4c0 2-1 3-3 4"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  chat:'<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.1z"/><path d="M9 10h6M9 13h4"/>',
  send:'<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>'
};
const ic = (n,c='i') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const SOC = {
  fb:'<svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/></svg>',
  ig:'<svg viewBox="0 0 24 24"><path d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM17 6a1.1 1.1 0 1 0 0 2.2A1.1 1.1 0 0 0 17 6zM21.9 7.4c-.1-1.6-.4-3-1.6-4.1C19.2 2.1 17.8 1.8 16.2 1.7 14.6 1.6 9.4 1.6 7.8 1.7c-1.6.1-3 .4-4.1 1.6C2.5 4.4 2.2 5.8 2.1 7.4 2 9 2 14.2 2.1 15.8c.1 1.6.4 3 1.6 4.1 1.1 1.1 2.5 1.5 4.1 1.6 1.6.1 6.8.1 8.4 0 1.6-.1 3-.4 4.1-1.6 1.1-1.1 1.5-2.5 1.6-4.1.1-1.6.1-6.8 0-8.4z"/></svg>',
  yt:'<svg viewBox="0 0 24 24"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3z"/></svg>'
};

/* ---------- CATALOG ---------- */
const CATS = [
  {id:'healthy-foods', name:'Healthy Foods', tag:'Naturally crafted', body:'#b5652a', fills:['#9b4f3a','#d9b26a','#efe2c4','#6b2f2a','#c99a52'], w:['500g','1kg'], base:85,
   img:'img/cat-healthy-foods-1400.webp', soft:'#fbeee2',
   items:['Ragi Flour','Kambu Flour','Thinai Rice','Samai Rice','Varagu Rice','Kuthiraivali Rice','Mappillai Samba Rice','Karuppu Kavuni Rice','Palm Jaggery (Karupatti)','Jaggery Powder','Sprouted Green Gram','Millet Noodles']},
  {id:'health-mix', name:'Traditional Health Mix', tag:'High protein', body:'#8a6d2f', fills:['#d8c09a','#c7a77a','#b98d62','#e3d2b0'], w:['250g','500g'], base:149,
   img:'img/cat-health-mix-1400.webp', soft:'#f6efdd',
   items:['Sathu Maavu Health Mix','Multigrain Health Mix','Ragi Malt','Kids Health Mix','Sprouted Ragi Mix','Badam Health Mix','Moringa Health Mix','Kambu Koozh Mix','Diabetic Care Mix','Protein Power Mix','Nuts & Seeds Mix','Karupatti Health Mix']},
  {id:'herbal', name:'Herbal Powders', tag:'Traditional ingredients', body:'#3f7a2a', fills:['#7d9a3a','#c9a62a','#8aa64a','#e2b13a','#6b8a32','#b34a5a'], w:['100g','250g'], base:79,
   img:'img/cat-herbal-1400.webp', soft:'#ecf4e2',
   items:['Moringa Leaf Powder','Aavaram Poo Powder','Nilavembu Powder','Thoothuvalai Powder','Vallarai Powder','Karisalankanni Powder','Amla Powder','Turmeric Powder','Curry Leaf Powder','Neem Leaf Powder','Hibiscus Powder','Triphala Powder']},
  {id:'snacks', name:'Traditional Snacks', tag:'Made the old way', body:'#c2452d', fills:['#e0a43a','#d38a2e','#8c5a2b','#e7c46a'], w:['200g','400g'], base:99,
   img:'img/cat-snacks-1400.webp', soft:'#fdeae3',
   items:['Kai Murukku','Thattai','Ragi Murukku','Kambu Laddu','Ellu Urundai','Kadalai Mittai','Athirasam','Ribbon Pakoda','Millet Mixture','Banana Chips','Ragi Cookies','Thinai Laddu']},
  {id:'breakfast', name:'Breakfast & Podi', tag:'Ready in minutes', body:'#d08a1c', fills:['#e2a238','#c8792c','#6d7a2c','#b85a2a','#efe0b8'], w:['100g','250g'], base:65,
   img:'img/1543376798-62-900.webp', soft:'#fdf2dc',
   items:['Idly Podi','Paruppu Podi','Karuveppilai Podi','Ellu Podi','Poondu Podi','Kollu Podi','Ragi Dosa Mix','Kambu Idly Mix','Adai Mix','Millet Upma Mix','Pongal Mix','Puttu Flour']},
  {id:'cooking', name:'Cooking Essentials', tag:'Pure & unadulterated', body:'#2f6014', fills:['#c8541f','#a52a1a','#9c7a3a','#e7b52a','#5a3a2a','#f2dfa0'], w:['250g','500g'], base:89,
   img:'img/1771541897176-1800.webp', soft:'#eef4e6',
   items:['Sambar Powder','Rasam Powder','Chilli Powder','Coriander Powder','Garam Masala','Chicken Masala','Groundnut Oil (Cold-pressed)','Gingelly Oil (Cold-pressed)','Coconut Oil (Cold-pressed)','Rock Salt','Seedless Tamarind','Black Pepper']}
];
/* Cosmetics has its own page, so it is kept out of the food category grids */
const COSMETICS = {id:'cosmetics', name:'Cosmetics', tag:'Herbal personal care', body:'#7b4f86', fills:['#8aa64a','#c9a62a','#b34a5a','#6b8a32'], w:['100g','200g'], img:'img/cat-herbal-1400.webp', soft:'#f4ecf6',
  /* sub-categories for the Cosmetics page (chips + filter). Live site: managed in Admin > Categories */
  subs:[{id:'face', name:'Face Care', tag:'Gentle herbal face care', soft:'#f4ecf6', img:'img/cat-herbal-1400.webp'},
        {id:'hair', name:'Hair Care', tag:'Traditional hair care', soft:'#eef4e6', img:'img/cat-herbal-1400.webp'},
        {id:'body', name:'Bath & Body', tag:'Fresh herbal bathing', soft:'#fdf2dc', img:'img/cat-herbal-1400.webp'}]};
const rs = n => '₹'+(+n).toFixed(2);
const PRODUCTS = [];
CATS.forEach((c,ci)=>c.items.forEach((n,i)=>{
  const seed = (ci*13 + i*7) % 11;
  const price = Math.round((c.base + seed*9 + (i%3)*15)/1)*1;
  const isOil = /Oil/.test(n);
  const off = [0,0,10,0,15,0,0,20,0,0,5,0][(i+ci)%12];
  PRODUCTS.push({
    id:`${c.id}-${i}`, cat:c.id, name:n, fill:c.fills[i%c.fills.length], body:c.body,
    w: isOil ? ['500ml','1L'] : c.w,
    price: isOil ? 240 + i*12 : price,
    mrp: off ? Math.round(price/(1-off/100)) : 0, off,
    rating: (4.2 + ((ci+i*3)%8)/10).toFixed(1), reviews: 18 + ((ci*31+i*17)%240),
    badge: i===0||i===3 ? 'best' : (i===9 ? 'new' : (off ? 'off' : '')),
    pop: ((ci*5+i*11)%17), date: (i*7+ci*3)%23,
    /* stock per pack size (sample numbers; live store reads these from Admin > Inventory) */
    stock: [0,1].map(k => (ci*5+i*7+k*3)%13===4 ? 0 : 2+((ci*7+i*3+k*11)%28)),
    /* YouTube video ID for "How to Prepare" (set in Admin; empty = section hidden) */
    video: ''
  });
}));
/* sample cosmetics: names, prices and stock to be replaced by the client's own list */
[['Nalangu Maavu Bath Powder',145,'body'],['Shikakai Hair Wash Powder',130,'hair'],['Aloe Vera Gel',160,'face'],['Avarampoo Face Pack',120,'face'],['Kuppaimeni Soap',75,'body'],['Vetiver Soap',80,'body'],['Herbal Hair Oil',220,'hair'],['Rose Face Pack',115,'face']].forEach(([n,price,sub],i)=>{
  PRODUCTS.push({id:`cosmetics-${i}`, cat:'cosmetics', sub, name:n, fill:COSMETICS.fills[i%4], body:COSMETICS.body, w:COSMETICS.w, price, mrp:0, off:0,
    rating:(4.2+(i%6)/10).toFixed(1), reviews:20+i*13, badge:i===0?'best':(i===3?'new':''), pop:3+i, date:4+i, stock:[12,9], video:''});
});

/* demo cases asked for in the client's feedback */
const _p = id => PRODUCTS.find(x=>x.id===id);
_p('health-mix-0').stock = [24,0];          /* Health Mix 500g sold out, 250g available */
_p('herbal-2').stock = [0,0];               /* fully sold out product */
_p('snacks-1').stock = [3,8];               /* low stock: "Only 3 left" */
['health-mix-0','health-mix-1','health-mix-2','breakfast-6','healthy-foods-0'].forEach(id=>_p(id).video='demo');
/* products the client marks "Free Shipping" by hand in Admin (sample picks). Orders containing one ship free. */
['health-mix-3','herbal-0'].forEach(id=>_p(id).freeShip=true);
/* Admin > Products > Free shipping (prototype: the admin saves the ticked list in this browser) */
const _local = k => { try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } };
const _fs = _local('mg_freeship'); if(Array.isArray(_fs)) PRODUCTS.forEach(p=>p.freeShip=_fs.includes(p.id));
const inStock = (p,k) => (p.stock[k]||0) > 0;
const firstSize = p => { const k = p.stock.findIndex(s=>s>0); return k<0 ? 0 : k; };
const soldOut = p => p.stock.every(s=>!s);


/* ---------- CATEGORY ICONS (flat illustrated, sample style) ---------- */
const O='stroke="#4a3418" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"';
const CICON = {
  'healthy-foods':`<path d="M24 45V13" ${O} fill="none"/><path d="M24 30c-5 0-9-3-11-7 5-1 9 2 11 7zM24 30c5 0 9-3 11-7-5-1-9 2-11 7z" fill="#7cb342" ${O}/>`+
    [[24,9,0],[19.5,15,-28],[28.5,15,28],[19.5,22,-28],[28.5,22,28]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="3.4" ry="5.2" transform="rotate(${r} ${x} ${y})" fill="#f0b443" ${O}/>`).join(''),
  'health-mix':`<path d="M13 21c1.5-6 5.5-9 11-9s9.5 3 11 9z" fill="#ecd7a9" ${O}/><circle cx="20" cy="16" r=".9" fill="#b9935a"/><circle cx="27" cy="15" r=".9" fill="#b9935a"/><circle cx="24" cy="18" r=".9" fill="#b9935a"/>
    <path d="M7 21h34c0 9.5-7.5 16-17 16S7 30.5 7 21z" fill="#c9773a" ${O}/><path d="M11 25h26" stroke="#e9a466" stroke-width="1.6" fill="none"/><path d="M18 37h12l-1.5 4.5h-9z" fill="#9b5a28" ${O}/><path d="M33 8 26 19" stroke="#8a5a2b" stroke-width="2.6" stroke-linecap="round"/>`,
  'herbal':`<path d="M23 43C10 37 7 23 13 9c11 4 15 17 10 34z" fill="#8bc34a" ${O}/><path d="M23 43c-1-11-4-21-9-30" ${O} fill="none" stroke="#5a8a28"/>
    <path d="M25 43c13-5 17-18 11-31-10 4-15 15-11 31z" fill="#4f8a24" ${O}/><path d="M25 43c2-10 5-19 10-28" stroke="#9ccc65" stroke-width="1.4" fill="none"/>`,
  'snacks':`<ellipse cx="24" cy="35" rx="16" ry="6" fill="#c97a22" ${O}/><ellipse cx="24" cy="29" rx="16" ry="6" fill="#e39a32" ${O}/><ellipse cx="24" cy="23" rx="16" ry="6" fill="#f4bd52" ${O}/>
    <path d="M24 23c-2 0-3-1-2-2s4-1 5 0 0 4-3 4-7-1-7-3 4-5 9-4 8 3 6 6" stroke="#b5701c" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
  'breakfast':`<ellipse cx="24" cy="31" rx="19" ry="8" fill="#dfe6e0" ${O}/><ellipse cx="24" cy="30" rx="15" ry="5.5" fill="#f4f6f2" stroke="#b9c2ba" stroke-width="1"/>
    <path d="M10 27c0-5 3-8 7-8s7 3 7 8z" fill="#fffaf0" ${O}/><path d="M18 26c0-5 3-8 7-8s7 3 7 8z" fill="#fffdf6" ${O}/><path d="M26 28c0-5 3-8 7-8s6 3 6 8z" fill="#fffaf0" ${O}/>
    <circle cx="36" cy="33" r="3.5" fill="#7cb342" ${O}/><circle cx="13" cy="33" r="3" fill="#e8742a" ${O}/>`,
  'cooking':`<path d="M10 21h28v11a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z" fill="#7aa64a" ${O}/><path d="M10 26h28" stroke="#5e8a34" stroke-width="1.4"/>
    <path d="M14 19a10 6.5 0 0 1 20 0z" fill="#a5cc6b" ${O}/><path d="M7 20h34" ${O} stroke-width="2.4" fill="none"/><circle cx="24" cy="11.5" r="2.2" fill="#a5cc6b" ${O}/>
    <path d="M10 25H6.5M38 25h3.5" ${O} stroke-width="2.4"/><path d="M19 6c-1-1.5 1-2.5 0-4M29 6c-1-1.5 1-2.5 0-4" stroke="#b9b2a2" stroke-width="1.3" fill="none" stroke-linecap="round"/>`
};
CICON.face=`<circle cx="24" cy="26" r="14" fill="#f7d9c4" ${O}/><path d="M18 24h.01M30 24h.01" ${O} stroke-width="2.4"/><path d="M18.5 31c3 3 8 3 11 0" ${O} fill="none"/><path d="M36 6c-7 0-11 4-11 10 7 0 11-4 11-10z" fill="#8bc34a" ${O}/>`;
CICON.hair=`<rect x="17" y="19" width="14" height="22" rx="4" fill="#c9a062" ${O}/><rect x="20" y="10" width="8" height="9" rx="2" fill="#7b4f86" ${O}/><path d="M17 29h14" ${O} fill="none"/><circle cx="24" cy="35" r="2.2" fill="#fff4d6" ${O}/>`;
CICON.body=`<rect x="7" y="23" width="34" height="16" rx="6" fill="#a5cc6b" ${O}/><path d="M13 29h22" stroke="#e8f3d4" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="14" r="4" fill="#fff" ${O}/><circle cx="27" cy="9" r="3" fill="#fff" ${O}/><circle cx="34" cy="16" r="2.4" fill="#fff" ${O}/>`;
const catIcon = id => `<svg class="cicon" viewBox="0 0 48 48" aria-hidden="true">${CICON[id]||''}</svg>`;

/* ---------- PACK ARTWORK (placeholder for real pack shots) ---------- */
let gid = 0;
function wrapName(n){
  const words = n.replace(/\(.*\)/,'').trim().split(' '); const lines=[''];
  words.forEach(w=>{ const l=lines[lines.length-1]; if((l+' '+w).trim().length>12 && l) lines.push(w); else lines[lines.length-1]=(l+' '+w).trim(); });
  return lines.slice(0,3);
}
function pack(p, cls='pack'){
  const id = 'pk'+(gid++); const lines = wrapName(p.name); const fs = lines.length>2?13:15;
  const ty = 112 - (lines.length-1)*fs/2;
  const dots = Array.from({length:14},(_,k)=>`<circle cx="${82+((k*37)%36)}" cy="${178+((k*23)%30)}" r="${1+(k%3)*.6}" fill="rgba(255,255,255,.35)"/>`).join('');
  return `<svg class="${cls}" viewBox="0 0 200 240" role="img" aria-label="${p.name} pack">
  <defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity=".12"/></linearGradient>
  <clipPath id="${id}c"><circle cx="100" cy="192" r="25"/></clipPath></defs>
  <path d="M32 26q0-10 10-10h116q10 0 10 10l7 196q0 10-10 10H35q-10 0-10-10z" fill="${p.body}"/>
  <path d="M32 26q0-10 10-10h116q10 0 10 10l7 196q0 10-10 10H35q-10 0-10-10z" fill="url(#${id})"/>
  <rect x="32" y="16" width="136" height="14" rx="4" fill="#000" opacity=".14"/>
  <path d="M40 23h120" stroke="#fff" stroke-opacity=".35" stroke-dasharray="3 3"/>
  <circle cx="100" cy="23" r="3.2" fill="#fff" opacity=".85"/>
  <rect x="44" y="42" width="112" height="118" rx="12" fill="#fffdf6"/>
  <g transform="translate(64 50)"><path d="M6 14c0-7 5-11 12-11 0 7-4 12-11 12" fill="#6cb51e"/><text x="21" y="14" font-family="Inter,sans-serif" font-weight="800" font-size="15" fill="#2f6014">Magithi</text></g>
  <path d="M56 72h88" stroke="#2f6014" stroke-opacity=".25"/>
  <text text-anchor="middle" font-family="Outfit,Inter,sans-serif" font-weight="700" font-size="${fs}" fill="#1b1f17">${lines.map((l,k)=>`<tspan x="100" y="${ty+k*(fs+3)}">${l}</tspan>`).join('')}</text>
  <text x="100" y="150" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="7.5" letter-spacing="1.2" fill="#4f8a24">100% NATURAL</text>
  <circle cx="100" cy="192" r="28" fill="#fff" opacity=".9"/>
  <g clip-path="url(#${id}c)"><rect x="70" y="160" width="60" height="60" fill="${p.fill}"/>${dots}<ellipse cx="92" cy="182" rx="14" ry="7" fill="#fff" opacity=".18"/></g>
  <text x="160" y="224" text-anchor="end" font-family="Inter,sans-serif" font-weight="800" font-size="9" fill="#fff" opacity=".85">${p.w[0]}</text>
</svg>`;
}


/* ---------- UPI APP LOGOS (simple drawn badges; swap in the official logo files before go-live) ---------- */
const UPI_APPS = [
 {n:'GPay', s:`<rect width="48" height="48" rx="12" fill="#fff" stroke="#e4e0d4"/><defs><linearGradient id="gpg" x1="0" y1="0" x2="1" y2="1"><stop offset=".3" stop-color="#ea4335"/><stop offset=".3" stop-color="#fbbc05"/><stop offset=".5" stop-color="#fbbc05"/><stop offset=".5" stop-color="#34a853"/><stop offset=".74" stop-color="#34a853"/><stop offset=".74" stop-color="#4285f4"/></linearGradient></defs><text x="5" y="32" font-family="Outfit,Inter,sans-serif" font-weight="800" font-size="26" fill="url(#gpg)">G</text><text x="22.5" y="31" font-family="Inter,sans-serif" font-weight="600" font-size="12.5" fill="#5f6368">Pay</text>`},
 {n:'PhonePe', s:`<rect width="48" height="48" rx="12" fill="#5f259f"/><circle cx="24" cy="21" r="11.5" fill="#fff"/><text x="24" y="26.5" text-anchor="middle" font-family="'Nirmala UI','Noto Sans Devanagari',Inter,sans-serif" font-weight="800" font-size="15" fill="#5f259f">पे</text><text x="24" y="42" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="7" fill="#fff">PhonePe</text>`},
 {n:'Paytm', s:`<rect width="48" height="48" rx="12" fill="#fff" stroke="#e4e0d4"/><text x="24" y="29" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="13.5" letter-spacing="-.3"><tspan fill="#002970">pay</tspan><tspan fill="#00b9f1">tm</tspan></text>`},
 {n:'BHIM', s:`<rect width="48" height="48" rx="12" fill="#fff" stroke="#e4e0d4"/><path d="M12 25 21 9l4 2.4-6.5 13.6z" fill="#f58220"/><path d="M22 25 31 9l4 2.4-6.5 13.6z" fill="#12a14b"/><text x="24" y="38" text-anchor="middle" font-family="Inter,sans-serif" font-style="italic" font-weight="800" font-size="11.5" fill="#3b3b3b">BHIM</text>`},
 {n:'Any bank UPI app', s:`<rect width="48" height="48" rx="12" fill="#3f4fae"/><path d="M24 5 11 11.5h26zM13.5 13.5h3.6V24h-3.6zM22.2 13.5h3.6V24h-3.6zM30.9 13.5h3.6V24h-3.6zM11 26h26v3H11z" fill="#fff"/><text text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="6.6" fill="#fff"><tspan x="24" y="38.5">Any Bank</tspan><tspan x="24" y="45">UPI App</tspan></text>`}
];
/* with a payment link (upi://pay?…) each logo opens its app on a phone; without one they are pictures */
const UPI_SCHEME = {GPay:'tez://upi/pay', PhonePe:'phonepe://pay', Paytm:'paytmmp://pay'};
const upiLogos = (size=40, link='') => `<div class="upis" aria-label="Pay with any UPI app">${UPI_APPS.map(a=>{
  const tag = link?'a':'span', go = link?` href="${UPI_SCHEME[a.n]||'upi://pay'}?${link.split('?')[1]}" aria-label="Pay with ${a.n}"`:'';
  return `<${tag} class="upi" title="${a.n}" style="--s:${size}px"${go}><svg viewBox="0 0 48 48" role="img" aria-label="${a.n}">${a.s}</svg></${tag}>`; }).join('')}</div>`;

/* ---------- CART / WISHLIST STATE ---------- */
const store = {
  get(k){ try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return {}} },
  set(k,v){ localStorage.setItem(k,JSON.stringify(v)); }
};
let cart = store.get('mg_cart'), wish = store.get('mg_wish');
const cartCount = () => Object.values(cart).reduce((a,b)=>a+b,0);
function syncCounts(bump){
  document.querySelectorAll('[data-cnt=cart]').forEach(e=>{e.textContent=cartCount(); if(bump){e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump');}});
  document.querySelectorAll('[data-cnt=wish]').forEach(e=>e.textContent=Object.keys(wish).length);
}
let tt;
function toast(msg){
  let t=document.querySelector('.toast'); if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t);}
  t.innerHTML=ic('check')+String(msg).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); t.classList.add('show');   /* plain text only: names typed by customers can appear here */ clearTimeout(tt); tt=setTimeout(()=>t.classList.remove('show'),2200);
}

const priceFor = (p,k) => ({pr: k?Math.round(p.price*2.1/5)*5:p.price, m: p.mrp?(k?Math.round(p.mrp*2.1/5)*5:p.mrp):0});
/* add n of size k; never more than the stock of that size. Returns how many were added. */
function addToCart(id,n,k=0){
  const p=PRODUCTS.find(x=>x.id===id), max=p.stock[k]||0, have=cart[id]||0;
  const add=Math.max(0,Math.min(n,max-have));
  if(add){ cart[id]=have+add; store.set('mg_cart',cart); }
  refreshBuy(id); syncCounts(!!add);
  return add;
}
function refreshBuy(id){
  const p=PRODUCTS.find(x=>x.id===id);
  document.querySelectorAll(`.pcard[data-id="${id}"]`).forEach(c=>c.querySelector('.buy').innerHTML=buyArea(p,+c.dataset.sz||0));
}
/* ---------- PRODUCT CARD ---------- */
const catOf = id => CATS.find(c=>c.id===id) || (id==='cosmetics' ? COSMETICS : undefined);
function buyArea(p,k=firstSize(p)){
  if(!inStock(p,k)) return `<button class="add sold" disabled>Sold Out</button>`;
  const q = cart[p.id]||0, full = q>=p.stock[k];
  return q ? `<div class="qty"><button data-dec="${p.id}" aria-label="Decrease">−</button><span>${q}</span><button data-inc="${p.id}" aria-label="Increase" ${full?'disabled':''}>+</button></div>`
           : `<button class="add" data-add="${p.id}">${ic('cart')}<span class="t">Cart</span></button>`;
}
/* eligible = marked by the client, or the pack price alone crosses the free-shipping limit. Others show nothing. */
const freeShipOn = (p,k) => p.freeShip || priceFor(p,k).pr >= FREE_SHIP;
const shipTag = (p,k) => freeShipOn(p,k) ? `<span class="fstag">${ic('truck')}Free Shipping</span>` : '';
const stockNote = (p,k) => !inStock(p,k) ? '<span class="stk out">Sold out</span>' : p.stock[k]<=5 ? `<span class="stk low">Only ${p.stock[k]} left</span>` : '';
function card(p){
  const k0 = firstSize(p), all = soldOut(p);
  const b = all?'<span class="badge sold">Sold Out</span>':p.badge==='best'?'<span class="badge best">Bestseller</span>':p.badge==='new'?'<span class="badge new">New</span>':p.off?`<span class="badge off">${p.off}% OFF</span>`:'';
  const {pr,m}=priceFor(p,k0);
  return `<article class="pcard ${all?'is-sold':''}" data-id="${p.id}" data-sz="${k0}">
    <a class="pimg" href="product.html?id=${p.id}" aria-label="${p.name}">${pack(p)}</a>${b}
    <button class="wish ${wish[p.id]?'on':''}" data-wish="${p.id}" aria-label="Add to wishlist">${ic('heart')}</button>
    <div class="pbody">
      <span class="pcat">${catOf(p.cat).name}</span>
      <a href="product.html?id=${p.id}" class="pname">${p.name}</a>
      <div class="pmeta"><span class="stars">${p.rating} <svg viewBox="0 0 24 24"><path d="m12 2 3 7 7 .6-5.3 4.7L18.3 22 12 18l-6.3 4 1.6-7.7L2 9.6 9 9z"/></svg></span>(${p.reviews})<span data-stk>${stockNote(p,k0)}</span></div>
      <div class="wts">${p.w.map((w,k)=>`<button class="${k===k0?'on':''} ${inStock(p,k)?'':'out'}" data-w="${k}" title="${inStock(p,k)?w:w+' – sold out'}">${w}</button>`).join('')}</div>
      <div class="pfoot"><div class="price" data-price>${rs(pr)}${m?`<s>${rs(m)}</s>`:''}</div><div class="pact"><span data-fs>${shipTag(p,k0)}</span><div class="buy">${buyArea(p,k0)}</div></div></div>
    </div></article>`;
}
document.addEventListener('click',e=>{
  const t = e.target.closest('[data-add],[data-inc],[data-dec],[data-wish],[data-w]'); if(!t) return;
  e.preventDefault();
  if(t.dataset.w!==undefined){
    const c=t.closest('.pcard'), p=PRODUCTS.find(x=>x.id===c.dataset.id), k=+t.dataset.w;
    c.dataset.sz=k;
    c.querySelectorAll('.wts button').forEach((b,i)=>b.classList.toggle('on',i===k));
    const {pr,m}=priceFor(p,k);
    c.querySelector('[data-price]').innerHTML=`${rs(pr)}${m?`<s>${rs(m)}</s>`:''}`;
    c.querySelector('[data-stk]').innerHTML=stockNote(p,k);
    c.querySelector('[data-fs]').innerHTML=shipTag(p,k);
    c.querySelector('.buy').innerHTML=buyArea(p,k); return;
  }
  if(t.dataset.wish){ const id=t.dataset.wish; if(wish[id]) delete wish[id]; else {wish[id]=1; toast('Saved to wishlist');} store.set('mg_wish',wish); document.querySelectorAll(`[data-wish="${id}"]`).forEach(b=>b.classList.toggle('on',!!wish[id])); syncCounts(); return; }
  const id = t.dataset.add||t.dataset.inc||t.dataset.dec, p=PRODUCTS.find(x=>x.id===id);
  const c = t.closest('.pcard'), k = c ? +c.dataset.sz||0 : firstSize(p);
  if(t.dataset.add||t.dataset.inc){
    if(addToCart(id,1,k)){ if(t.dataset.add) toast(`${p.name} added to cart`); }
    else toast(`Only ${p.stock[k]} in stock for ${p.w[k]}`);
    return;
  }
  cart[id]--; if(cart[id]<=0){ delete cart[id]; setCombo(getCombo().filter(x=>x!==id)); }
  store.set('mg_cart',cart); refreshBuy(id); syncCounts(true);
});

/* ---------- HEADER / FOOTER ---------- */
function header(active){
  const catLinks = CATS.map(c=>`<a href="category.html?c=${c.id}"><span class="dot" style="background:${c.soft}">${catIcon(c.id)}</span><span>${c.name}<small>${c.tag}</small></span></a>`).join('');
  return `
  <div class="topbar"><div class="wrap">
    <div class="offers"><span>${ic('tag')}Get 5% OFF on your first order</span><span>${ic('truck')}Free Shipping Above ₹800</span><span>${ic('leaf')}100% Natural</span><span>${ic('flask')}No Added Chemicals</span><span>${ic('pot')}Traditional Recipes</span></div>
    <div class="social">Follow us&nbsp; <a class="yt" href="#" aria-label="YouTube">${SOC.yt}</a><a class="fb" href="#" aria-label="Facebook">${SOC.fb}</a><a class="ig" href="#" aria-label="Instagram">${SOC.ig}</a></div>
  </div></div>
  <header class="header" id="hdrBar">
    <div class="wrap hrow">
      <a class="logo" href="home.html"><img src="logo.webp" alt="Magithi — Grow Naturally Everyday"></a>
      <form class="hsearch" role="search" onsubmit="event.preventDefault();location.href='category.html?q='+encodeURIComponent(this.q.value)"><input name="q" placeholder="Search for health mix, podi, millets…" aria-label="Search products"><button aria-label="Search">${ic('search')}</button></form>
      <div class="hright">
        <div class="help"><span class="ic">${ic('phone')}</span><span>For help call now<b>+91 99441 12252</b></span></div>
        <nav class="hicons"><button class="stoggle" type="button" aria-label="Search">${ic('search')}</button><a href="account.html" class="${active==='account'?'on':''}">${ic('user')}<span>Account</span></a><a href="wishlist.html" class="${active==='wish'?'on':''}">${ic('heart')}<span>Wishlist</span><i class="cnt" data-cnt="wish">0</i></a><a href="cart.html" class="${active==='cart'?'on':''}">${ic('cart')}<span>Cart</span><i class="cnt" data-cnt="cart">0</i></a>
        <button class="mtoggle" aria-label="Menu" onclick="document.querySelector('.nav').classList.toggle('open')">${ic('menu')}</button></nav>
      </div>
    </div>
    <div class="nav"><div class="wrap">
      <button class="navx" type="button" aria-label="Close menu">${ic('x')}</button>
      <div class="dd"><button class="catbtn">${ic('menu')} All Categories ${ic('chev')}</button><div class="menu">${catLinks}</div></div>
      <div class="navlinks">
        <a href="home.html" class="${active==='home'?'on':''}">Home</a>
        <a href="category.html" class="${active==='shop'?'on':''}">Shop</a>
        <a href="combo.html" class="${active==='combo'?'on':''}">Combo Offers</a>
        <a href="cosmetics.html" class="${active==='cosmetics'?'on':''}">Cosmetics</a>
        <a href="category.html?sort=new">New Arrivals</a>
        <a href="account.html#orders">Track Order</a><a href="contact.html" class="${active==='contact'?'on':''}">Contact</a>
      </div>
    </div></div>
  </header>`;
}
function footer(){
  return `<footer class="footer"><div class="wrap">
    <div class="fgrid">
      <div><a class="flogo" href="home.html"><img src="logo.webp" alt="Magithi"></a><p>Traditional South Indian foods, made the way our grandmothers made them. No added chemicals, no shortcuts.</p>
        <div class="fssai"><b>fssai</b> Lic. No. 1242XXXXXXXXXX</div></div>
      <div><h4>Shop</h4><ul>${CATS.map(c=>`<li><a href="category.html?c=${c.id}">${c.name}</a></li>`).join('')}</ul></div>
      <div><h4>Help</h4><ul class="fhelp"><li><a href="account.html">My Account</a></li><li><a href="account.html#orders">Track Order</a></li><li><a href="wishlist.html">Wishlist</a></li><li><a href="cart.html">Cart</a></li><li><a href="#">Shipping Policy</a></li><li><a href="#">Returns & Refunds</a></li><li><a href="faq.html">FAQs</a></li><li><a href="contact.html">Contact Us</a></li><li><a href="blog.html">Blogs</a></li></ul></div>
      <div><h4>Stay in touch</h4><p>Get 5% off your first order, plus recipes and new launches.</p>
        <form class="fsub" onsubmit="event.preventDefault();this.reset()"><input type="email" placeholder="Your email" aria-label="Email"><button class="btn btn-g" style="padding:9px 16px">Join</button></form>
        <p style="margin-top:10px">${ic('phone')} &nbsp;+91 99441 12252</p></div>
    </div>
    <div class="fbot"><span>© 2026 Magithi. All rights reserved.</span><span>Privacy · Terms · Secure payments</span></div>
  </div></footer>`;
}
/* bottom tab bar on phones (hidden on cart / checkout, which have their own buttons) */
const tabbar = active => {
  const T = [['home','home.html','home','Home'],['shop','category.html','grid','Shop'],['combo','combo.html','gift','Offers'],['cart','cart.html','cart','Cart'],['account','account.html','user','Account']];
  const on = ({cosmetics:'shop', wish:'account'})[active] || active;
  return `<nav class="btab" aria-label="Main">${T.map(([k,h,i,l])=>`<a href="${h}" class="${on===k?'on':''}">${ic(i)}<span>${l}</span>${k==='cart'?'<i class="cnt" data-cnt="cart">0</i>':''}</a>`).join('')}</nav>`;
};
function mount(active){
  const h=document.getElementById('hdr'), f=document.getElementById('ftr');
  if(h) h.outerHTML=header(active); if(f) f.outerHTML=footer();
  if(active!=='cart' && !document.body.hasAttribute('data-notab')) document.body.insertAdjacentHTML('beforeend', tabbar(active)); else document.body.classList.add('notab');
  const nav=document.querySelector('.nav'), phone=()=>matchMedia('(max-width:760px)').matches;
  document.querySelector('.stoggle')?.addEventListener('click',()=>{ const s=document.querySelector('.hsearch'); s.classList.toggle('open'); if(s.classList.contains('open')) s.q.focus(); });
  nav?.addEventListener('click',e=>{ if(e.target===nav || e.target.closest('.navx') || (phone() && e.target.closest('a'))) nav.classList.remove('open'); });
  syncCounts();
  const bar=document.getElementById('hdrBar');
  addEventListener('scroll',()=>bar&&bar.classList.toggle('sm',scrollY>40),{passive:true});
}
/* review panel helper (client review only) */
function reviewPanel(title, groups){
  if(!new URLSearchParams(location.search).has('review')) return;   /* "Layout options" hidden; add ?review=1 to the address to show it */
  const el=document.createElement('div'); el.className='review';
  el.innerHTML=`<span class="lbl">⚙ Layout options</span><button class="x" aria-label="Minimise">–</button><b>${title}</b>`+
    groups.map(g=>`<div style="margin-bottom:4px;font-weight:700">${g.label}</div><div class="seg">${g.opts.map((o,i)=>`<button data-g="${g.key}" data-v="${o.v}" class="${g.cur===o.v?'on':''}">${o.t}</button>`).join('')}</div>`).join('');
  el.addEventListener('click',e=>{
    if(e.target.closest('.x')){el.classList.add('min');e.stopPropagation();return;}
    if(el.classList.contains('min')){el.classList.remove('min');return;}
    const b=e.target.closest('[data-g]'); if(!b) return;
    el.querySelectorAll(`[data-g="${b.dataset.g}"]`).forEach(x=>x.classList.toggle('on',x===b));
    groups.find(g=>g.key===b.dataset.g).on(b.dataset.v);
  });
  if(matchMedia('(max-width:760px)').matches) el.classList.add('min');
  document.body.appendChild(el);
}

/* ---------- BLOG + FAQ (sample content; live site manages these in Admin) ---------- */
/* sample articles (replace with real content; live site manages these in Admin > Blog)
   body: paragraphs; a line starting with "## " is a sub-heading
   points: the "In short" summary; quote: pull quote */
const BLOGS = [
  {id:'millets-everyday', cat:'Millets', title:'5 Easy Ways to Add Millets to Your Everyday Meals', img:'img/1792130910504-900.webp', date:'2026-11-28', mins:5,
   short:'Swap rice for thinai or samai, start the day with ragi dosa and more simple ideas for busy kitchens.',
   quote:'You do not need a new menu to eat millets — just one small swap a day.',
   points:['Start with one millet meal a day instead of changing everything at once.','Soak millets for 30 minutes and use a little more water than for rice.','Flours like ragi and kambu blend easily into dosa, roti and porridge.'],
   body:['Millets were the everyday grain of Tamil homes for generations. Thinai, samai, varagu, kuthiraivali, ragi and kambu filled our grandparents\' plates long before polished rice became the norm. Bringing them back does not need a full menu change — small, regular swaps work best.',
         '## 1. Swap your lunch rice',
         'Cook thinai or samai rice in place of white rice once a day. It pairs with the same sambar, rasam and kootu you already make, so nobody at the table has to change their habits.',
         '## 2. Make breakfast with ragi',
         'Ragi dosa, ragi idiyappam and ragi kanji are quick to prepare. Mix ragi flour with a little rice flour the first few times if your family is new to the taste.',
         '## 3. Try a millet pongal or upma',
         'Varagu and kuthiraivali cook quickly and make a soft, comforting pongal. Temper with ghee, pepper, cumin and curry leaves as you normally would.',
         '## 4. Add millet flour to chapati dough',
         'Replace a quarter of your wheat flour with kambu or ragi flour. The rotis stay soft and pick up a lovely nutty flavour.',
         '## 5. Keep a health mix ready',
         'A jar of millet health mix makes it easy to have a warm drink in the evening — mix, boil for a few minutes and serve.',
         '## Cooking tips',
         'Rinse millets two or three times and soak for about 30 minutes before cooking. Use roughly 2.5 to 3 cups of water for every cup of millet, and let it rest for five minutes after cooking so the grains fluff up.']},
  {id:'moringa-powder-uses', cat:'Herbal', title:'Moringa Leaf Powder: 6 Simple Ways to Use It at Home', img:'img/1652757359639-700.webp', date:'2026-11-25', mins:4,
   short:'From buttermilk to chapati dough — easy, everyday ways to use murungai keerai powder in your kitchen.',
   quote:'Murungai keerai has always been part of Tamil cooking. The powder simply makes it easier to use every day.',
   points:['Start with half a teaspoon a day and adjust to taste.','Add it to buttermilk, soups, dosa batter or chapati dough.','Avoid cooking it on high heat for long; stir it in at the end.'],
   body:['Murungai keerai (moringa leaves) has been cooked in Tamil homes for generations — in poriyal, adai and soups. Shade-dried and finely powdered, the same leaves become easy to use in small amounts every day.',
         '## 1. In buttermilk',
         'Stir half a teaspoon into a glass of salted buttermilk with a pinch of roasted cumin powder. It is the simplest way to start.',
         '## 2. In dosa and adai batter',
         'Mix a teaspoon into the batter just before making dosas. The colour turns a pleasant green and the taste stays mild.',
         '## 3. In chapati dough',
         'Knead one to two teaspoons into the dough for every two cups of flour.',
         '## 4. In soups and rasam',
         'Stir it in at the very end, after switching off the flame, so the colour and flavour stay fresh.',
         '## 5. With podi rice',
         'Mix a little into paruppu podi or idly podi along with gingelly oil.',
         '## 6. In a morning drink',
         'Some families mix it with warm water and a little honey.',
         'Moringa powder is a food ingredient, not a medicine. If you are pregnant, on medication or have a health condition, please consult your doctor before adding new herbal products to your diet.']},
  {id:'sathu-maavu-guide', cat:'Health Mix', title:'Sathu Maavu: How to Prepare It for Kids and Adults', img:'img/cat-health-mix-700.webp', date:'2026-11-20', mins:4,
   short:'A simple step-by-step method for a smooth, lump-free health mix drink, with sweet and salt versions.',
   quote:'A good health mix drink is all about the mixing — cold water first, heat second.',
   points:['Always mix the powder in cold water first to avoid lumps.','Cook on a low flame for 3–4 minutes, stirring all the time.','Sweet with milk and palm jaggery, or savoury with buttermilk and salt.'],
   body:['Sathu maavu is a traditional blend of roasted millets, pulses and nuts. Prepared well, it becomes a smooth, filling drink that the whole family can enjoy.',
         '## What you need',
         '2 tablespoons Sathu Maavu, 1 cup water, ½ cup milk (or buttermilk for the savoury version), and palm jaggery or a pinch of salt to taste.',
         '## Step 1: Mix cold',
         'Add the powder to cold water and stir well until there are no lumps. Never add the powder directly to hot water.',
         '## Step 2: Cook slowly',
         'Place on a low flame and cook for 3–4 minutes, stirring continuously, until it thickens slightly and smells roasted.',
         '## Step 3: Finish your way',
         'For kids, add warm milk and grated palm jaggery. For a savoury version, let it cool and mix with buttermilk, salt and a little chopped shallot.',
         '## Storage',
         'Keep the pack sealed or transfer to an airtight jar. Always use a dry spoon.']},
  {id:'ragi-for-kids', cat:'Millets', title:'Ragi for the Whole Family: Easy Recipes from Kanji to Laddu', img:'img/1768729339998-700.webp', date:'2026-11-16', mins:5,
   short:'Ragi (kezhvaragu) is one of the easiest millets to cook. Here are four family-friendly recipes.',
   quote:'Ragi kali was once a farmer\'s everyday meal. Today it fits just as easily into a city breakfast.',
   points:['Ragi flour cooks quickly and suits both sweet and savoury dishes.','Sprouted ragi flour is smoother and is often used for children\'s porridge.','Store ragi flour in an airtight jar in a cool, dry place.'],
   body:['Ragi, or kezhvaragu, is a small reddish-brown millet that grows well in dry regions of Tamil Nadu and Karnataka. It has been a staple in villages for centuries.',
         '## Ragi kanji (porridge)',
         'Mix 2 tablespoons of ragi flour in a cup of water, cook on a low flame for 5 minutes and add milk and palm jaggery. For a savoury version, add buttermilk and salt.',
         '## Ragi dosa',
         'Mix 1 cup ragi flour, ¼ cup rice flour, chopped onion, green chilli, curry leaves and salt with water to a thin batter. Pour on a hot tawa like rava dosa.',
         '## Ragi roti',
         'Knead ragi flour with warm water, grated carrot and coriander. Pat into thin rotis and cook on a tawa with a little oil.',
         '## Ragi laddu',
         'Roast ragi flour in ghee until fragrant, mix with powdered palm jaggery and roasted groundnuts, and shape into small laddus while warm.']},
  {id:'cold-pressed-oils', cat:'Cooking', title:'Why Cold-Pressed Oils Belong in a Traditional Kitchen', img:'img/1474979266404-1000.webp', date:'2026-11-12', mins:5,
   short:'What "cold-pressed" means, how it differs from refined oil, and how to store it well.',
   quote:'Marachekku oil is pressed slowly, so the seed\'s natural aroma stays in the bottle.',
   points:['Cold-pressed oil is extracted slowly, without high heat or chemical solvents.','Each oil has its own role: gingelly, groundnut and coconut.','Store in a cool, dark place and close the bottle tightly.'],
   body:['Cold-pressed (marachekku) oil is extracted by slowly pressing seeds in a wooden or stone press. The seeds are not heated to high temperatures and no chemical solvents are used.',
         '## How it differs from refined oil',
         'Refined oils go through high heat, bleaching and deodorising, which removes the natural colour and smell. Cold-pressed oil keeps the aroma and taste of the seed it came from.',
         '## Which oil for what',
         'Gingelly (nallennai) oil for podi, kuzhambu and tempering. Groundnut oil for everyday cooking and frying. Coconut oil for avial, poriyal and Kerala-style dishes.',
         '## How to store it',
         'Keep the bottle away from sunlight and the stove. Close the cap tightly after every use, and do not mix old and new oil in the same bottle.',
         '## A note on sediment',
         'A little natural sediment at the bottom of the bottle is normal for unrefined oil.']},
  {id:'homemade-sambar-powder', cat:'Recipes', title:'Homemade-Style Sambar Powder: The Secret Is in the Roasting', img:'img/1781773338964-700.webp', date:'2026-11-09', mins:4,
   short:'Why every family\'s sambar tastes different, and how to get that deep roasted aroma every time.',
   quote:'Two families can use the same recipe and still make different sambar — the roasting makes the difference.',
   points:['Roast each spice separately on a low flame.','Let the spices cool fully before grinding.','A good sambar powder needs only a little — add it in stages.'],
   body:['Sambar powder is the heart of a South Indian kitchen. Every family has its own proportions, but the method that brings out the aroma is the same.',
         '## The usual ingredients',
         'Coriander seeds, dry red chillies, toor dal, chana dal, cumin, pepper, fenugreek, curry leaves and turmeric.',
         '## Roast separately, roast slowly',
         'Each spice roasts at a different speed. Roasting them one at a time on a low flame keeps anything from burning while the rest are still raw.',
         '## Cool before grinding',
         'Grinding warm spices makes the powder clump and lose aroma. Spread them on a plate and let them cool completely.',
         '## Using it well',
         'Add sambar powder once the dal and vegetables are boiling, then simmer for at least five minutes so the raw smell goes away.']},
  {id:'podi-pairings', cat:'Recipes', title:'Podi Pairings: Which Podi Goes With What', img:'img/1543376798-62-900.webp', date:'2026-11-05', mins:3,
   short:'Idly podi, paruppu podi, karuveppilai podi — a quick guide to the best pairings.',
   quote:'A spoon of podi and a little oil can turn plain rice into a full meal.',
   points:['Idly podi with gingelly oil is the classic pairing for idly and dosa.','Paruppu podi with hot rice and ghee makes a quick meal.','Karuveppilai podi goes well with curd rice and upma.'],
   body:['Podi is the South Indian kitchen\'s quick fix — a dry, roasted powder that adds flavour to almost anything.',
         '## Idly podi',
         'Mix with gingelly oil and serve with soft idly, crisp dosa or even uthappam.',
         '## Paruppu podi',
         'Mix into hot rice with a spoon of ghee. Add a side of appalam for a complete meal.',
         '## Karuveppilai (curry leaf) podi',
         'Works well with curd rice, sprinkled over upma, or mixed into plain rice with gingelly oil.',
         '## Ellu (sesame) podi',
         'Try it with rice and gingelly oil, or sprinkled on vegetable poriyal.']},
  {id:'palm-jaggery-guide', cat:'Cooking', title:'Palm Jaggery (Karupatti): A Traditional Sweetener Guide', img:'img/1587049352851-700.webp', date:'2026-11-02', mins:4,
   short:'How karupatti is made, how it tastes, and how to use it in coffee, payasam and sweets.',
   quote:'Karupatti brings a deep, caramel-like sweetness that white sugar simply does not have.',
   points:['Karupatti is made by boiling down the sap of the palmyra palm.','It has a deep, caramel-like taste and dissolves well in hot drinks.','Store it in an airtight jar to keep out moisture.'],
   body:['Karupatti, or palm jaggery, has been made in the southern districts of Tamil Nadu for generations. The sap of the palmyra palm is collected, boiled down slowly and set into blocks.',
         '## How it tastes',
         'It has a deep, smoky, caramel-like sweetness — richer than cane jaggery and very different from white sugar.',
         '## How to use it',
         'In filter coffee and tea, in health mix drinks, in payasam and kesari, and in traditional sweets like ellu urundai and kadalai mittai.',
         '## Tips',
         'Grate or powder the block before use. When adding to milk, add it after switching off the flame to avoid curdling.',
         '## Storage',
         'Palm jaggery absorbs moisture easily. Keep it in an airtight jar and always use a dry spoon.']},
  {id:'herbal-powders-daily', cat:'Herbal', title:'Herbal Powders: Simple Daily Habits', img:'img/cat-herbal-700.webp', date:'2026-10-29', mins:4,
   short:'How families have used moringa, amla and other herbal powders as part of daily routines.',
   quote:'Herbal powders were never a special treatment at home — just a small, regular habit.',
   points:['Herbal powders have long been part of traditional Tamil home routines.','A common way to use them is half a teaspoon in warm water, buttermilk or honey.','They are food ingredients, not a replacement for medical advice.'],
   body:['Herbal powders have long been part of traditional Tamil home routines — a spoon of something green or golden, mixed into a drink and taken without much fuss.',
         '## Common herbal powders',
         'Moringa (murungai keerai), amla (nellikai), turmeric (manjal), curry leaf (karuveppilai), aavaram poo and vallarai are some of the most familiar.',
         '## How families use them',
         'A common way is half a teaspoon mixed in warm water, buttermilk or honey. Some add them to rasam, dosa batter or chapati dough instead.',
         '## Buying good herbal powder',
         'Look for powders that are shade-dried (to keep the natural colour), finely ground and packed in sealed pouches.',
         'Herbal powders are not a replacement for medical advice — please consult your doctor if you have a health condition.']},
  {id:'meet-our-farmers', cat:'Our Story', title:'From Field to Pack: Meet the Farmers Behind Our Millets', img:'img/1707721690626-900.webp', date:'2026-10-24', mins:5,
   short:'A look at how our grains and greens are grown, harvested, cleaned and packed.',
   quote:'Good food starts long before the kitchen — it starts in the field.',
   points:['We work with small farms in Tamil Nadu for millets, pulses and greens.','Grains are cleaned and sorted by hand before processing.','Every batch is packed fresh in small quantities.'],
   body:['Every Magithi pack starts in a field. We buy millets, pulses and greens from small farms, many of them run by families who have grown the same crops for generations.',
         '## Harvest and drying',
         'After harvest, grains are sun-dried in the open, the way it has always been done in our villages.',
         '## Cleaning and sorting',
         'Stones, husk and broken grains are removed by hand on bamboo trays — slow work, but it makes a real difference to the final product.',
         '## Small batches',
         'We grind, roast and pack in small batches so that what reaches your kitchen is fresh.',
         '## Why it matters',
         'Buying directly from small farms helps them earn fairly and helps us know exactly where your food comes from.']},
  {id:'kambu-laddu-recipe', cat:'Recipes', title:'Kambu Laddu: A No-Sugar Festival Sweet', img:'img/1788238025855-700.webp', date:'2026-10-20', mins:4,
   short:'A simple pearl millet laddu sweetened with palm jaggery — ready in 30 minutes.',
   quote:'Festival sweets do not have to be complicated. Kambu, karupatti and ghee are all you need.',
   points:['Roast kambu flour slowly in ghee until it smells nutty.','Sweeten with powdered palm jaggery instead of sugar.','Shape the laddus while the mixture is still warm.'],
   body:['Kambu (pearl millet) laddu is a simple, wholesome sweet that is easy to make for festivals or as an after-school snack.',
         '## Ingredients',
         '1 cup kambu flour, ¾ cup powdered palm jaggery, ¼ cup ghee, 2 tablespoons roasted groundnuts (crushed), a pinch of cardamom powder.',
         '## Method',
         'Heat a heavy pan and roast the kambu flour on a low flame for 8–10 minutes until it smells nutty. Add the groundnuts and cardamom.',
         'Switch off the flame, add the palm jaggery and mix well. Pour in warm ghee little by little and shape into laddus while the mixture is warm.',
         '## Storage',
         'Store in an airtight container. They are best eaten within a week.']},
  {id:'millets-and-climate', cat:'Millets', title:'Why Millets Are the Grain of the Future', img:'img/1789865504636-700.webp', date:'2026-10-14', mins:4,
   short:'Millets need little water and grow in dry land. Here is why farmers and cooks are returning to them.',
   quote:'The grain our grandparents grew may also be the grain our grandchildren depend on.',
   points:['Millets grow well in dry regions with little rainfall.','They are hardy crops that suit small farms.','Eating millets supports farmers who grow them.'],
   body:['For centuries, millets were the main grains of dry-land Tamil Nadu. They grow in poor soil, need far less water than paddy and are hardy against heat.',
         '## A crop that suits dry land',
         'Many millets can grow with rain alone, which makes them a good fit for regions where irrigation is limited.',
         '## A comeback in the kitchen',
         'As more families look for traditional foods, millets are returning to city kitchens as rice, flour, noodles and health mixes.',
         '## What you can do',
         'Choosing millets even a few times a week creates steady demand that helps the farmers who grow them.']},
  {id:'festival-snacks', cat:'Recipes', title:'Festival Snacks Made the Old Way', img:'img/cat-snacks-700.webp', date:'2026-10-08', mins:3,
   short:'Murukku, thattai and athirasam — the stories behind our small-batch festival snacks.',
   quote:'The best festival snacks are the ones that taste like someone\'s home.',
   points:['Our snacks are made in small batches with cold-pressed oil.','Fresh flour and simple spices — no artificial colour.','Store in an airtight container so they stay crisp.'],
   body:['Every festival in a Tamil home comes with its own snacks — murukku for Deepavali, athirasam for weddings, seedai for Krishna Jayanthi.',
         '## Made in small batches',
         'Our snacks are made in small batches with cold-pressed groundnut oil and freshly ground flour.',
         '## No shortcuts',
         'No palm oil and no artificial colour — just rice flour, urad dal, sesame, butter and spices.',
         '## Keeping them fresh',
         'Store in an airtight container after opening so they stay crisp. Keep away from moisture.']}
];
BLOGS.sort((a,b)=>b.date.localeCompare(a.date));
const FAQ_CATS = ['Orders','Payments','Shipping','Products','Returns'];
const FAQS = [
  {c:'Orders', q:'How do I place an order?', a:'Add products to your cart, go to Cart and click Checkout. Enter your delivery address, then pay by scanning our UPI QR code and enter the 12-digit UPI reference number. We confirm your order by email after checking the payment.', home:1},
  {c:'Orders', q:'How can I track my order?', a:'Log in and open My Account → Orders. The status of each order (Placed, Packed, Shipped, Delivered) is shown there.', home:1},
  {c:'Orders', q:'Can I cancel my order?', a:'You can request a cancellation before the order is shipped. Please contact us with your order number.'},
  {c:'Payments', q:'Which payment methods do you accept?', a:'We accept UPI only. At checkout, scan our QR code with GPay, PhonePe, Paytm, BHIM or any bank UPI app, pay the amount shown, and enter the 12-digit UPI reference number. Cards and net banking are not available yet.', home:1},
  {c:'Payments', q:'When is my order confirmed?', a:'After you send the UPI reference number, we check the payment with our bank and email you the confirmation, usually within a few working hours. Your items are kept for you meanwhile.'},
  {c:'Payments', q:'Where do I find the 12-digit UPI reference number?', a:'Open the payment in your UPI app. Google Pay calls it UPI transaction ID, PhonePe calls it UTR, and Paytm calls it UPI Ref No. Your bank SMS also shows it as UPI Ref or RRN.'},
  {c:'Payments', q:'Do you offer Cash on Delivery?', a:'No. To keep prices low and orders secure, we accept UPI payments only.', home:1},
  {c:'Payments', q:'I paid but forgot to enter the reference, or the time ran out. What should I do?', a:'Do not pay again. Open your order from the email link or from My orders and enter the 12-digit UPI reference within 48 hours. If the items are no longer in stock, we send your money back to the same UPI account.'},
  {c:'Shipping', q:'Is shipping free?', a:'Shipping is free for orders above ₹800. A small shipping fee applies to smaller orders and is shown at checkout.', home:1},
  {c:'Shipping', q:'Where do you deliver?', a:'We deliver across India. Delivery time depends on your location and will be shown when you place the order.'},
  {c:'Products', q:'Do your products contain preservatives?', a:'No. Our products are made in small batches without preservatives, artificial colour or flavour.'},
  {c:'Products', q:'How should I store the products?', a:'Keep them in an airtight container in a cool, dry place. Storage and shelf life details are on each product page and pack.'},
  {c:'Products', q:'What does "Sold Out" mean?', a:'The selected pack size is out of stock. Other sizes may still be available, or you can add the product to your wishlist and check back.'},
  {c:'Returns', q:'Can I return a product?', a:'Food products cannot be returned once opened. If you receive a damaged or wrong item, contact us within 48 hours of delivery with photos.'},
  {c:'Returns', q:'How will I get my refund?', a:'Approved refunds are sent back by UPI to the same account you paid from, and we email you the refund reference.'}
];
const fmtDate = d => new Date(d+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const blogCard = b => `<article class="bcard"><a class="bimg" href="blog-post.html?id=${b.id}"><img src="${b.img}" alt="" loading="lazy"><span class="bcat">${b.cat}</span></a>
  <div class="bbody"><small>${fmtDate(b.date)} · ${b.mins} min read</small><h3><a href="blog-post.html?id=${b.id}">${b.title}</a></h3><p>${b.short}</p>
  <a class="link" href="blog-post.html?id=${b.id}">Read More ${ic('arrow')}</a></div></article>`;
const faqItem = f => `<details class="faq"><summary>${f.q}${ic('chev')}</summary><p>${f.a}</p></details>`;

/* cart / wishlist access for cart, wishlist and account pages */
function setQty(id,n){ if(n>0) cart[id]=n; else { delete cart[id]; setCombo(getCombo().filter(x=>x!==id)); } store.set('mg_cart',cart); syncCounts(true); }
function setWish(id,on){ if(on) wish[id]=1; else delete wish[id]; store.set('mg_wish',wish); syncCounts(); }
function reload(){ cart=store.get('mg_cart'); wish=store.get('mg_wish'); syncCounts(); }

/* ---------- OFFERS: one discount per order (the biggest), free shipping checked after it ---------- */
const FREE_SHIP = 800, SHIP_FEE = 50;
/* combo tiers and cart reward are set in Admin > Combo offers (prototype: saved in this browser) */
const OFFERS = Object.assign({tiers:[[3,100],[4,150],[5,200]], rewardMin:500, rewardOff:25, rewardMore:[[1500,100],[2500,200]]}, _local('mg_offers')||{});
const REWARD = {min:OFFERS.rewardMin, off:OFFERS.rewardOff,
  get levels(){ return [[OFFERS.rewardMin,OFFERS.rewardOff]].concat(OFFERS.rewardMore||[]).filter(l=>l[1]>0).sort((a,b)=>a[0]-b[0]); }};
const TIERS = OFFERS.tiers;                       /* combo: [items, rupees off] */
const COUPONS = {FIRST5:{pct:5,label:'5% off your first order'}, MAGITHI10:{pct:10,label:'10% off, orders above ₹1,500',min:1500}};
const comboOff = n => TIERS.reduce((a,[k,v])=>n>=k?v:a,0);
function getCombo(){ try{ const x=JSON.parse(localStorage.getItem('mg_combo')); return Array.isArray(x)?x.filter(byIdFn):[]; }catch(e){ return []; } }
const byIdFn = id => PRODUCTS.find(x=>x.id===id);
const setCombo = ids => localStorage.setItem('mg_combo', JSON.stringify(ids));
function totals(){
  let sub=0, mrp=0, n=0, free=false;
  Object.entries(cart).forEach(([id,q])=>{ const p=byIdFn(id); if(!p) return; sub+=p.price*q; mrp+=(p.mrp||p.price)*q; n+=q; if(p.freeShip) free=true; });
  const code = localStorage.getItem('mg_coupon')||'', cp = COUPONS[code], valid = !!cp && (!cp.min || sub>=cp.min);
  const comboIds = getCombo().filter(id=>cart[id]);
  const rw = REWARD.levels.filter(l=>sub>=l[0]).pop();
  const offers = [
    {k:'combo', amt:comboOff(comboIds.length), label:`Combo offer (${comboIds.length} items)`},
    {k:'reward', amt:rw?rw[1]:0, label:rw?`Cart reward above ₹${rw[0]}`:''},
    {k:'coupon', amt:valid?Math.round(sub*cp.pct/100):0, label:`Coupon ${code}`}
  ];
  const best = offers.reduce((a,b)=>b.amt>a.amt?b:a, {k:'',amt:0,label:''});
  const disc = best.amt, after = sub-disc;
  const ship = !n || free || after>=FREE_SHIP ? 0 : SHIP_FEE;
  return {sub, mrp, n, disc, kind:best.k, label:best.label, code, valid, comboIds, comboApplied:best.k==='combo', ship, shipSaved:n&&!ship?SHIP_FEE:0, after, total:after+ship, mrpSave:mrp-sub};
}

/* ---------- EXIT FEEDBACK (cart / address step): asked once per visit ---------- */
function exitFeedback(){
  const REASONS = ['Found a better deal elsewhere','I need to add or modify items in my cart','I changed my mind','Technical issues with the website','Others'];
  let open = null;
  function show(next){
    if(open) return;
    sessionStorage.setItem('mg_fb','1');
    const el = open = document.createElement('div'); el.className='exitfb'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); el.setAttribute('aria-label','Feedback');
    el.innerHTML = `<div class="fbox"><button class="fclose" aria-label="Close">${ic('x')}</button><h3>Sorry to see you go…</h3>
      <p class="fnote">Products in high demand might run out of stock</p>
      <form><p><b>What stopped you from completing your purchase?</b></p>${REASONS.map(r=>`<label><input type="checkbox" name="r" value="${r}"> ${r}</label>`).join('')}
      <textarea rows="3" maxlength="500" placeholder="Others (please specify)" aria-label="Other reason"></textarea><button class="btn btn-g">Skip and exit</button></form></div>`;
    document.body.appendChild(el);
    const close = go => { el.remove(); open=null; if(go && next) location.href=next; };
    const form = el.querySelector('form'), btn = form.querySelector('button');
    form.addEventListener('input',()=>{ btn.textContent = (form.querySelector(':checked')||form.querySelector('textarea').value.trim()) ? 'Submit and exit' : 'Skip and exit'; });
    form.addEventListener('submit',e=>{ e.preventDefault();
      const reasons=[...form.querySelectorAll(':checked')].map(x=>x.value), note=form.querySelector('textarea').value.trim();
      if(reasons.length||note){ let all=[]; try{all=JSON.parse(localStorage.getItem('mg_feedback'))||[]}catch(x){} all.push({reasons,note,at:Date.now()}); localStorage.setItem('mg_feedback',JSON.stringify(all)); }   /* live site: saved on the server, listed in Admin */
      close(true); });
    el.addEventListener('click',e=>{ if(e.target===el||e.target.closest('.fclose')) close(false); });
    el.addEventListener('keydown',e=>{ if(e.key==='Escape') close(false); });
    el.querySelector('.fclose').focus();
  }
  const due = () => cartCount()>0 && !sessionStorage.getItem('mg_fb');
  document.documentElement.addEventListener('mouseleave',e=>{ if(e.clientY<=0 && due()) show(); });
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]'); if(!a || e.defaultPrevented || !due()) return;
    const h=a.getAttribute('href');
    /* shopping more or paying is not leaving */
    if(/^(#|upi:|tel:|mailto:|cart\.html|checkout\.html|product\.html|category\.html|combo\.html|cosmetics\.html)/.test(h)) return;
    e.preventDefault(); show(h);
  });
  return {preview:()=>show()};
}

window.MG = {totals, COUPONS, OFFERS, TIERS, REWARD, comboOff, getCombo, setCombo, freeShipOn, shipTag, exitFeedback,CATS, PRODUCTS, ic, pack, card, mount, catOf, reviewPanel, toast, catIcon, rs, priceFor, addToCart, isWish:id=>!!wish[id],
  getCart:()=>cart, getWish:()=>wish, setQty, setWish, reload, store, byId:id=>PRODUCTS.find(x=>x.id===id),
  inStock, firstSize, soldOut, BLOGS, FAQS, FAQ_CATS, blogCard, faqItem, fmtDate,
  FREE_SHIP, SHIP_FEE, COSMETICS, upiLogos};
})();
