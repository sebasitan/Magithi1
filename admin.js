/* Magithi Admin — clickable prototype.
   Sample data only. Nothing is saved to a server; changes are kept in memory until the page is reloaded.
   Items marked "Phase 2" are the client's new requests (Dec 2026) that are scheduled for Phase 2. */
(function(){
const MG = window.MG;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rs = n => '₹' + Number(n).toLocaleString('en-IN', {maximumFractionDigits:0});
const rs2_ = n => rs2(n);
const rs2 = n => '₹' + Number(n).toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2});

/* ---------- icons ---------- */
const I = {
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  dash:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  grid:'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  cart:'<path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="20.5" r="1.3"/><circle cx="17.5" cy="20.5" r="1.3"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5.5 6.5-5.5s5.5 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.8c1.5.8 2.5 2.6 3 5.2"/>',
  card:'<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/>',
  file:'<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
  star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 0 1 5 1c0 1.8-2.5 2.2-2.5 3.8M12 17.5h.01"/>',
  doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7M9 7h3"/>',
  layout:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 8h18M3 16h18"/>',
  truck:'<path d="M2 6h12v10H2zM14 9h4l3 3.5V16h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  percent:'<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  wallet:'<path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 7l12-4v4M17 13.5h.01"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z"/>',
  store:'<path d="M4 9 5.5 4h13L20 9M4 9h16v2a3 3 0 0 1-5.3 2 3 3 0 0 1-5.4 0A3 3 0 0 1 4 11z"/><path d="M5 13v7h14v-7M10 20v-4h4v4"/>',
  lock:'<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  chart:'<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  upload:'<path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/>',
  download:'<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
  check:'<path d="m5 12 5 5 9-10"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  left:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  grip:'<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
  up:'<path d="m6 15 6-6 6 6"/>', down:'<path d="m6 9 6 6 6-6"/>',
  play:'<path d="M8 5v14l11-7z" fill="currentColor"/>',
  logout:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
  printer:'<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  refresh:'<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/>'
};
const ic = (n, cls='i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[n]||''}</svg>`;
const P2 = '<span class="p2" title="Client request, scheduled for Phase 2">Phase 2</span>';
const pill = (t, c) => `<span class="pill s-${c}">${esc(t)}</span>`;
const tg = (on, attrs='') => `<label class="tg"><input type="checkbox" ${on?'checked':''} ${attrs}><i></i></label>`;

/* ---------- sample data ---------- */
const catImg = c => ({'healthy-foods':'img/cat-healthy-foods-700.webp','health-mix':'img/cat-health-mix-700.webp','herbal':'img/cat-herbal-700.webp',
  'snacks':'img/cat-snacks-700.webp','breakfast':'img/1543376798-62-900.webp','cooking':'img/1771541897176-1800.webp'})[c] || 'img/cat-herbal-700.webp';
const gramsOf = w => { const m = /^([\d.]+)\s*(kg|g|ml|l)$/i.exec(w); if(!m) return 0; const n=+m[1], u=m[2].toLowerCase(); return u==='kg'||u==='l' ? n*1000 : n; };

const S = {};
S.cats = MG.CATS.map((c,i) => ({id:c.id, name:c.name, tag:c.tag, img:catImg(c.id), show:true, order:i+1,
  desc:`${c.name} from Magithi, made in small batches with no added chemicals.`}));
S.products = MG.PRODUCTS.map((p,i) => ({
  id:p.id, freeShip:!!p.freeShip, name:p.name, cat:p.cat, status: i%17===5 ? 'Draft' : 'Published', badge:p.badge, featured: i%9===0,
  short:`Traditional ${p.name.toLowerCase()} made in small batches, with no added colour or preservatives.`,
  desc:`${p.name} from Magithi is prepared the traditional way from carefully selected ingredients. Sun-dried, cleaned by hand and packed fresh.`,
  ingredients: p.name, images:[catImg(p.cat)],
  sizes: p.w.map((w,k) => { const pr = MG.priceFor(p,k); return {w, g:gramsOf(w), price:pr.pr, mrp:pr.m || pr.pr, sku:`MG-${p.cat.slice(0,3).toUpperCase()}-${String(i+1).padStart(3,'0')}-${w.toUpperCase()}`, stock:p.stock[k]||0}; }),
  howto: p.cat==='health-mix' ? 'Mix 2 tablespoons in 200 ml water, boil for 5 minutes while stirring, add milk and jaggery to taste.' : '',
  storage:'Store in a cool, dry place. Keep in an airtight container after opening.', life:'6 months', nutrition:'', fssai:'',
  video: p.id==='health-mix-0' ? 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' : '',
  seoTitle:'', seoDesc:''
}));
const prod = id => S.products.find(p => p.id===id);
const pv = id => prod(id) || {id, name:'(deleted product)', cat:'', images:['img/cat-herbal-700.webp'], sizes:[]};
const catShown = id => (S.cats.find(c => c.id===id)||{}).show !== false;
const pimg = p => p.images[0] || 'img/cat-herbal-700.webp';   /* never a broken image in lists */
const catName = id => (S.cats.find(c => c.id===id)||{}).name || id;
const totalStock = p => p.sizes.reduce((a,s) => a + (+s.stock||0), 0);
S.lowAt = 5;
/* stock changes made by hand, with the reason (orders change stock automatically and are logged too) */
const REASONS = ['New stock received','Damaged or expired','Returned by customer','Count correction'];
S.stockLog = [{d:new Date(2026,11,6,10,5), pid:S.products[0].id, w:S.products[0].sizes[0].w, from:4, to:24, reason:'New stock received'},
  {d:new Date(2026,11,4,17,40), pid:S.products[3].id, w:S.products[3].sizes[0].w, from:9, to:7, reason:'Damaged or expired'}];

const NAMES = [['Priya Ramesh','Chennai','600040'],['Karthik Sundaram','Coimbatore','641004'],['Meena Lakshmi','Madurai','625001'],['Arun Kumar','Trichy','620017'],
  ['Divya Natarajan','Bengaluru','560034'],['Suresh Babu','Salem','636007'],['Lakshmi Narayanan','Chennai','600017'],['Anitha Raj','Tirunelveli','627002'],
  ['Vignesh Murugan','Erode','638001'],['Kavitha Selvam','Hyderabad','500032'],['Rajesh Pillai','Pune','411014'],['Sangeetha Mani','Vellore','632004']];
S.customers = NAMES.map(([n,city,pin],i) => ({id:'C'+(1001+i), name:n, email:n.toLowerCase().replace(/\s+/g,'.')+'@example.com', phone:'98'+String(40123456+i*104729).slice(0,8),
  city, pin, joined:`2026-${i>7?'11':'10'}-${String(2+(i*3)%18).padStart(2,'0')}`, blocked:false,
  addr:`${12+i}, ${['Gandhi Street','Anna Nagar 2nd Main Road','Bharathi Road','Kamarajar Salai'][i%4]}, ${city} - ${pin}`}));
const STATUSES = ['To verify','Pending','Packed','Shipped','Delivered','Cancelled','Refunded'];
const COURIERS = ['DTDC','Professional Couriers','ST Courier','India Post','Delhivery','Xpressbees','Ekart'];
/* every payment is a UPI QR payment to the shop's own UPI ID; txn = the 12-digit UPI reference (UTR) */
const uref = n => String(400000000000 + (n*7919113*13)%99999999999);
/* FIRST5 is used only on a customer's first (oldest) order, and not by everyone */
const oldestOf = {}; for(let i=0;i<26;i++) oldestOf[S.customers[(i*5)%S.customers.length].id] = i;
S.orders = Array.from({length:26}, (_,i) => {
  const c = S.customers[(i*5)%S.customers.length];
  const st = i<2 ? 'To verify' : ['Pending','Pending','Packed','Shipped','Delivered','Delivered','Shipped','Delivered','Packed','Cancelled','Delivered','Refunded','Delivered'][i%13];
  const items = [0,1,2].slice(0, 1+(i%3)).map(k => { const p = S.products[(i*7+k*11)%S.products.length]; const s = (i+k)%p.sizes.length; return {pid:p.id, sku:p.sizes[s].sku, w:p.sizes[s].w, price:p.sizes[s].price, qty:1+((i+k)%2)}; });
  const sub = items.reduce((a,x) => a + x.price*x.qty, 0);
  const ship = 0;   /* worked out from the weight slabs once S.ship exists (below) */
  const day = 7 - Math.floor(i/1.9);   /* spread over the last 14 days (Nov 24 – Dec 7) */
  const date = new Date(2026, 11, day, 9 + (i*5)%11, (i*17)%60);
  const disc = oldestOf[c.id]===i && i%3!==1 ? Math.round(sub*0.05) : 0;
  return {id:'MG' + (10248 - i), cust:c.id, items, sub, ship, disc, coupon: disc ? 'FIRST5' : '', addr:c.addr, date, status:st,
    /* 'To verify' = the customer sent a UPI reference, you have not checked it yet; a cancelled order is refunded in full */
    pay: st==='To verify' ? 'To verify' : ['Cancelled','Refunded'].includes(st) ? 'Refunded' : 'Paid', method:'UPI QR', txn:uref(i+1),
    courier: ['Shipped','Delivered'].includes(st) ? COURIERS[i%5] : '', tracking: ['Shipped','Delivered'].includes(st) ? String(7012345600 + i*977) : '',
    /* note the customer typed at checkout, and the shop's own internal notes */
    cnote: i%5===1 ? ['Please deliver after 5 PM.','This is a gift, please do not put the price slip inside.','Call me before delivery, the gate is locked.'][i%3] : '',
    notes: i===3 ? [{t:'Customer asked on WhatsApp to add one more Ragi Flour; told them to place a new order.', d:new Date(2026,11,6,11,20)}] : []};
});
/* UPI references you rejected (no such credit in the bank app). Those orders wait for the customer to send the right one. */
S.rejected = [{txn:'402398817265', ord:'MG10250', cust:'C1004', amount:415, date:new Date(2026,11,7,10,12), note:'No payment with this reference in the bank app'},
              {txn:'402377150923', ord:'MG10251', cust:'C1009', amount:930, date:new Date(2026,11,6,19,40), note:'Amount received was different (₹390); ₹390 sent back by UPI'}];
const cust = id => S.customers.find(c => c.id===id) || {};
const TODAY = new Date(2026, 11, 7);
const sameDay = (a,b) => a.toDateString()===b.toDateString();
const inMonth = d => d.getFullYear()===TODAY.getFullYear() && d.getMonth()===TODAY.getMonth();
const live = o => !o.repl && !['Cancelled','Refunded','To verify'].includes(o.status);   /* counts as a sale (a free replacement is not a sale) */
const FLOW = ['Pending','Packed','Shipped','Delivered'];
/* "now" inside the prototype: today's date with the real clock time */
const CLOCK0 = new Date(2026, 11, 7, 20, 0), LOADED = Date.now();
const now = () => new Date(+CLOCK0 + (Date.now() - LOADED));   /* prototype clock: 7 Dec, 8 PM when the page opens, then ticks normally */
/* an order line points at its pack size by SKU, so renaming a pack size does not break old orders */
const sizeOf = x => { const p = prod(x.pid); return p ? (p.sizes.find(s => s.sku===x.sku) || null) : null; };
/* sample history: when each step happened, and the refund record for cancelled / refunded orders */
const later = (d, days, h) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()+days, h, 15); const y = x > CLOCK0 ? new Date(+CLOCK0 - 60e3) : x; return y < d ? new Date(+d + 20*60e3) : y; };
S.orders.forEach((o,i) => {
  if(o.status==='To verify'){ o.hist = {}; o.sent = new Date(+o.date + 4*60e3); return; }   /* not placed yet: the payment is being checked */
  const steps = o.status==='Refunded' ? 3 : o.status==='Cancelled' ? 1 : FLOW.indexOf(o.status)+1;
  o.hist = {Pending:o.date}; const at = [null, later(o.date,0,16), later(o.date,1,11), later(o.date,3,15)];
  FLOW.slice(1, steps).forEach((st,k) => o.hist[st] = at[k+1]);
  if(o.status==='Cancelled'){ o.hist.Cancelled = later(o.date,0,18); }
  if(o.status==='Refunded'){ o.hist.Refunded = later(o.date,4,12); o.restocked = false; }
  if(o.pay==='Refunded') o.refund = {id:uref(900+i), d:o.hist[o.status], amount:o.total};
});
const ordersOf = cid => S.orders.filter(o => o.cust===cid);
const dOnly = s => { const [y,m,d] = String(s).split('-').map(Number); return new Date(y, m-1, d); };   /* 'YYYY-MM-DD' as a local date, not UTC */
const fmtD = d => d.toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'});
const fmtDT = d => d.toLocaleDateString('en-IN', {day:'numeric', month:'short'}) + ', ' + d.toLocaleTimeString('en-IN', {hour:'numeric', minute:'2-digit'});
const stCls = s => ({'To verify':'gold', Verified:'green', Rejected:'red', Pending:'gold', Packed:'blue', Shipped:'blue', Delivered:'green', Cancelled:'grey', Refunded:'red', Paid:'green', Captured:'green', Failed:'red',
  Published:'green', Draft:'grey', Archived:'grey', Active:'green', Expired:'grey', Scheduled:'blue', Approved:'green', Hidden:'grey', 'In stock':'green', 'Low stock':'gold', 'Sold out':'red', 'Partly refunded':'gold', 'No charge':'grey'})[s] || 'grey';

S.coupons = [
  {code:'FIRST5', type:'Percentage', value:5, min:0, from:'2026-12-01', to:'2027-03-31', used:18, limit:'1 per customer', active:true, desc:'5% off the first order'},
  {code:'PONGAL10', type:'Percentage', value:10, min:999, from:'2027-01-10', to:'2027-01-17', used:0, limit:'500 total', active:true, desc:'Pongal week offer'},
  {code:'FLAT50', type:'Fixed amount', value:50, min:600, from:'2026-11-01', to:'2026-11-30', used:42, limit:'1 per customer', active:false, desc:'November launch'}];
S.coupons.forEach(c => c.used = S.orders.filter(o => o.coupon===c.code && live(o)).length);   /* usage counted from the orders */
S.reviews = [
  {pid:'health-mix-0', cust:'C1001', stars:5, text:'My kids drink this every morning. Tastes like home-made sathu maavu.', date:'2026-12-06', st:'Pending'},
  {pid:'cooking-6', cust:'C1003', stars:4, text:'Good aroma, real cold-pressed oil. Packing could be better.', date:'2026-12-05', st:'Pending'},
  {pid:'herbal-0', cust:'C1007', stars:5, text:'Fresh moringa powder, nice green colour.', date:'2026-12-03', st:'Approved'},
  {pid:'snacks-0', cust:'C1010', stars:2, text:'Murukku was broken when it arrived.', date:'2026-12-02', st:'Hidden'},
  {pid:'breakfast-0', cust:'C1005', stars:5, text:'Idly podi just like my amma makes.', date:'2026-11-29', st:'Approved'}];
/* sample: reviews come from customers who really received the product (verified buyers); the last one is not */
[['Coconut Oil (Cold-pressed)','Good aroma, real cold-pressed oil. Packing could be better.'],['Vallarai Powder','Fresh vallarai powder, nice green colour.'],
 ['Kambu Laddu','Two laddus were broken when it arrived.'],['Paruppu Podi','Paruppu podi just like my amma makes.']].forEach(([name,text],i) => {
  const o = S.orders.find(o => o.status==='Delivered' && o.items.some(x => pv(x.pid).name===name)); if(!o) return;
  Object.assign(S.reviews[i+1], {pid:o.items.find(x => pv(x.pid).name===name).pid, cust:o.cust, text}); });
S.reviews.push({pid:'snacks-0', cust:'C1012', stars:3, text:'Tasty, but a bit oily.', date:'2026-11-27', st:'Pending'});

const hero = n => `img/hero-${n}-600.webp`;
S.banners = [
  {type:'trio', on:true, cards:[
    {k:'Natural • Pure • Traditional', t:'Natural Food Products', p:'Traditionally crafted, naturally nutritious.', cta:'Shop Now', href:'category.html?c=healthy-foods', bg:'#fdf6ea', img:hero('natural')},
    {k:'Traditional • Homemade', t:'Traditional Health Mix', p:'Nutrient-rich blends for daily wellness.', cta:'Shop Now', href:'category.html?c=health-mix', bg:'#fbeddb', img:hero('healthmix')},
    {k:'Cold-pressed • Pure', t:'Cooking Essentials', p:'Oils, masalas and jaggery, nothing added.', cta:'Shop Now', href:'category.html?c=cooking', bg:'#fdf7ed', img:hero('cooking')}]},
  {type:'trio', on:true, cards:[
    {k:'Pure • Sun-dried', t:'Herbal Powders', p:'Moringa, amla, turmeric and more.', cta:'Buy Now', href:'category.html?c=herbal', bg:'#ecf4e2', img:'img/cat-herbal-700.webp'},
    {k:'Made the old way', t:'Traditional Snacks', p:'Murukku, chikki and laddu, crisp and honest.', cta:'Buy Now', href:'category.html?c=snacks', bg:'#fdeae3', img:'img/cat-snacks-700.webp'},
    {k:'Ready in minutes', t:'Breakfast & Podi', p:'Podi and instant mixes for busy mornings.', cta:'Buy Now', href:'category.html?c=breakfast', bg:'#fdf2dc', img:'img/1543376798-62-900.webp'}]},
  {type:'full', on:true, k:'Welcome offer', t:'5% OFF on Your First Order', p:'Use code {welcome_coupon} at checkout.', cta:'Shop Now', href:'category.html', bg:'#f6efdd', img:'img/1792130910504-900.webp', mimg:'img/1792130910504-300.webp', from:'2026-12-01', to:'2027-03-31'},
  {type:'full', on:true, k:'Free shipping', t:'Free Shipping on Orders Above {free_shipping}', p:'Stock up on your kitchen essentials and save on delivery.', cta:'Shop Now', href:'category.html?c=cooking', bg:'#fbeddb', img:'img/1771541897176-1800.webp'},
  {type:'full', on:true, k:'New update', t:'Wood-Pressed Oils, the Traditional Way', p:'Groundnut, gingelly and coconut oil — nothing refined, nothing added.', cta:'Shop Now', href:'category.html?c=cooking', bg:'#fdf7ed', img:'img/1474979266404-1000.webp', mimg:'img/1474979266404-700.webp', from:'2026-12-10', to:''}];

S.blogs = MG.BLOGS.map((b,i) => ({id:b.id, title:b.title, cat:b.cat, img:b.img, date:b.date, short:b.short, quote:b.quote||'', points:(b.points||[]).join('\n'),
  body:(b.body||[]).join('\n\n'), status: i===MG.BLOGS.length-1 ? 'Draft' : 'Published'}));
S.blogCats = [...new Set(S.blogs.map(b => b.cat))];
S.faqCats = [...MG.FAQ_CATS];
S.faqs = MG.FAQS.map((f,i) => ({id:i+1, c:f.c, q:f.q, a:f.a.split('₹800').join('{free_shipping}').split('FIRST5').join('{welcome_coupon}'), home:!!f.home, on:true}));
S.pages = [['about','About Us'],['contact','Contact Us'],['privacy','Privacy Policy'],['terms','Terms & Conditions'],['refund','Refund Policy'],['shipping','Shipping Policy']]
  .map(([id,t],i) => ({id, title:t, slug:id==='about'?'about-us':id==='contact'?'contact-us':id+'-policy', status:'Published', updated:`2026-12-0${1+i%5}`,
    body:`${t} content goes here. The client supplies the text; the admin can edit it at any time without a developer.`}));
S.home = [
  {k:'banners', name:'Banner slider', title:'5 slides', on:true, link:'#/banners', note:'2 slides of three cards + 3 full banners'},
  {k:'cats', name:'Shop by Category', title:'Shop by Category', on:true, link:'#/categories', note:'Categories in the order set under Categories'},
  {k:'products', name:'Our Products', title:'Our Products', on:true, link:'#/products', note:'Products with “Show on homepage” ticked', count:8},
  {k:'why', name:'Why Magithi', title:'Why we do it the old way', on:true, link:'', note:'Text and 4 points', text:'We make every product in small batches, the way our grandmothers did: sun-dried, stone-ground and with nothing added.', points:['100% natural','No added chemicals','Small batches','FSSAI registered'].join('\n')},
  {k:'reviews', name:'Customer reviews', title:'What Our Customers Say', on:true, link:'#/reviews', note:'Approved reviews only', count:6},
  {k:'blog', name:'Latest from Our Blog', title:'Latest from Our Blog', on:true, link:'#/blog', note:'Latest 3 published posts, automatic', count:3},
  {k:'faq', name:'FAQ', title:'Frequently Asked Questions', on:true, link:'#/faq', note:'Questions with “Homepage” ticked (up to 5)'},
  {k:'fssai', name:'FSSAI strip', title:'FSSAI registered', on:true, link:'#/store', note:'Licence number from Store details'}];
S.header = {strip:['Get 5% OFF on your first order','Free Shipping Above {free_shipping}','100% Natural','No Added Chemicals'],
  menu:[['Home','home.html'],['Shop All','category.html'],['Health Mix','category.html?c=health-mix'],['Herbal Powders','category.html?c=herbal'],['Blog','blog.html'],['FAQ','faq.html']]};
S.footer = {about:'Traditional South Indian foods, made the way our grandmothers made them. No added chemicals, no shortcuts.',
  cols:[{t:'Shop', links:MG.CATS.map(c => [c.name, 'category.html?c='+c.id])},
        {t:'Help', links:[['My Account','account.html'],['Track Order','account.html#orders'],['Shipping Policy','shipping-policy'],['Returns & Refunds','refund-policy'],['FAQ','faq.html']]},
        {t:'Company', links:[['About Us','about-us'],['Contact Us','contact-us'],['Blog','blog.html'],['Privacy Policy','privacy-policy'],['Terms & Conditions','terms-policy']]}],
  /* phone, email, WhatsApp, address and FSSAI come from S.store (single source) */
  fb:'https://facebook.com/', ig:'https://instagram.com/', yt:'https://youtube.com/', copy:'© 2026 Magithi. All rights reserved.'};
/* site-wide values written once and used everywhere: {free_shipping} and {welcome_coupon} */
S.welcome = 'FIRST5';
const TOKENS = ['{free_shipping}','{welcome_coupon}'];
const tok = s => String(s ?? '').split('{free_shipping}').join(rs(S.ship.free)).split('{welcome_coupon}').join(S.welcome || '');
const usesTok = k => [['top strip', S.header.strip.join(' ')], ...S.banners.flatMap((b,i) => b.type==='full' ? [[`banner ${i+1}`, b.k+b.t+b.p]] : b.cards.map(c => [`banner ${i+1}`, c.k+c.t+c.p])),
  ...S.tpl.map(t => [`email “${t.name}”`, t.subject+t.body]), ['SEO description', S.seo.desc], ...S.faqs.map(f => [`FAQ “${f.q}”`, f.a])].filter(([,x]) => x.includes(k)).map(([n]) => n).filter((n,i,a) => a.indexOf(n)===i);
S.ship = {free:800, slabs:[[0,500,60],[501,1000,80],[1001,2000,110],[2001,5000,160]], extraPerKg:40, days:'3–5 working days', fromPin:'600017', pinCheck:false,
  pins:{mode:'all', allow:'', block:'744, 737101'}, sr:{mode:'Shiprocket', email:'orders@magithi.in', pickup:'Magithi Warehouse', dims:'20 x 15 x 10', pack:100}};
/* order weight → shipping from the slabs; free shipping is checked on the amount after the coupon */
const orderGrams = o => o.items.reduce((a,x) => a + ((sizeOf(x)||{}).g || 0) * x.qty, 0);
const priceOrder = o => { o.ship = shipCost(orderGrams(o), o.sub - o.disc); o.total = o.sub - o.disc + o.ship; return o; };
S.orders.forEach(priceOrder);
S.orders.forEach(o => { if(o.refund) o.refund.amount = o.total; });
/* invoice numbers are given once, in date order, when the payment is captured; they never change */
S.invNext = 1;
[...S.orders].filter(o => o.status!=='To verify').sort((a,b) => a.date-b.date).forEach(o => o.inv = S.invNext++);   /* given when the payment is verified */
S.tax = {registered:false, gstin:'', legal:'', state:'Tamil Nadu', inclusive:true, prefix:'MG/26-27/',
  rates:MG.CATS.map(c => ({cat:c.id, hsn:({'healthy-foods':'1008','health-mix':'1904','herbal':'1211','snacks':'2106','breakfast':'2106','cooking':'0910'})[c.id], rate:5}))};
/* UPI ID and payee name come from the server's environment (read-only here); the timings are settings */
S.pay = {upiId:'magithi@okaxis', payee:'Magithi Foods', payMin:30, alertH:12, holdH:24, tries:3, lateH:48};
S.notify = {fromName:'Magithi', fromEmail:'orders@magithi.in', replyTo:'hello@magithi.in', adminEmail:'admin@magithi.in', waOn:false, waProvider:''};
const T = (k, name, who, subject, body, ch) => ({k, name, who, subject, body, email:ch[0], wa:ch[1], admin:ch[2]});
S.tpl = [
  T('placed','Order placed','Customer','Thank you for your order {order_id}','Hi {customer_name},\n\nThank you for shopping with Magithi. We have received your order {order_id} for {order_total}.\n\nWe will let you know when it is packed and shipped.\n\nTeam Magithi',[1,1,0]),
  T('paid','Payment received','Customer','Payment received for {order_id}','Hi {customer_name},\n\nWe have received your payment of {order_total} for order {order_id}.\n\nTeam Magithi',[1,0,0]),
  T('utrReceived','Payment details received','Customer','We are checking your payment for {order_id}','Hi {customer_name},\n\nThank you. We have received your UPI reference {utr} for {order_total} (order {order_id}).\nWe will check it with our bank and confirm your order, usually within a few working hours. Your items are kept for you meanwhile.\n\nTeam Magithi',[1,0,0]),
  T('payRejected','Payment not found','Customer','We could not find your payment for {order_id}','Hi {customer_name},\n\nWe could not find a payment of {order_total} with UPI reference {utr} for order {order_id}.\nPlease check the 12-digit UPI reference in your UPI app and send it again from your order page, or reply to this email.\nIf money left your account, it is safe: we will match it or send it back.\n\nTeam Magithi',[1,0,0]),
  T('shipped','Order shipped','Customer','Your order {order_id} is on its way','Hi {customer_name},\n\nYour order {order_id} has been shipped with {courier}.\nTracking number: {tracking_number}\n\nTeam Magithi',[1,1,0]),
  T('delivered','Order delivered','Customer','Your order {order_id} has been delivered','Hi {customer_name},\n\nYour order {order_id} has been delivered. We hope you enjoy it. You can leave a review on the product page.\n\nTeam Magithi',[1,0,0]),
  T('cancelled','Order cancelled','Customer','Your order {order_id} has been cancelled','Hi {customer_name},\n\nYour order {order_id} has been cancelled. If you paid online, the refund of {order_total} is processed to the same payment method.\n\nTeam Magithi',[1,1,0]),
  T('refunded','Refund processed','Customer','Refund processed for {order_id}','Hi {customer_name},\n\nWe have refunded {amount} for order {order_id}. It usually reaches your account in 5–7 working days.\n\nTeam Magithi',[1,0,0]),
  T('welcome','Welcome (new account)','Customer','Welcome to Magithi','Hi {customer_name},\n\nWelcome to Magithi. Use code {welcome_coupon} for 5% off your first order.\n\nTeam Magithi',[1,0,0]),
  T('reset','Password reset','Customer','Reset your Magithi password','Hi {customer_name},\n\nClick the link below to reset your password. The link is valid for 30 minutes.\n{reset_link}\n\nTeam Magithi',[1,0,0]),
  T('newOrder','New order alert','Admin','New order {order_id} – {order_total}','New order {order_id} from {customer_name} for {order_total}.\nOpen the admin panel to pack it.',[0,0,1]),
  T('lowStock','Low stock alert','Admin','Low stock: {product_name}','{product_name} ({pack_size}) has only {stock} left.',[0,0,1]),
  T('verifyPay','Payment to verify','Admin','Check payment {order_total} for {order_id}','{customer_name} says they paid {order_total} for order {order_id}.\nUPI reference: {utr}\n\nOpen your bank / UPI business app, find this credit, check the amount, then Verify or Reject it in Admin → Payments to verify.',[0,0,1])];
S.seo = {title:'Magithi – Organic & Traditional South Indian Foods', desc:'Buy millets, health mix, herbal powders, cold-pressed oils and traditional snacks online. Free shipping above {free_shipping} across India.',
  pages:[['Home','/','Magithi – Organic & Traditional Foods Online'],['Shop All','/shop','Shop Organic & Traditional Foods | Magithi'],['Blog','/blog','Recipes & Healthy Living Tips | Magithi Blog'],['FAQ','/faq','Frequently Asked Questions | Magithi']],
  ga:'', gsc:'', pixel:'', sitemap:true, schema:true};
S.store = {name:'Magithi', tagline:'Grow Naturally Everyday', phone:'+91 98765 43210', wa:'+91 98765 43210', email:'hello@magithi.in', addr:'Magithi Foods, Tamil Nadu, India', hours:'Mon–Sat, 9:30 AM – 6:30 PM', fssai:'', map:'', waButton:true};
S.admin = {name:'Magithi Admin', email:'admin@magithi.in'};
S.alerts = {sound:true, browser:false};

/* ---------- shell ---------- */
const NAV = [
  ['Overview', [['dashboard','Dashboard','dash'],['reports','Reports','chart',1]]],
  ['Catalog', [['products','Products','box'],['categories','Categories','grid'],['inventory','Inventory','layers'],['batches','Batches & expiry','clock',1]]],
  ['Sales', [['orders','Orders','cart'],['verify','Payments to verify','wallet'],['customers','Customers','users'],['payments','Payments','card'],['carts','Abandoned carts','cart',1],['returns','Returns & claims','refresh',1],['invoices','Invoices','file',1],['coupons','Coupons','tag',1],['reviews','Reviews','star',1],['combo','Combo offers','percent']]],
  ['Website content', [['homepage','Home page','layout',1],['banners','Homepage banners','image',1],['blog','Blog','pen',1],['faq','FAQ','help',1],['pages','Pages','doc',1],['headerfooter','Header & Footer','layout',1]]],
  ['Settings', [['shipping','Shipping','truck'],['tax','Tax & GST','percent',1],['gateway','UPI payment','wallet'],['notifications','Notifications & emails','bell',1],['seo','SEO','globe'],['store','Store details','store'],['account','Admin account','lock']]]
];
let authed = false;
function shell(route){
  const pending = S.orders.filter(o => o.status==='Pending').length, toVerify = S.orders.filter(o => o.status==='To verify').length;
  return `<div class="app">
  <aside class="side" id="side">
    <div class="brand"><img src="logo.webp" alt="Magithi"><div><b>Magithi</b><small>Admin panel</small></div></div>
    ${NAV.map(([g,items]) => `<h6>${g}</h6>` + items.map(([k,l,icn,p2]) => `<a href="#/${k}" class="${route===k?'on':''}">${ic(icn)}<span>${l}</span>${p2?P2:''}${k==='orders'&&pending?`<span class="p2" style="margin-left:auto;background:var(--g1);color:var(--g8);border-color:var(--g1)">${pending}</span>`:''}${k==='verify'&&toVerify?vbadge(toVerify):''}</a>`).join('')).join('')}
    <h6>Store</h6><a href="home.html" target="_blank">${ic('ext')}<span>View website</span></a>
  </aside>
  <div class="main">
    <header class="top">
      <button class="ib burger" id="burger" aria-label="Menu">${ic('menu')}</button>
      <label class="search">${ic('search')}<input id="gsearch" placeholder="Search orders, products, customers"></label>
      <span class="sp"></span>
      <a class="ib" href="#/${toVerify?'verify':'orders'}" title="${toVerify} payments to verify · ${pending} orders to pack">${ic('bell')}${pending||toVerify?'<span class="dot"></span>':''}</a>
      <div class="me"><span class="av">M</span><div><b>${esc(S.admin.name)}</b><small>${esc(S.admin.email)}</small></div></div>
      <button class="ib" id="logout" title="Log out">${ic('logout')}</button>
    </header>
    <main class="page" id="page"></main>
  </div></div>`;
}
const vbadge = n => `<span class="p2" style="margin-left:auto;background:#fdf3dc;color:#8a5a00;border-color:#f5dfa8">${n}</span>`;
const head = (title, sub='', acts='', crumb='') => `${crumb?`<div class="crumb">${crumb}</div>`:''}<div class="ph"><div><h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div><div class="acts">${acts}</div></div>`;
const savebar = (msg='Prototype: changes stay until you reload the page.', extra='') => `<div class="savebar"><span class="msg">${msg}</span>${extra}<button class="btn btn-o" data-act="back">Cancel</button><button class="btn btn-g" data-act="save">${ic('check')}Save changes</button></div>`;
function toast(m){ const t = $('#toast'); t.innerHTML = ic('check') + esc(m); t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2200); }
function modal(title, body, onOk, okLabel='Save'){
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="box" role="dialog" aria-modal="true"><div class="hd"><h3>${title}</h3><button class="ib" data-x>${ic('x')}</button></div><div class="bd">${body}</div>
    <div class="ft"><button class="btn btn-o" data-x>Cancel</button>${onOk?`<button class="btn btn-g" data-ok>${okLabel}</button>`:''}</div></div>`;
  document.body.appendChild(m);
  const close = () => m.remove();
  m.addEventListener('click', e => { if(e.target===m || e.target.closest('[data-x]')) close(); if(e.target.closest('[data-ok]')){ if(onOk(m)!==false) close(); } });
  return m;
}
const field = (label, input, hint='') => `<div><label class="l">${label}</label>${input}${hint?`<div class="hint">${hint}</div>`:''}</div>`;
const inp = (v, a='') => `<input class="in" value="${esc(v)}" ${a}>`;
const ta = (v, a='') => `<textarea class="in" ${a}>${esc(v)}</textarea>`;
const sel = (opts, v, a='') => `<select class="in" ${a}>${opts.map(o => { const [val,l] = Array.isArray(o)?o:[o,o]; return `<option value="${esc(val)}" ${val==v?'selected':''}>${esc(l)}</option>`; }).join('')}</select>`;
const rte = (v, a='', cls='') => `<div class="rte"><div class="tb"><button type="button" title="Bold">B</button><button type="button" title="Italic"><i>I</i></button><button type="button" title="Heading">H2</button><button type="button" title="List">• List</button><button type="button" title="Link">Link</button><button type="button" title="Image">Image</button></div><textarea class="in ${cls}" ${a}>${esc(v)}</textarea></div>`;
const imgPick = (src, label='Change image') => `<div style="display:flex;gap:12px;align-items:center">${src ? `<img class="thumb" style="width:72px;height:72px" src="${esc(src)}" alt="">` : `<span class="thumb" style="width:72px;height:72px;display:grid;place-items:center;border-style:dashed;color:var(--muted)">${ic('image')}</span>`}<button type="button" class="btn btn-o btn-s" data-act="pickimg">${ic('upload')}${label}</button></div>`;
const swRow = (title, sub, on, attrs='') => `<div class="sw"><div><b>${title}</b>${sub?`<small>${sub}</small>`:''}</div>${tg(on, attrs)}</div>`;
const stockState = n => n<=0 ? 'Sold out' : n<=S.lowAt ? 'Low stock' : 'In stock';

/* ---------- views ---------- */
const V = {};

V.dashboard = () => {
  const today = S.orders.filter(o => sameDay(o.date, TODAY) && live(o));
  const sales = today.reduce((a,o) => a+netOf(o), 0);
  const pend = S.orders.filter(o => o.status==='Pending'), pack = S.orders.filter(o => o.status==='Packed'), ver = S.orders.filter(o => o.status==='To verify');
  const month = S.orders.filter(o => inMonth(o.date));
  const low = []; S.products.forEach(p => p.status!=='Archived' && p.sizes.forEach(s => { if(sellable(p.id, s)<=S.lowAt) low.push([p,s]); }));
  /* real totals only: a day with no paid orders shows 0 */
  const days = Array.from({length:14}, (_,i) => { const d = new Date(2026,11,7-13+i); const v = S.orders.filter(o => sameDay(o.date, d) && live(o)).reduce((a,o)=>a+netOf(o),0); return [d,v]; });
  const max = Math.max(1, ...days.map(d => d[1]));
  return head('Dashboard', 'Monday, 7 December 2026 · sample data', `<a class="btn btn-o" href="#/products/new">${ic('plus')}Add product</a><a class="btn btn-g" href="#/orders">${ic('cart')}View orders</a>`) +
  `<div class="grid g4">
    <div class="card kpi"><small>${ic('wallet')}Today's sales</small><b>${rs(sales)}</b><span class="d">${today.length} orders</span></div>
    <div class="card kpi"><small>${ic('cart')}To pack</small><b>${pend.length}</b><span class="d dn">${pend.length} pending · ${pack.length} packed, not shipped</span></div>
    <div class="card kpi"><small>${ic('chart')}This month</small><b>${rs(month.filter(live).reduce((a,o)=>a+netOf(o),0))}</b><span class="d">${month.filter(live).length} paid orders in December, by order date (cancelled and refunded left out)</span></div>
    <div class="card kpi"><small>${ic('layers')}Low / sold out</small><b>${low.length}</b><span class="d dn">pack sizes at ${S.lowAt} or below</span></div>
  </div>
  <div class="grid g-side" style="margin-top:18px">
    <div class="stack">
      <div class="card"><div class="hd"><h3>Sales, last 14 days</h3><span class="muted small">Paid orders</span></div><div class="bd">
        <div class="bars">${days.map(([d,v]) => `<div class="b" title="${fmtD(d)}: ${rs(v)}"><em>${v>=1000?(v/1000).toFixed(1)+'k':v}</em><i style="height:${Math.round(v/max*150)}px"></i><small>${d.getDate()}</small></div>`).join('')}</div>
      </div></div>
      <div class="card"><div class="hd"><h3>Recent orders</h3><a class="lnk small" href="#/orders">View all</a></div>${orderTable(S.orders.slice(0,6))}</div>
    </div>
    <div class="stack">
      <div class="card"><div class="hd"><h3>Needs attention</h3></div><div class="bd" style="display:grid;gap:10px">
        ${ver.length ? `<a class="note gold" href="#/verify">${ic('wallet')}<span><b>${ver.length} UPI payment${ver.length>1?'s':''}</b> to check in your bank app before packing.</span></a>` : ''}
        <a class="note gold" href="#/orders">${ic('cart')}<span><b>${pend.length} orders</b> are waiting to be packed.</span></a>
        <a class="note gold" href="#/reviews">${ic('star')}<span><b>${S.reviews.filter(r=>r.st==='Pending').length} reviews</b> waiting for approval. ${P2}</span></a>
        <a class="note" href="#/payments">${ic('card')}<span><b>${S.rejected.length} UPI references rejected</b> recently; those customers were asked to send the right one.</span></a>${dashP2()}
      </div></div>
      <div class="card"><div class="hd"><h3>Low stock</h3><a class="lnk small" href="#/inventory">Inventory</a></div>
        ${low.slice(0,7).map(([p,s]) => `<div class="row"><img class="thumb" src="${pimg(p)}" alt=""><div class="tx"><b>${esc(p.name)}</b><small>${s.w} · ${s.sku}</small></div>${(n => pill(n<=0?'Sold out':n+' left', n<=0?'red':'gold'))(sellable(p.id, s))}</div>`).join('')}
      </div>
    </div>
  </div>`;
};

function orderTable(list, selectable=false){
  if(!list.length) return '<div class="empty">No orders match.</div>';
  const all = selectable && list.every(o => of.sel.has(o.id));
  return `<div class="tw"><table class="t"><thead><tr>${selectable?`<th style="width:36px"><input type="checkbox" data-oselall ${all?'checked':''} aria-label="Select all"></th>`:''}<th>Order</th><th>Date</th><th>Customer</th><th>Items</th><th class="r">Total</th><th>Payment</th><th>Status</th></tr></thead><tbody>
  ${list.map(o => `<tr class="click" data-go="#/orders/${o.id}">${selectable?`<td><input type="checkbox" data-osel="${o.id}" ${of.sel.has(o.id)?'checked':''} aria-label="Select #${o.id}"></td>`:''}<td><b>#${o.id}</b>${o.cnote?` <span title="Customer note: ${esc(o.cnote)}" style="color:var(--gold)">${ic('doc')}</span>`:''}</td><td class="muted">${fmtDT(o.date)}</td><td>${esc(cust(o.cust).name)}<br><small class="muted">${esc(cust(o.cust).city)}</small></td>
    <td>${o.items.reduce((a,x)=>a+x.qty,0)}</td><td class="r num"><b>${rs(o.total)}</b></td><td>${pill(o.pay, stCls(o.pay))}</td><td>${pill(o.status, stCls(o.status))}</td></tr>`).join('')}
  </tbody></table></div>`;
}

/* --- products --- */
let pf = {tab:'All', cat:'', q:''};
V.products = () => {
  /* "All" = everything except archived; stock tabs look at active products only */

  const TABS = {All: p => p.status!=='Archived', Published: p => p.status==='Published', Draft: p => p.status==='Draft',
    'Low stock': p => p.status!=='Archived' && p.sizes.some(s=>sellable(p.id,s)>0&&sellable(p.id,s)<=S.lowAt), 'Sold out': p => p.status!=='Archived' && p.sizes.some(s=>sellable(p.id,s)<=0),
    Archived: p => p.status==='Archived'};
  const counts = Object.fromEntries(Object.entries(TABS).map(([k,f]) => [k, S.products.filter(f).length]));
  const list = S.products.filter(p => TABS[pf.tab](p)
    && (!pf.cat || p.cat===pf.cat) && (!pf.q || (p.name+' '+p.sizes.map(s=>s.sku).join(' ')).toLowerCase().includes(pf.q.toLowerCase())));
  return head('Products', `${S.products.length} products in ${S.cats.length} categories`, `<button class="btn btn-o" data-act="soon" data-msg="CSV export">${ic('download')}Export</button><button class="btn btn-o" data-act="csvimport">${ic('upload')}Import CSV</button><a class="btn btn-g" href="#/products/new">${ic('plus')}Add product</a>`) +
  `<div class="card"><div class="tbar"><div class="tabs">${Object.entries(counts).map(([k,n]) => `<button data-ptab="${k}" class="${pf.tab===k?'on':''}">${k}<span>${n}</span></button>`).join('')}</div><span class="sp"></span>
    ${sel([['','All categories'], ...S.cats.map(c=>[c.id,c.name])], pf.cat, 'id="pcat" style="width:auto"')}
    <label class="search">${ic('search')}<input id="pq" placeholder="Search name or SKU" value="${esc(pf.q)}"></label></div>
  <div class="tw"><table class="t"><thead><tr><th>Product</th><th>Category</th><th>Pack sizes &amp; price</th><th>Stock</th><th>Status</th><th></th></tr></thead><tbody>
  ${list.map(p => `<tr class="click" data-go="#/products/${p.id}"><td><div class="pr"><img src="${pimg(p)}" alt=""><div><b>${esc(p.name)}</b><small>${p.sizes[0].sku.replace(/-[^-]+$/,'')}</small></div></div></td>
    <td>${esc(catName(p.cat))}</td><td class="small">${p.sizes.map(s => `${s.w} <b>${rs(s.price)}</b>${s.mrp>s.price?` <s class="muted">${rs(s.mrp)}</s>`:''}`).join('<br>')}</td>
    <td class="small">${p.sizes.map(s => { const n = sellable(p.id, s); return `${s.w}: ${n<=0?'<b style="color:var(--red)">Sold out</b>':n<=S.lowAt?`<b style="color:var(--gold)">${n}</b>`:n}${n<s.stock?` <small class="muted">(+${s.stock-n} expired)</small>`:''}`; }).join('<br>')}</td>
    <td>${pill(p.status, stCls(p.status))}${p.status==='Published' && !catShown(p.cat) ? '<br><small class="muted">Category hidden</small>' : ''}</td><td class="r"><span class="lnk">Edit</span></td></tr>`).join('') || '<tr><td colspan="6" class="empty">No products match.</td></tr>'}
  </tbody></table></div><div class="pager"><span>Showing ${list.length} of ${S.products.length}</span><span>Sample data</span></div></div>`;
};

V.product = id => {
  const isNew = id==='new';
  const p = (draft && draft.id===id) ? draft : isNew ? {id:'new', name:'', cat:S.cats[0].id, status:'Draft', badge:'', featured:false, short:'', desc:'', ingredients:'', images:[], sizes:[{w:'250g',g:250,price:0,mrp:0,sku:'',stock:0}],
    howto:'', storage:'', life:'', nutrition:'', fssai:'', video:'', seoTitle:'', seoDesc:''} : prod(id);
  if(!p) return head('Product not found', '', `<a class="btn btn-o" href="#/products">${ic('left')}Back to products</a>`);
  const vid = ytId(p.video);
  return head(isNew ? 'Add product' : esc(p.name), isNew ? 'Fill in the details and publish when ready.' : `${esc(catName(p.cat))} · last updated 5 Dec 2026`,
    isNew ? '' : `<a class="btn btn-o" href="product.html?id=${p.id}" target="_blank">${ic('eye')}View on website</a>`, `<a href="#/products">Products</a> / ${isNew?'New':esc(p.name)}`) +
  `<form id="pform" class="grid g-side" data-id="${p.id}">
   <div class="stack">
    <div class="card"><div class="hd"><h3>Basic details</h3></div><div class="bd f">
      ${field('Product name', inp(p.name, 'name="name" required placeholder="e.g. Sathu Maavu Health Mix"'))}
      ${field('Short description <em>(shown under the name and on cards)</em>', ta(p.short, 'name="short" style="min-height:64px"'))}
      ${field('Description', rte(p.desc, 'name="desc"'))}
      ${field('Ingredients', ta(p.ingredients, 'name="ingredients" style="min-height:64px" placeholder="Ragi, bajra, green gram, almonds…"'))}
    </div></div>
    <div class="card"><div class="hd"><h3>Images</h3><span class="muted small">First image is the main image. Drag to reorder.</span></div><div class="bd">
      <div class="imgs">${p.images.map((s,i) => `<div class="im"><img src="${s}" alt="">${i===0?'<span class="main">Main</span>':''}<button type="button" class="x" data-rmimg="${i}" aria-label="Remove">${ic('x')}</button></div>`).join('')}
      <div class="drop" data-act="pickimg" style="aspect-ratio:1;display:grid;place-items:center">${ic('upload')}<small>Add image</small></div></div>
      <div class="hint">JPG, PNG or WebP. Square images, at least 1000 × 1000 px, look best.</div>
    </div></div>
    <div class="card"><div class="hd"><h3>Pack sizes, price &amp; stock</h3><button type="button" class="btn btn-o btn-s" data-act="addsize">${ic('plus')}Add pack size</button></div>
      <div class="tw"><table class="t var"><thead><tr><th>Pack size</th><th>Weight (g)</th><th>MRP (₹)</th><th>Selling price (₹)</th><th>SKU</th><th>Stock</th><th></th></tr></thead><tbody>
      ${p.sizes.map((s,k) => { const orig = s.orig ?? (isNew ? '' : s.sku), liveS = !isNew && orig ? (prod(p.id)||{sizes:[]}).sizes.find(x => x.sku===orig) : null; return `<tr data-k="${k}" data-orig="${esc(orig)}"><td><input class="in" name="w" value="${esc(s.w)}" style="width:90px"></td><td><input class="in" name="g" type="number" value="${s.g}" style="width:90px"></td>
        <td><input class="in" name="mrp" type="number" value="${s.mrp}" style="width:96px"></td><td><input class="in" name="price" type="number" value="${s.price}" style="width:96px"></td>
        <td><input class="in" name="sku" value="${esc(s.sku)}" style="min-width:170px"></td><td>${liveS ? `<input class="in" name="stock" type="number" value="${liveS.stock}" disabled title="Change stock under Inventory" style="width:86px">` : `<input class="in" name="stock" type="number" value="${s.stock}" style="width:86px" placeholder="Opening stock">`}</td>
        <td><button type="button" class="btn btn-r btn-s" data-rmsize="${k}" title="Remove">${ic('trash')}</button></td></tr>`; }).join('')}
      </tbody></table></div>
      <div class="bd" style="padding-top:0"><div class="note green">${ic('info')}<span>Stock goes down automatically when an order is paid, and comes back when an order is cancelled or refunded. When a pack size reaches 0 the website shows <b>Sold Out</b>, and customers cannot order more than the stock left. Weight is used to calculate shipping. Stock of an existing pack size is changed under <a href="#/inventory">Inventory</a>, with a reason. Opening stock of a new pack size is recorded as batch OPENING (expiry from the shelf life); later stock is added with <a href="#/batches">Receive stock</a>, with its batch number and expiry.</span></div></div>
    </div>
    <div class="card"><div class="hd"><h3>Product information ${P2}</h3></div><div class="bd f">
      ${field('How to use / preparation', ta(p.howto, 'name="howto" placeholder="Mix 2 tablespoons in 200 ml water…"'))}
      <div class="f2">${field('Storage instructions', inp(p.storage, 'name="storage"'))}${field('Shelf life', inp(p.life, 'name="life" placeholder="6 months from packing"'))}</div>
      ${field('Nutritional information <em>(if available)</em>', ta(p.nutrition, 'name="nutrition" placeholder="Per 100 g: Energy … kcal, Protein … g, Carbohydrate … g, Fat … g"'))}
      <div class="f2">${field('FSSAI licence <em>(only if different)</em>', inp(p.fssai, `name="fssai" placeholder="${S.store.fssai ? 'Store licence: '+esc(S.store.fssai) : 'Uses the store licence'}"`), 'Leave empty to use the licence in Store details. Fill only if another company makes this product.')}${field('Net weight', inp(p.sizes.map(s=>s.w).join(' / '), 'disabled'), 'Taken from the pack sizes above.')}</div>
    </div></div>
    <div class="card"><div class="hd"><h3>Tutorial video ${P2}</h3><span class="muted small">Optional. Leave empty to hide the video section.</span></div><div class="bd f">
      ${field('YouTube video link', inp(p.video, 'name="video" id="vurl" placeholder="https://www.youtube.com/watch?v=…"'), 'Shown on the product page as “How to Prepare” with a play button.')}
      <div id="vprev">${videoPrev(vid, p.name)}</div>
    </div></div>
    <div class="card"><div class="hd"><h3>Search engine listing</h3></div><div class="bd f">
      ${field('Page title', inp(p.seoTitle, `name="seoTitle" placeholder="${esc(p.name||'Product name')} | Magithi"`))}
      ${field('Meta description', ta(p.seoDesc, 'name="seoDesc" style="min-height:64px" placeholder="Up to 160 characters"'))}
      ${field('URL', `<div class="ig"><span>magithi.in/product/</span>${inp(p.slug || slug(p.name), 'name="slug" placeholder="made from the name"')}</div>`, 'Small letters, numbers and dashes.')}
    </div></div>
   </div>
   <div class="stack">
    <div class="card"><div class="hd"><h3>Status</h3></div><div class="bd">
      ${sel(isNew ? ['Published','Draft'] : ['Published','Draft','Archived'], p.status, 'name="status"')}<div class="hint">Draft and Archived products are hidden from the website. Archived products stay in past orders and reports.</div>
      ${swRow('Show on homepage', 'Bestsellers / featured section', p.featured, 'name="featured"')}
      ${swRow('Free shipping', 'Shows the Free Shipping tag. An order that contains this product ships free.', p.freeShip, 'name="freeShip"')}
    </div></div>
    <div class="card"><div class="hd"><h3>Organise</h3></div><div class="bd f">
      ${field('Category', sel(S.cats.map(c=>[c.id,c.name]), p.cat, 'name="cat"'))}
      ${field('Badge on card', sel([['','None'],['best','Bestseller'],['new','New'],['off','% Off (from MRP)']], p.badge, 'name="badge"'))}
    </div></div>
    ${isNew ? '' : `<div class="card"><div class="hd"><h3>Sales</h3></div><div class="bd"><dl class="kv"><dt>Sold (Dec)</dt><dd>${soldIn(p.id)} pack${soldIn(p.id)===1?'':'s'}</dd><dt>Total stock</dt><dd>${totalStock(p)} packs</dd><dt>Reviews</dt><dd>${S.reviews.filter(r=>r.pid===p.id).length} <span class="muted small">${P2}</span></dd></dl></div></div>`}
   </div>
  </form>` + savebar('Prototype: changes stay until you reload the page.', isNew ? '' : `<button class="btn btn-r" data-act="delprod">${ic('trash')}${inOrders(p.id)?'Archive':'Delete'}</button>`);
};
const slug = s => String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const ytId = u => { const m = /(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/.exec(u||''); return m ? m[1] : ''; };
const videoPrev = (id, name) => id ? `<label class="l">Preview</label><div class="yt" style="max-width:420px"><img src="https://img.youtube.com/vi/${id}/hqdefault.jpg" alt="" onerror="this.style.display='none'"><div class="play"><span>${ic('play')}</span></div></div><div class="hint">How to Prepare ${esc(name)}</div>` : `<div class="note">${ic('info')}<span>No video. The video section will not show on this product's page.</span></div>`;

/* --- categories --- */
V.categories = () => head('Categories', 'Shown in the menu, on the homepage and on the shop page', `<button class="btn btn-g" data-act="addcat">${ic('plus')}Add category</button>`) +
  `<div class="card">${S.cats.sort((a,b)=>a.order-b.order).map((c,i) => `<div class="row"><span class="grip">${ic('grip')}</span><img class="thumb" src="${c.img}" alt="">
    <div class="tx"><b>${esc(c.name)}</b><small>${S.products.filter(p=>p.cat===c.id).length} products · ${esc(c.tag)}</small>${c.show?'':`<small style="color:var(--gold)">Hidden: its products and its menu links are not shown on the website</small>`}</div>
    <button class="btn btn-o btn-s" data-catmove="${c.id}" data-d="-1" ${i===0?'disabled':''} title="Move up">${ic('up')}</button><button class="btn btn-o btn-s" data-catmove="${c.id}" data-d="1" ${i===S.cats.length-1?'disabled':''} title="Move down">${ic('down')}</button>
    <span class="small muted">Show</span>${tg(c.show, `data-catshow="${c.id}"`)}<button class="btn btn-o btn-s" data-catedit="${c.id}">${ic('edit')}Edit</button><button class="btn btn-r btn-s" data-catdel="${c.id}" title="Delete">${ic('trash')}</button></div>`).join('')}</div>`;
function catForm(c){ return `<div class="f">${field('Name', inp(c.name,'name="name"'))}${field('Tag line', inp(c.tag,'name="tag"'))}${field('Description', ta(c.desc,'name="desc"'))}${field('Image', imgPick(c.img))}${field('URL', `<div class="ig"><span>magithi.in/shop/</span>${c.id ? inp(c.id,'name="id" disabled') : inp('','name="id" placeholder="made from the name, e.g. millets"')}</div>`, c.id ? 'The web address stays the same so old links keep working.' : 'Small English letters, numbers and dashes. Needed when the name is in Tamil.')}</div>`; }

/* --- inventory --- */
let inv = {tab:'All', q:''};
V.inventory = () => {
  const rows = []; S.products.filter(p => p.status!=='Archived').forEach(p => p.sizes.forEach((s,k) => rows.push({p,s,k})));
  const ss = r => stockState(sellable(r.p.id, r.s)), cnt = t => rows.filter(r => t==='All' || ss(r)===t).length;
  const list = rows.filter(r => (inv.tab==='All' || ss(r)===inv.tab) && (!inv.q || (r.p.name+' '+r.s.sku).toLowerCase().includes(inv.q.toLowerCase())));
  return head('Inventory', 'Stock for every pack size. Status counts only packs that can be sold (expired packs left out). Archived products are not listed.', `<a class="btn btn-o" href="#/batches">${ic('clock')}Batches &amp; expiry</a><button class="btn btn-g" data-act="receive">${ic('plus')}Receive stock</button>`) +
  `<div class="grid g3" style="margin-bottom:18px">
    <div class="card kpi"><small>In stock</small><b>${cnt('In stock')}</b><span class="d">pack sizes</span></div>
    <div class="card kpi"><small>Low stock (${S.lowAt} or less)</small><b>${cnt('Low stock')}</b><span class="d dn">pack sizes</span></div>
    <div class="card kpi"><small>Sold out</small><b>${cnt('Sold out')}</b><span class="d dn">shown as Sold Out on the website</span></div></div>
  <div class="card"><div class="tbar"><div class="tabs">${['All','In stock','Low stock','Sold out'].map(t => `<button data-itab="${t}" class="${inv.tab===t?'on':''}">${t}<span>${cnt(t)}</span></button>`).join('')}</div><span class="sp"></span>
    <span class="small muted">Low-stock level</span><input class="in" id="lowat" type="number" value="${S.lowAt}" style="width:70px">
    <label class="search">${ic('search')}<input id="iq" placeholder="Search product or SKU" value="${esc(inv.q)}"></label></div>
  <div class="tw"><table class="t"><thead><tr><th>Product</th><th>Pack size</th><th>SKU</th><th>Status</th><th class="r">Stock</th></tr></thead><tbody>
  ${list.map(({p,s,k}) => `<tr><td><div class="pr"><img src="${pimg(p)}" alt=""><div><b>${esc(p.name)}</b><small>${esc(catName(p.cat))}</small></div></div></td><td>${s.w}</td><td class="small muted">${s.sku}${lotNote(p.id, s)}</td>
    <td>${pill(stockState(sellable(p.id, s)), stCls(stockState(sellable(p.id, s))))}</td><td class="r"><input class="qty ${s.stock<=0?'zero':s.stock<=S.lowAt?'low':''}" type="number" min="0" value="${invEd[p.id+'|'+k] ?? s.stock}" data-stk="${p.id}|${k}"></td></tr>`).join('') || '<tr><td colspan="5" class="empty">Nothing here.</td></tr>'}
  </tbody></table></div></div>
  <div class="note green" style="margin-top:16px">${ic('info')}<span>Automatic: stock goes down when payment succeeds and comes back when an order is cancelled or refunded. Two customers cannot buy the last pack at the same time; the second one sees “Only 0 left”. New stock is added with <b>Receive stock</b>, with its batch number and expiry; orders take the batch that expires first and expired packs are not sold. Low-stock email alert to the admin: ${P2}</span></div>` +
  `<div class="card" style="margin-top:18px"><div class="hd"><h3>Recent stock changes</h3><span class="muted small">Who changed what, and why</span></div>
    ${S.stockLog.length ? `<div class="tw"><table class="t"><thead><tr><th>When</th><th>Product</th><th class="r">Before</th><th class="r">After</th><th>Reason</th></tr></thead><tbody>${S.stockLog.slice(0,8).map(l => `<tr><td class="muted">${fmtDT(l.d)}</td><td>${esc(pv(l.pid).name)} <span class="muted">${esc(l.w)}</span></td><td class="r">${l.from}</td><td class="r"><b>${l.to}</b> <small class="${l.to>=l.from?'':'muted'}">(${l.to>=l.from?'+':''}${l.to-l.from})</small></td><td>${esc(l.reason)}</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty">No changes yet.</div>'}</div>` +
  savebar('Edited quantities are saved together.', `<select class="in" id="stkreason" style="width:auto"><option value="">Reason for the change…</option>${REASONS.filter(r => !['New stock received','Damaged or expired'].includes(r)).map(r => `<option>${r}</option>`).join('')}</select>`);
};

/* --- orders --- */
let of = {tab:'All', q:'', range:'all', from:'', to:'', sel:new Set()};
const ymd = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function inRange(d){
  const day = ymd(d), t = ymd(TODAY), back = n => ymd(new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate()-n));
  switch(of.range){
    case 'today': return day===t;
    case 'yesterday': return day===back(1);
    case '7d': return day>=back(6) && day<=t;
    case 'month': return inMonth(d);
    case 'custom': return (!of.from || day>=of.from) && (!of.to || day<=of.to);
    default: return true;
  }
}
const orderList = () => S.orders.filter(o => inRange(o.date) && (!of.q || (o.id+' '+cust(o.cust).name+' '+cust(o.cust).phone).toLowerCase().includes(of.q.toLowerCase())));
V.orders = () => {
  const base = orderList();
  const cnt = t => base.filter(o => t==='All' || o.status===t).length;
  const list = base.filter(o => of.tab==='All' || o.status===of.tab);
  [...of.sel].forEach(id => { if(!list.some(o => o.id===id)) of.sel.delete(id); });   /* keep the selection to what is visible */
  const n = of.sel.size;
  return head('Orders', 'UPI QR payments only, straight to your bank. An order is packed only after you verify its payment; it then moves to Pending.', `<button class="btn btn-o" data-act="soon" data-msg="Orders CSV export">${ic('download')}Export</button>`) +
  `<div class="card"><div class="tbar"><div class="tabs">${['All',...STATUSES].map(t => `<button data-otab="${t}" class="${of.tab===t?'on':''}">${t}<span>${cnt(t)}</span></button>`).join('')}</div></div>
  <div class="tbar">${sel([['all','All dates'],['today','Today'],['yesterday','Yesterday'],['7d','Last 7 days'],['month','This month'],['custom','Custom range']], of.range, 'id="orange" style="width:auto"')}
    ${of.range==='custom' ? `<input class="in" type="date" id="ofrom" value="${of.from}" style="width:auto" aria-label="From"><span class="muted">to</span><input class="in" type="date" id="oto" value="${of.to}" style="width:auto" aria-label="To">` : ''}
    <span class="sp"></span><label class="search">${ic('search')}<input id="oq" placeholder="Order no., name or phone" value="${esc(of.q)}"></label></div>
  ${n ? `<div class="tbar" style="background:var(--g0)"><b>${n} selected</b><button class="btn btn-o btn-s" data-act="bulkpack">${ic('box')}Mark as Packed</button><button class="btn btn-o btn-s" data-act="bulkslips">${ic('printer')}Print packing slips</button><button class="btn btn-o btn-s" data-act="bulkship">${ic('truck')}Create shipments</button><button class="btn btn-o btn-s" data-act="bulklabels">${ic('printer')}Labels &amp; manifest</button><span class="sp"></span><button class="btn btn-o btn-s" data-act="bulkclear">Clear</button></div>` : ''}
  ${orderTable(list, true)}<div class="pager"><span>${list.length} orders</span><span>Tick orders to pack or print them together</span></div></div>`;
};
/* packing slip: what goes in the box, no prices */
const slip = o => { const c = cust(o.cust); return `<div style="border:1px solid var(--line);border-radius:10px;padding:14px;margin-bottom:12px">
  <div style="display:flex;justify-content:space-between;gap:10px"><b>Order #${o.id}${o.repl?' · replacement':''}</b><span class="muted small">${fmtD(o.date)}</span></div>
  <div class="small" style="margin:6px 0 10px"><b>${esc(o.shipName||c.name)}</b> · ${esc(o.phone||c.phone)}<br>${esc(shipTo(o))}</div>
  <table class="t"><tbody>${o.items.map(x => `<tr><td>${esc(pv(x.pid).name)}</td><td>${x.w}</td><td class="small muted">${x.alloc ? 'Batch ' + x.alloc.map(a => esc(a.no)).join(', ') : ''}</td><td class="r">× ${x.qty}</td></tr>`).join('')}</tbody></table>
  ${o.cnote ? `<div class="note gold" style="margin-top:10px">${ic('doc')}<span>${esc(o.cnote)}</span></div>` : ''}</div>`; };
const slipsModal = list => { const m = modal(`Packing slips (${list.length})`, list.map(slip).join(''), () => { toast('Sent to printer (prototype)'); }, 'Print'); m.querySelector('.box').style.maxWidth = '640px'; };
V.order = id => {
  const o = S.orders.find(x => x.id===id); if(!o) return head('Order not found');
  const c = cust(o.cust);
  const steps = ['Pending','Packed','Shipped','Delivered'], si = steps.indexOf(o.status);
  const closed = ['Cancelled','Refunded'].includes(o.status);
  return head(`Order #${o.id} ${pill(o.status, stCls(o.status))} ${o.status==='To verify' ? '' : pill(o.pay, stCls(o.pay))}`, `${o.status==='To verify' ? 'Checked out' : 'Placed'} ${fmtDT(o.date)} · ${o.method}`,
    `<button class="btn btn-o" data-act="oneslip">${ic('printer')}Packing slip</button><button class="btn btn-o" data-act="soon" data-msg="PDF invoice (Phase 2)">${ic('file')}Invoice</button>`, `<a href="#/orders">Orders</a> / #${o.id}`) +
  `<div class="grid g-side"><div class="stack">
    ${o.status==='To verify' ? verifyCard(o) : ''}
    ${o.repl ? `<div class="note gold">${ic('refresh')}<span>Free replacement for claim <b>${esc(o.claim)}</b> on order <a class="lnk" href="#/orders/${o.repl}">#${o.repl}</a>. No payment and no invoice; the packs come from the batches that expire first.</span></div>` : ''}<div class="card"><div class="hd"><h3>Items</h3></div><div class="tw"><table class="t"><thead><tr><th>Product</th><th>Pack</th><th class="r">Price</th><th class="r">Qty</th><th class="r">Total</th></tr></thead><tbody>
      ${o.items.map(x => { const p = pv(x.pid); return `<tr><td><div class="pr"><img src="${pimg(p)}" alt=""><div><b>${esc(p.name)}</b><small>${esc(x.sku||'')}${sizeOf(x)?'':' · pack size no longer on sale'}</small></div></div></td><td>${x.w}</td><td class="r num">${rs(x.price)}</td><td class="r">${x.qty}</td><td class="r num"><b>${rs(x.price*x.qty)}</b></td></tr>`; }).join('')}
    </tbody></table></div><div class="bd"><div class="tot">
      <div><span class="muted">Subtotal</span><span class="num">${rs2(o.sub)}</span></div>
      <div><span class="muted">Shipping</span><span class="num">${o.ship ? rs2(o.ship) : '<b style="color:var(--g7)">FREE</b>'}</span></div>
      ${o.disc ? `<div><span class="muted">Coupon ${esc(o.coupon||'')}</span><span class="num">− ${rs2(o.disc)}</span></div>` : ''}
      <div class="g"><span>${o.repl?'Replacement, no charge':'Total paid'}</span><span class="num">${rs2(o.total)}</span></div>${claimRefund(o) ? `<div><span class="muted">Refunded for claims</span><span class="num">− ${rs2(claimRefund(o))}</span></div>` : ''}</div></div></div>
    <div class="card"><div class="hd"><h3>Update order</h3></div><div class="bd f">
      ${o.status==='To verify' ? `<div class="note gold">${ic('wallet')}<span>Verify the payment first (above). Packing, shipping and cancelling start after that.</span></div>` : closed ? `<div class="note gold">${ic('info')}<span>This order is ${o.status.toLowerCase()}. ${o.restocked===false ? 'The items were not added back to stock (not returned).' : 'Stock for its items has been added back.'}</span></div>` : `
      <div class="f3">${field('Status', sel(FLOW.slice(si), o.status, 'id="ostatus"'), 'Status only moves forward.')}${field('Courier', sel(['', ...COURIERS, 'Other'], o.courier && !COURIERS.includes(o.courier) ? 'Other' : o.courier, 'id="ocourier"') + `<input class="in" id="oother" placeholder="Courier name" value="${o.courier && !COURIERS.includes(o.courier) ? esc(o.courier) : ''}" style="margin-top:6px;${o.courier && !COURIERS.includes(o.courier) ? '' : 'display:none'}">`)}${field('Tracking number', inp(o.tracking, 'id="otrack" placeholder="AWB / consignment no."'))}</div>
      <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" checked> Email the customer about this update ${P2}</label>
      <div style="display:flex;gap:8px;flex-wrap:wrap">${si<3?`<button class="btn btn-g" data-act="saveorder">${ic('check')}Update order</button>`:''}<span class="sp" style="flex:1"></span>
        ${si<=1 ? `<button class="btn btn-r" data-act="cancelorder">Cancel order</button>` : `<button class="btn btn-r" data-act="refundorder">Refund</button>`}</div>
      <div class="hint">${si<=1 ? 'Not shipped yet: Cancel refunds the full amount and adds the items back to stock.' : 'Already shipped: Refund sends the money back; add the items to stock only if they come back to you.'} Refunds are manual: you send the money back by UPI from your bank app, then enter its reference here.</div>`}
    </div></div>
    <div class="card"><div class="hd"><h3>Internal notes</h3><span class="muted small">Only you see these. The customer does not.</span></div><div class="bd f">
      ${o.notes.length ? o.notes.map(n => `<div class="note">${ic('pen')}<span>${esc(n.t)}<br><small class="muted">${fmtDT(n.d)}</small></span></div>`).join('') : '<div class="muted small">No notes yet.</div>'}
      ${ta('', 'id="onote" style="min-height:64px" placeholder="e.g. Customer called, wants delivery after Pongal"')}
      <div><button class="btn btn-o" data-act="addnote">${ic('plus')}Add note</button></div>
    </div></div>
    ${shipCard(o)}${claimsCard(o)}
   </div><div class="stack">
    ${o.cnote ? `<div class="card"><div class="hd"><h3>Customer note</h3><span class="muted small">Written at checkout</span></div><div class="bd"><div class="note gold">${ic('doc')}<span>${esc(o.cnote)}</span></div></div></div>` : ''}
    <div class="card"><div class="hd"><h3>Customer</h3><a class="lnk small" href="#/customers/${c.id}">View</a></div><div class="bd"><dl class="kv"><dt>Name</dt><dd>${esc(c.name)}</dd><dt>Phone</dt><dd>${esc(c.phone)}</dd><dt>Email</dt><dd>${esc(c.email)}</dd><dt>Deliver to</dt><dd>${esc(o.shipName||c.name)} · ${esc(o.phone||c.phone)}<br>${esc(shipTo(o))}<br><small class="muted">${esc(pinState(o.pin))} · given with this order</small></dd></dl>${['Pending','Packed'].includes(o.status) ? `<button class="btn btn-o btn-s" data-act="editaddr" style="margin-top:10px">${ic('edit')}Edit delivery details</button>` : ''}</div></div>
    <div class="card"><div class="hd"><h3>Payment</h3></div><div class="bd">${o.repl ? '<div class="muted small">Free replacement, no payment.</div>' : `<dl class="kv"><dt>Method</dt><dd>UPI QR to ${esc(S.pay.upiId)}</dd><dt>UPI ref (UTR)</dt><dd class="small"><span class="code">${o.txn}</span></dd><dt>Status</dt><dd>${pill(o.pay, stCls(o.pay))}</dd><dt>Verified</dt><dd>${o.status==='To verify' ? '<span class="muted">Not yet</span>' : `By you in your bank app ${ic('check')}`}</dd>${o.refund?`<dt>Refund UPI ref</dt><dd class="small"><span class="code">${o.refund.id}</span></dd><dt>Refunded on</dt><dd>${fmtDT(o.refund.d)} · ${rs2(o.refund.amount)}</dd>`:''}${S.returns.filter(r => r.order===o.id && r.refund).map(r => `<dt>Claim refund</dt><dd>${rs2(r.amount)} · ${fmtDT(r.refund.d)}<br><span class="code small">${r.refund.id}</span></dd>`).join('')}</dl>`}</div></div>
    <div class="card"><div class="hd"><h3>Timeline</h3></div><div class="bd"><ul class="tl">${o.sent ? `<li class="done"><b>UPI reference received</b><small>${fmtDT(o.sent)}</small></li>` : ''}
      ${[...steps, ...(closed?[o.status]:[])].filter(st => o.hist[st] || !closed).map(st => `<li class="${o.hist[st]?'done':''}"><b>${st==='Pending'?(o.repl?'Replacement created':'Payment verified, order placed'):st}</b><small>${o.hist[st] ? fmtDT(o.hist[st]) + (st==='Shipped'&&o.courier?` · ${esc(o.courier)} · ${esc(o.tracking)}`:'') + (closed&&st===o.status?` · ${o.restocked===false?'not added back to stock':'stock added back'}`:'') : 'Waiting'}</small></li>`).join('')}
    </ul></div></div>
   </div></div>`;
};

/* --- UPI payment check: the admin confirms the money in their own bank app --- */
const verifyCard = o => `<div class="card" style="border-color:#f5dfa8"><div class="hd"><h3>Check this payment</h3><span class="muted small">UPI reference received ${fmtDT(o.sent)}</span></div><div class="bd f">
    <dl class="kv"><dt>Amount</dt><dd><b>${rs2(o.total)}</b></dd><dt>UPI ref (UTR)</dt><dd><span class="code">${o.txn}</span></dd><dt>Paid to</dt><dd>${esc(S.pay.upiId)}</dd><dt>Payment note</dt><dd>${o.id}</dd></dl>
    <ol class="small" style="margin:0 0 0 18px;display:grid;gap:4px"><li>Open your <b>own</b> bank or UPI business app. Never trust a screenshot or a forwarded SMS: they can be faked.</li><li>Find the credit with UPI reference <b>${o.txn}</b>.</li><li>Check the amount is exactly <b>${rs2(o.total)}</b> and, if your bank app shows the payment note, that it says <b>${o.id}</b>.</li></ol>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-g" data-act="verifypay" data-id="${o.id}">${ic('check')}Money received, verify</button><button class="btn btn-r" data-act="rejectpay" data-id="${o.id}">${ic('x')}Not found / wrong amount</button></div>
    <div class="hint">Verify confirms the order (it moves to Pending), takes the stock and emails the customer. Reject asks the customer to send the right reference (${S.pay.tries} tries in all). The items stay kept for up to ${S.pay.holdH} hours while you check.</div></div></div>`;
V.verify = () => { const list = S.orders.filter(o => o.status==='To verify');
  return head('Payments to verify', 'Customers paid by UPI QR and sent their 12-digit UPI reference. Check each one in your bank app, then verify or reject it.') +
  `<div class="note gold" style="margin-bottom:16px">${ic('shield')}<span>Only trust your <b>own</b> bank or UPI business app. Screenshots and forwarded SMS can be faked. The amount must match exactly, and one UPI reference can pay only one order.</span></div>
  <div class="card">${list.length ? `<div class="tw"><table class="t"><thead><tr><th>Order</th><th>Customer</th><th>UPI ref (UTR)</th><th class="r">Amount</th><th>Sent</th><th></th></tr></thead><tbody>
  ${list.map(o => `<tr><td><a class="lnk" href="#/orders/${o.id}"><b>#${o.id}</b></a></td><td>${esc(cust(o.cust).name)}<br><small class="muted">${esc(cust(o.cust).phone)}</small></td><td><span class="code">${o.txn}</span></td><td class="r num"><b>${rs2(o.total)}</b></td><td class="muted">${fmtDT(o.sent)}${now() - o.sent > S.pay.alertH*36e5 ? `<br><small style="color:var(--red)">waiting over ${S.pay.alertH} h</small>` : ''}</td><td class="r" style="white-space:nowrap"><button class="btn btn-g btn-s" data-act="verifypay" data-id="${o.id}">${ic('check')}Verify</button> <button class="btn btn-o btn-s" data-act="rejectpay" data-id="${o.id}">Reject</button></td></tr>`).join('')}
  </tbody></table></div>` : '<div class="empty">No payments waiting. A new one appears here as soon as a customer sends a UPI reference.</div>'}</div>`; };

/* --- search across orders, products and customers --- */
V.search = q => {
  const k = (q||'').toLowerCase(), has = x => x.toLowerCase().includes(k);
  const os = S.orders.filter(o => has(o.id+' '+cust(o.cust).name+' '+cust(o.cust).phone+' '+o.tracking));
  const ps = S.products.filter(p => has(p.name+' '+p.sizes.map(s=>s.sku).join(' ')));
  const cs = S.customers.filter(c => has(c.name+' '+c.email+' '+c.phone+' '+c.city));
  return head(`Search: “${esc(q)}”`, [[os,'order'],[ps,'product'],[cs,'customer']].map(([l,w]) => `${l.length} ${w}${l.length===1?'':'s'}`).join(' · ')) +
  `<div class="stack"><div class="card"><div class="hd"><h3>Orders (${os.length})</h3></div>${orderTable(os.slice(0,10))}</div>
  <div class="card"><div class="hd"><h3>Products (${ps.length})</h3></div>${ps.slice(0,10).map(p => `<a class="row" href="#/products/${p.id}"><img class="thumb" src="${pimg(p)}" alt=""><div class="tx"><b>${esc(p.name)}</b><small>${esc(catName(p.cat))} · ${p.sizes.map(s=>s.w).join(', ')}</small></div>${pill(p.status, stCls(p.status))}</a>`).join('') || '<div class="empty">No products match.</div>'}</div>
  <div class="card"><div class="hd"><h3>Customers (${cs.length})</h3></div>${cs.slice(0,10).map(c => `<a class="row" href="#/customers/${c.id}"><div class="tx"><b>${esc(c.name)}</b><small>${esc(c.phone)} · ${esc(c.email)} · ${esc(c.city)}</small></div></a>`).join('') || '<div class="empty">No customers match.</div>'}</div></div>`;
};

/* --- customers --- */
let cq = '';
V.customers = () => {
  const list = S.customers.filter(c => !cq || (c.name+c.email+c.phone+c.city).toLowerCase().includes(cq.toLowerCase()));
  return head('Customers', `${S.customers.length} registered customers. Guest orders are listed under Orders.`, `<button class="btn btn-o" data-act="soon" data-msg="Customers CSV export">${ic('download')}Export</button>`) +
  `<div class="card"><div class="tbar"><label class="search">${ic('search')}<input id="cq" placeholder="Name, email, phone or city" value="${esc(cq)}"></label></div>
  <div class="tw"><table class="t"><thead><tr><th>Customer</th><th>Phone</th><th>City</th><th class="r">Orders</th><th class="r">Spent</th><th>Joined</th><th>Status</th></tr></thead><tbody>
  ${list.map(c => { const os = ordersOf(c.id); return `<tr class="click" data-go="#/customers/${c.id}"><td><b>${esc(c.name)}</b><br><small class="muted">${esc(c.email)}</small></td><td>${esc(c.phone)}</td><td>${esc(c.city)}</td>
    <td class="r">${os.length}</td><td class="r num">${rs(os.filter(o => !o.repl && !['Refunded','To verify'].includes(o.pay)).reduce((a,o)=>a+netOf(o),0))}</td><td class="muted">${fmtD(dOnly(c.joined))}</td><td>${pill(c.blocked?'Blocked':'Active', c.blocked?'red':'green')}</td></tr>`; }).join('')}
  </tbody></table></div></div>`;
};
V.customer = id => {
  const c = cust(id); if(!c.id) return head('Customer not found');
  const os = ordersOf(id);
  return head(esc(c.name), `Customer since ${fmtD(dOnly(c.joined))}`, '', `<a href="#/customers">Customers</a> / ${esc(c.name)}`) +
  `<div class="grid g-side"><div class="card"><div class="hd"><h3>Orders (${os.length})</h3></div>${orderTable(os)}</div><div class="stack">
    <div class="card"><div class="hd"><h3>Contact</h3></div><div class="bd"><dl class="kv"><dt>Email</dt><dd>${esc(c.email)}</dd><dt>Phone</dt><dd>${esc(c.phone)}</dd><dt>Address</dt><dd>${esc(c.addr)}<br><small class="muted">${esc(pinState(c.pin))}</small></dd></dl></div></div>
    <div class="card"><div class="hd"><h3>Account</h3></div><div class="bd">${swRow('Block this customer', 'Blocked customers cannot log in or place orders', c.blocked, `data-block="${c.id}"`)}
      <button class="btn btn-o btn-s" data-act="soon" data-msg="Password reset email sent (prototype)" style="margin-top:8px">${ic('mail')}Send password reset</button></div></div>
  </div></div>`;
};

/* --- payments --- */
V.payments = () => {
  /* each verified order has its UPI payment; a refund is its own row with the UPI reference of the money you sent back */
  const paid = S.orders.filter(o => !o.repl && o.status!=='To verify' && inMonth(o.date)), refd = [...S.orders.filter(o => o.refund && inMonth(o.refund.d)).map(o => o.refund), ...S.returns.filter(r => r.refund && inMonth(r.refund.d)).map(r => ({amount:r.amount}))];
  const net = paid.reduce((a,o)=>a+o.total,0) - refd.reduce((a,r)=>a+r.amount,0), ver = S.orders.filter(o => o.status==='To verify');
  const rows = [...S.orders.filter(o => !o.repl).map(o => ({txn:o.txn, order:o.id, cust:o.cust, amount:o.total, date:o.sent||o.date, st:o.status==='To verify'?'To verify':'Verified'})),
    ...S.orders.filter(o => o.refund).map(o => ({txn:o.refund.id, order:o.id, cust:o.cust, amount:-o.refund.amount, date:o.refund.d, st:'Refunded', note:`Sent back by UPI · paid with ${o.txn}`})),
    ...S.returns.filter(r => r.refund).map(r => { const o = S.orders.find(x => x.id===r.order); return {txn:r.refund.id, order:r.order, cust:o.cust, amount:-r.amount, date:r.refund.d, st:'Refunded', note:`Claim ${r.id}: part refund by UPI`}; }),
    ...S.rejected.map(f => ({...f, order:f.ord, st:'Rejected', gone:true}))].sort((a,b) => b.date-a.date);
  return head('Payments', `UPI QR to ${esc(S.pay.upiId)} · the money goes straight to your bank · you verify each payment in your bank app`) +
  `<div class="grid g3" style="margin-bottom:18px"><div class="card kpi"><small>Verified in Dec <span class="muted">(by order date)</span></small><b>${rs(paid.reduce((a,o)=>a+o.total,0))}</b><span class="d">${paid.length} payments · net ${rs(net)} after refunds · no gateway fees</span></div>
    <div class="card kpi"><small>Refunded in Dec <span class="muted">(by refund date)</span></small><b>${rs(refd.reduce((a,r)=>a+r.amount,0))}</b><span class="d dn">${refd.length} refunds sent by you by UPI, including claim part refunds</span></div>
    <a class="card kpi" href="#/verify"><small>To verify now</small><b>${ver.length}</b><span class="d dn">${rs(ver.reduce((a,o)=>a+o.total,0))} waiting for your bank check</span></a></div>
  <div class="card"><div class="tw"><table class="t"><thead><tr><th>UPI ref (UTR)</th><th>Order</th><th>Customer</th><th>Date</th><th class="r">Amount</th><th>Status</th></tr></thead><tbody>
  ${rows.map(r => `<tr ${!r.gone?`class="click" data-go="#/orders/${r.order}"`:''}><td><span class="code">${r.txn}</span></td><td>#${r.order}${r.gone?'<br><small class="muted">waiting for the customer</small>':''}</td><td>${esc(cust(r.cust).name)}</td><td class="muted">${fmtDT(r.date)}</td><td class="r num"><b>${r.amount<0 ? '− '+rs(-r.amount) : rs(r.amount)}</b></td><td>${pill(r.st, stCls(r.st))}${r.note?`<br><small class="muted">${esc(r.note)}</small>`:''}${r.st==='Rejected' ? `<br><button class="btn btn-o btn-s" data-act="recheck" data-utr="${r.txn}" style="margin-top:6px">${ic('refresh')}Money arrived later? Check again</button>` : ''}</td></tr>`).join('')}
  </tbody></table></div></div>
  <div class="card" style="margin-top:18px"><div class="bd"><div class="hint">Match each credit in your bank statement by its UPI reference. Refunds are sent by you from your bank app; enter the UPI reference of the refund on the order so the customer gets it by email.</div></div></div>`;
};

/* --- invoices (P2) --- */
V.invoices = () => head(`Invoices ${P2}`, 'A PDF invoice is created for every paid order (GST-ready format).', `<a class="btn btn-o" href="#/tax">${ic('percent')}Invoice &amp; GST settings</a>`) +
  `<div class="card"><div class="tw"><table class="t"><thead><tr><th>Invoice no.</th><th>Order</th><th>Customer</th><th>Date</th><th class="r">Amount</th><th></th></tr></thead><tbody>
  ${S.orders.filter(o=>o.inv).sort((a,b)=>b.inv-a.inv).map(o => `<tr><td><b>${S.tax.prefix}${String(o.inv).padStart(4,'0')}</b>${o.pay==='Refunded'?'<br><small class="muted">Refunded: credit note issued</small>':claimRefund(o)?'<br><small class="muted">Part refund for a claim: credit note issued</small>':''}</td><td><a class="lnk" href="#/orders/${o.id}">#${o.id}</a></td><td>${esc(cust(o.cust).name)}</td><td class="muted">${fmtD(o.date)}</td><td class="r num">${rs2(o.total)}</td>
    <td class="r"><button class="btn btn-o btn-s" data-act="soon" data-msg="Invoice PDF download">${ic('download')}PDF</button> <button class="btn btn-o btn-s" data-act="soon" data-msg="Invoice emailed (prototype)">${ic('mail')}Email</button></td></tr>`).join('')}
  </tbody></table></div></div>`;

/* --- combo offers: the website reads these --- */
let ofD = null;
const OF = () => ofD || (ofD = JSON.parse(JSON.stringify(MG.OFFERS)));
V.combo = () => head('Combo offers', 'Discounts on the Combo Offers page. One discount applies per order: the biggest one.', `<a class="btn btn-o" href="combo.html" target="_blank">${ic('eye')}View on website</a>`) +
  `<form id="ofform" class="stack">
   <div class="card"><div class="hd"><h3>Combo discount levels</h3><button type="button" class="btn btn-o btn-s" data-addtier>${ic('plus')}Add level</button></div>
    <div class="tw"><table class="t var"><thead><tr><th>Items in the combo</th><th>Discount (₹)</th><th></th></tr></thead><tbody>
    ${OF().tiers.map((t,i) => `<tr><td><input class="in" type="number" min="2" value="${t[0]}" data-tier="${i}|0" style="width:120px"></td><td><input class="in" type="number" min="1" value="${t[1]}" data-tier="${i}|1" style="width:120px"></td><td><button type="button" class="btn btn-r btn-s" data-rmtier="${i}" title="Remove">${ic('trash')}</button></td></tr>`).join('') || '<tr><td colspan="3" class="empty">No levels: the combo offer is switched off.</td></tr>'}
    </tbody></table></div><div class="bd f"><div class="hint">Remove all levels to switch the combo offer off.</div></div></div>
   <div class="card"><div class="hd"><h3>Cart reward</h3></div><div class="bd f"><div class="f2">${field('When the cart reaches (₹)', inp(OF().rewardMin,'type="number" min="0" data-of="rewardMin"'))}${field('Customer saves (₹)', inp(OF().rewardOff,'type="number" min="0" data-of="rewardOff"'), 'Enter 0 to switch it off.')}</div></div>
    <div class="hd"><h3>Higher reward levels</h3><button type="button" class="btn btn-o btn-s" data-addrw>${ic('plus')}Add level</button></div>
    <div class="tw"><table class="t var"><thead><tr><th>When the cart reaches (₹)</th><th>Customer saves (₹)</th><th></th></tr></thead><tbody>
    ${(OF().rewardMore||[]).map((t,i) => `<tr><td><input class="in" type="number" min="1" value="${t[0]}" data-rw="${i}|0" style="width:120px"></td><td><input class="in" type="number" min="1" value="${t[1]}" data-rw="${i}|1" style="width:120px"></td><td><button type="button" class="btn btn-r btn-s" data-rmrw="${i}" title="Remove">${ic('trash')}</button></td></tr>`).join('') || '<tr><td colspan="3" class="empty">No higher levels.</td></tr>'}
    </tbody></table></div><div class="bd f"><div class="hint">These show on the cart progress bar. The customer gets the highest level reached.</div></div></div>
  </form>` + savebar('Prototype: saved in this browser; the website prototype reads it.');
document.addEventListener('click', e => {
  const add = e.target.closest('[data-addtier]'), rm = e.target.closest('[data-rmtier]'); if(!add && !rm) return;
  if(add){ const t = OF().tiers, l = t[t.length-1]; t.push(l ? [l[0]+1, l[1]+50] : [3,100]); } else OF().tiers.splice(+rm.dataset.rmtier, 1);
  dirty = true; rerender();
});
document.addEventListener('click', e => {
  const add = e.target.closest('[data-addrw]'), rm = e.target.closest('[data-rmrw]'); if(!add && !rm) return;
  const t = OF().rewardMore || (OF().rewardMore = []);
  if(add){ const l = t[t.length-1] || [OF().rewardMin, OF().rewardOff]; t.push([l[0]+500, l[1]+50]); } else t.splice(+rm.dataset.rmrw, 1);
  dirty = true; rerender();
});
document.addEventListener('input', e => { const d = e.target.dataset||{};
  if(d.rw){ const [i,k] = d.rw.split('|'); OF().rewardMore[i][k] = +e.target.value; }
  if(d.tier){ const [i,k] = d.tier.split('|'); OF().tiers[i][k] = +e.target.value; }
  if(d.of) OF()[d.of] = +e.target.value;
});

/* --- coupons (P2) --- */
const couponState = c => !c.active ? 'Off' : c.from > ymd(TODAY) ? 'Scheduled' : c.to && c.to < ymd(TODAY) ? 'Expired' : 'Active';
/* the welcome coupon named on the website and in emails through {welcome_coupon} */
function welcomeCard(){
  const w = S.coupons.find(c => c.code===S.welcome), used = usesTok('{welcome_coupon}');
  const warn = !S.welcome ? (used.length ? `No coupon is chosen, but these texts still mention one: ${used.join(', ')}. Remove {welcome_coupon} from them.` : '')
    : !w ? `${S.welcome} no longer exists.` : couponState(w)!=='Active' ? `${S.welcome} is ${couponState(w).toLowerCase()}, but these still advertise it: ${used.join(', ') || 'nothing'}.` : '';
  return `<div class="card" style="margin-bottom:18px"><div class="bd f"><div class="f2">${field('Welcome coupon shown on the website and in emails', sel([['','None'], ...S.coupons.map(c => [c.code, `${c.code} (${couponState(c)})`])], S.welcome, 'id="welcomecp"'), 'Texts that contain {welcome_coupon} show this code: ' + (used.join(', ') || 'none') + '.')}</div>
    ${warn ? `<div class="note gold">${ic('info')}<span>${esc(warn)}</span></div>` : ''}</div></div>`;
}
V.coupons = () => head(`Coupons ${P2}`, 'Fixed or percentage discounts with dates and usage limits.', `<button class="btn btn-g" data-act="addcoupon">${ic('plus')}Create coupon</button>`) + welcomeCard() +
  `<div class="card"><div class="tw"><table class="t"><thead><tr><th>Code</th><th>Discount</th><th>Min. order</th><th>Valid</th><th>Used</th><th>Limit</th><th>Status</th><th></th></tr></thead><tbody>
  ${S.coupons.map((c,i) => { const st = couponState(c); return `<tr><td><span class="code">${c.code}</span><br><small class="muted">${esc(c.desc)}</small></td>
    <td><b>${c.type==='Percentage'?c.value+'%':rs(c.value)}</b> off</td><td>${c.min?rs(c.min):'—'}</td><td class="small">${fmtD(dOnly(c.from))} – ${c.to?fmtD(dOnly(c.to)):'no end date'}</td><td>${c.used}</td><td class="small">${c.limit}</td><td>${pill(st, stCls(st))}</td>
    <td class="r"><button class="btn btn-o btn-s" data-cpedit="${i}">${ic('edit')}Edit</button></td></tr>`; }).join('')}
  </tbody></table></div></div>`;
function couponForm(c){ return `<div class="f"><div class="f2">${field('Code', inp(c.code,'name="code" style="text-transform:uppercase"'))}${field('Description <em>(for you)</em>', inp(c.desc,'name="desc"'))}</div>
  <div class="f2">${field('Type', sel(['Percentage','Fixed amount'], c.type, 'name="type"'))}${field('Value', inp(c.value,'name="value" type="number"'))}</div>
  <div class="f2">${field('Minimum order (₹)', inp(c.min,'name="min" type="number"'))}${field('Usage limit', sel(['1 per customer','100 total','500 total','No limit'], c.limit, 'name="limit"'))}</div>
  <div class="f2">${field('Starts', inp(c.from,'name="from" type="date"'))}${field('Ends', inp(c.to,'name="to" type="date"'))}</div>${swRow('Active','',c.active,'name="active"')}</div>`; }

/* --- reviews (P2) --- */
let rtab = 'Pending';
const bought = (cid, pid) => S.orders.some(o => o.cust===cid && o.status==='Delivered' && o.items.some(x => x.pid===pid));
V.reviews = () => head(`Reviews ${P2}`, 'New reviews appear on the website only after you approve them.') +
  `<div class="card"><div class="tbar"><div class="tabs">${['Pending','Approved','Hidden','All'].map(t => `<button data-rtab="${t}" class="${rtab===t?'on':''}">${t}<span>${S.reviews.filter(r=>t==='All'||r.st===t).length}</span></button>`).join('')}</div></div>
  ${S.reviews.map((r,i) => ({r,i})).filter(({r}) => rtab==='All' || r.st===rtab).map(({r,i}) => `<div class="row" style="align-items:flex-start"><img class="thumb" src="${pimg(pv(r.pid))}" alt="">
    <div class="tx"><b>${esc(pv(r.pid).name)} <span style="color:var(--gold)">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</span></b><p style="margin:3px 0">${esc(r.text)}</p><small>${esc(cust(r.cust).name)} · ${fmtD(dOnly(r.date))} · ${bought(r.cust, r.pid) ? `<b style="color:var(--g7)">Verified buyer</b>` : 'Not a verified buyer (no delivered order of this product)'}</small></div>
    ${pill(r.st, stCls(r.st))}${r.st!=='Approved'?`<button class="btn btn-g btn-s" data-rev="${i}|Approved">Approve</button>`:''}${r.st!=='Hidden'?`<button class="btn btn-o btn-s" data-rev="${i}|Hidden">Hide</button>`:''}</div>`).join('') || '<div class="empty">No reviews here.</div>'}</div>`;

/* --- banners (P2) --- */
V.banners = () => head(`Homepage banners ${P2}`, '5 slides: slides 1–2 show three cards each, slides 3–5 are full-width offer or update banners. Each has a Shop Now / Buy Now button.', `<a class="btn btn-o" href="home.html" target="_blank">${ic('eye')}View homepage</a>`) +
  `<div class="stack">${S.banners.map((b,i) => { const st = slideState(b); return `<div class="slide"><div class="sh"><span class="n">${i+1}</span><b>${b.type==='trio'?'Three cards':'Full banner'} · ${esc(b.type==='trio'?b.cards.map(c=>c.t).join(', '):b.t)}</b>
      ${pill(st, {Live:'green', Scheduled:'blue', Expired:'grey', Hidden:'grey'}[st])}<span class="small muted">Show</span>${tg(b.on, `data-bon="${i}"`)}<button class="btn btn-o btn-s" data-bedit="${i}">${ic('edit')}Edit</button></div>
    <div class="sb">${b.type==='trio' ? `<div class="trio">${b.cards.map(c => bannerPrev(c)).join('')}</div>` : bannerPrev(b, true)}
      <div class="small muted" style="margin-top:10px;display:flex;gap:16px;flex-wrap:wrap"><span>${ic('chart')} ${b.from||b.to ? `Runs ${b.from?fmtD(dOnly(b.from)):'now'} – ${b.to?fmtD(dOnly(b.to)):'no end date'}` : 'Always on (no dates)'}</span>
      ${b.type==='full' && !b.mimg ? `<span style="color:var(--gold)">${ic('info')} No mobile image: phones will show a crop of the desktop image</span>` : ''}</div></div></div>`; }).join('')}</div>`;
/* Live / Scheduled / Expired from the optional start and end dates */
function slideState(b){ const t = ymd(TODAY); if(!b.on) return 'Hidden'; if(b.from && b.from > t) return 'Scheduled'; if(b.to && b.to < t) return 'Expired'; return 'Live'; }
const bannerPrev = (c, full) => `<div style="display:grid;grid-template-columns:${full?'minmax(0,1fr) 110px':'1fr'};gap:10px;align-items:stretch"><div class="prev" style="background:${esc(c.bg)}"><div><small>${esc(tok(c.k))}</small><h4>${esc(tok(c.t))}</h4><p>${esc(tok(c.p))}</p><span class="cta">${esc(c.cta)}</span></div><img src="${esc(c.img)}" alt=""></div>
  ${full ? `<div title="Mobile image" style="border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--sand);display:grid;place-items:center;min-height:120px">${c.mimg?`<img src="${esc(c.mimg)}" alt="" style="width:100%;height:100%;object-fit:cover">`:`<small class="muted" style="padding:8px;text-align:center">No mobile image</small>`}</div>` : ''}</div>`;
const bannerFields = (c, n='', full=false) => `<div class="f">${n?`<h4>${n}</h4>`:''}<div class="f2">${field('Small text above title', inp(c.k,'data-f="k"'))}${field('Title', inp(c.t,'data-f="t"'))}</div>${field('Text', inp(c.p,'data-f="p"'))}
  <div class="f3">${field('Button text', sel(['Shop Now','Buy Now','Order Now','Explore'], c.cta, 'data-f="cta"'))}${field('Button link', inp(c.href,'data-f="href"'))}${field('Background', `<input class="in" type="color" value="${esc(c.bg)}" data-f="bg" style="height:40px;padding:3px">`)}</div>
  ${full ? `<div class="f2">${field('Desktop image', imgPick(c.img), '1600 × 600 px')}${field('Mobile image', imgPick(c.mimg || '', c.mimg ? 'Change image' : 'Upload image'), '800 × 1000 px, portrait. Keep text inside the image away from the edges.')}</div>`
         : field('Image', imgPick(c.img), 'Square image. Cards stack on phones, so one image works for both.')}</div>`;

/* --- blog (P2) --- */
let btab = 'All';
V.blog = () => head(`Blog ${P2}`, 'The latest 3 published posts show on the homepage automatically.', `<button class="btn btn-o" data-act="blogcats">${ic('grid')}Categories</button><a class="btn btn-g" href="#/blog/new">${ic('plus')}New post</a>`) +
  `<div class="card"><div class="tbar"><div class="tabs">${['All','Published','Draft'].map(t => `<button data-btab="${t}" class="${btab===t?'on':''}">${t}<span>${S.blogs.filter(b=>t==='All'||b.status===t).length}</span></button>`).join('')}</div></div>
  <div class="tw"><table class="t"><thead><tr><th>Post</th><th>Category</th><th>Date</th><th>Status</th><th></th></tr></thead><tbody>
  ${S.blogs.filter(b => btab==='All' || b.status===btab).map(b => `<tr class="click" data-go="#/blog/${b.id}"><td><div class="pr"><img src="${b.img}" alt=""><div><b>${esc(b.title)}</b><small>${esc(b.short).slice(0,80)}…</small></div></div></td><td>${esc(b.cat)}</td><td class="muted">${fmtD(dOnly(b.date))}</td><td>${(st => pill(st, stCls(st)))(b.status==='Published' && !blogLive(b) ? 'Scheduled' : b.status)}</td><td class="r"><span class="lnk">Edit</span></td></tr>`).join('')}
  </tbody></table></div></div>`;
V.blogpost = id => {
  const isNew = id==='new';
  const b = isNew ? {id:'new', title:'', cat:S.blogCats[0], img:'', date:'2026-12-07', short:'', quote:'', points:'', body:'', status:'Draft'} : S.blogs.find(x => x.id===id);
  if(!b) return head('Post not found');
  return head(isNew ? 'New blog post' : 'Edit blog post', '', isNew ? '' : `<a class="btn btn-o" href="blog-post.html?id=${b.id}" target="_blank">${ic('eye')}Preview</a>`, `<a href="#/blog">Blog</a> / ${isNew?'New':esc(b.title)}`) +
  `<form id="bform" class="grid g-side" data-id="${b.id}"><div class="stack"><div class="card"><div class="bd f">
    ${field('Title', inp(b.title,'name="title" required'))}
    ${field('Short description <em>(shown on cards and on the homepage)</em>', ta(b.short,'name="short" style="min-height:64px"'))}
    ${field('Content', rte(b.body,'name="body"','tall'), 'Use H2 for sub-headings. You can add images inside the post.')}
    ${field('“In short” points <em>(one per line, optional)</em>', ta(b.points,'name="points"'))}
    ${field('Pull quote <em>(optional)</em>', inp(b.quote,'name="quote"'))}
  </div></div>
  <div class="card"><div class="hd"><h3>Search engine listing</h3></div><div class="bd f">${field('URL', `<div class="ig"><span>magithi.in/blog/</span>${inp(isNew?'':(b.slug||b.id),'name="slug" placeholder="made from the title"')}</div>`)}${field('Meta description', ta(b.meta ?? '','name="meta" style="min-height:60px" placeholder="Up to 160 characters. Empty = the short description is used."'))}</div></div></div>
  <div class="stack"><div class="card"><div class="hd"><h3>Publish</h3></div><div class="bd f">${field('Status', sel(['Draft','Published'], b.status, 'name="status"'))}${field('Publish date', inp(b.date,'name="date" type="date"'))}</div></div>
    <div class="card"><div class="hd"><h3>Category</h3></div><div class="bd">${sel(S.blogCats, b.cat, 'name="cat"')}</div></div>
    <div class="card"><div class="hd"><h3>Cover image</h3></div><div class="bd">${b.img?`<img src="${b.img}" alt="" style="border-radius:10px;margin-bottom:10px;aspect-ratio:16/10;object-fit:cover;width:100%">`:''}<div class="drop" data-act="pickimg">${ic('upload')} ${b.img?'Change':'Upload'} image</div></div></div></div>
  </form>` + savebar('Prototype: changes stay until you reload the page.', isNew ? '' : `<button class="btn btn-r" data-act="delblog">${ic('trash')}Delete</button>`);
};

/* --- faq (P2) --- */
let fcat = 'All';
V.faq = () => {
  const homeN = homeFaqs().length;
  return head(`FAQ ${P2}`, `FAQ page with categories. Tick “Homepage” on up to 5 questions (now ${homeN}).`, `<button class="btn btn-o" data-act="faqcats">${ic('grid')}Categories</button><button class="btn btn-g" data-act="addfaq">${ic('plus')}Add question</button>`) +
  `<div class="card"><div class="tbar"><div class="tabs">${['All',...S.faqCats].map(t => `<button data-fcat="${esc(t)}" class="${fcat===t?'on':''}">${esc(t)}<span>${S.faqs.filter(f=>t==='All'||f.c===t).length}</span></button>`).join('')}</div></div>
  ${S.faqs.filter(f => fcat==='All' || f.c===fcat).map(f => { const same = S.faqs.filter(x => x.c===f.c), k = same.indexOf(f); return `<div class="row"><button class="btn btn-o btn-s" data-fmove="${f.id}" data-d="-1" ${k===0?'disabled':''} title="Move up within ${esc(f.c)}">${ic('up')}</button><button class="btn btn-o btn-s" data-fmove="${f.id}" data-d="1" ${k===same.length-1?'disabled':''} title="Move down within ${esc(f.c)}">${ic('down')}</button><div class="tx"><b>${esc(f.q)}</b><small>${esc(f.c)} · ${esc(tok(f.a))}</small></div>
    <span class="small muted">Homepage</span>${tg(f.home, `data-fhome="${f.id}"`)}<span class="small muted">Published</span>${tg(f.on, `data-fon="${f.id}"`)}
    <button class="btn btn-o btn-s" data-fedit="${f.id}">${ic('edit')}</button><button class="btn btn-r btn-s" data-fdel="${f.id}">${ic('trash')}</button></div>`; }).join('')}</div>`;
};
/* homepage FAQs = published AND ticked; "except" leaves out the question being edited */
const homeFaqs = (except) => S.faqs.filter(f => f.home && f.on && f!==except);
function faqOk(v, self){
  if(!v.q.trim() || !v.a.trim()){ toast('Enter the question and the answer'); return false; }
  if(v.home && !v.on){ toast('Only published questions can show on the homepage'); return false; }
  if(v.home && homeFaqs(self).length>=5){ toast('Up to 5 questions can show on the homepage'); return false; }
  return true;
}
const faqForm = f => `<div class="f">${field('Category', sel(S.faqCats, f.c, 'name="c"'))}${field('Question', inp(f.q,'name="q"'))}${field('Answer', ta(f.a,'name="a"'))}${swRow('Published','',f.on,'name="on"')}${swRow('Show on homepage','Up to 5 questions',f.home,'name="home"')}</div>`;

/* --- home page sections (P2) --- */
/* how many items a home page section really has to show */
const blogLive = b => b.status==='Published' && b.date <= ymd(TODAY);
function homeWarn(h){
  const n = {products: S.products.filter(p => p.featured && p.status==='Published' && catShown(p.cat)).length, reviews: S.reviews.filter(r => r.st==='Approved').length,
    blog: S.blogs.filter(blogLive).length, faq: homeFaqs().length, cats: S.cats.filter(c => c.show).length, banners: S.banners.filter(b => slideState(b)==='Live').length,
    fssai: S.store.fssai ? 1 : 0}[h.k];
  if(n===undefined || !h.on) return '';
  if(!n) return `<small style="color:var(--red)">${h.k==='fssai' ? 'No FSSAI number in Store details' : 'Nothing to show'}: this section is hidden on the website until you add some.</small>`;
  if(h.count && n < h.count) return `<small style="color:var(--gold)">Only ${n} of ${h.count} available, so ${n} will show.</small>`;
  return `<small style="color:var(--g7)">${h.count ? `${h.count} will show (${n} available)` : `${n} ready to show`}</small>`;
}
V.homepage = () => head(`Home page ${P2}`, 'Choose which sections show on the home page, their order and their headings. The content of each section is managed on its own screen.', `<a class="btn btn-o" href="home.html" target="_blank">${ic('eye')}View home page</a>`) +
  `<div class="card">${S.home.map((h,i) => `<div class="row"><span class="grip">${ic('grip')}</span><span class="p2" style="background:var(--g1);color:var(--g8);border-color:var(--g1)">${i+1}</span>
    <div class="tx"><b>${esc(h.name)}</b><small>Heading: “${esc(h.title)}” · ${esc(h.note)}</small>${homeWarn(h)}</div>
    <button class="btn btn-o btn-s" data-hmove="${i}" data-d="-1" ${i===0?'disabled':''} title="Move up">${ic('up')}</button><button class="btn btn-o btn-s" data-hmove="${i}" data-d="1" ${i===S.home.length-1?'disabled':''} title="Move down">${ic('down')}</button>
    <span class="small muted">Show</span>${tg(h.on, `data-hon="${i}"`)}<button class="btn btn-o btn-s" data-hedit="${i}">${ic('edit')}Edit</button>${h.link?`<a class="btn btn-o btn-s" href="${h.link}">Manage</a>`:''}</div>`).join('')}</div>
  <div class="note green" style="margin-top:16px">${ic('info')}<span>Header (top strip and menu) and footer are edited under <a href="#/headerfooter">Header &amp; Footer</a>. Page title and description for Google: <a href="#/seo">SEO</a>.</span></div>`;
const homeForm = h => `<div class="f">${field('Section heading', inp(h.title,'name="title"'))}${h.count!==undefined?field('How many items to show', sel(['3','4','6','8','12'], String(h.count), 'name="count"')):''}${h.text!==undefined?field('Text', ta(h.text,'name="text"'))+field('Points <em>(one per line)</em>', ta(h.points,'name="points"')):''}${h.k==='banners'?'<div class="note">Slides are edited under Homepage banners.</div>':''}</div>`;

/* --- pages (P2 editing) --- */
V.pages = () => head(`Pages ${P2}`, 'Edit the text of the information pages. The pages themselves are part of Phase 1; editing them from Admin is Phase 2.') +
  `<div class="card"><div class="tw"><table class="t"><thead><tr><th>Page</th><th>URL</th><th>Last updated</th><th>Status</th><th></th></tr></thead><tbody>
  <tr class="click" data-go="#/homepage"><td><b>Home page</b><br><small class="muted">Sections, order and headings</small></td><td class="muted">/</td><td class="muted">7 Dec 2026</td><td>${pill('Published','green')}</td><td class="r"><span class="lnk">Edit</span></td></tr>
  ${S.pages.map(p => `<tr class="click" data-go="#/pages/${p.id}"><td><b>${esc(p.title)}</b></td><td class="muted">/${p.slug}</td><td class="muted">${fmtD(dOnly(p.updated))}</td><td>${pill(p.status, stCls(p.status))}</td><td class="r"><span class="lnk">Edit</span></td></tr>`).join('')}
  </tbody></table></div></div>`;
V.page = id => { const p = S.pages.find(x => x.id===id); if(!p) return head('Page not found');
  return head(esc(p.title), '', '', `<a href="#/pages">Pages</a> / ${esc(p.title)}`) +
  `<form id="pgform" data-id="${p.id}" class="grid g-side"><div class="card"><div class="bd f">${field('Title', inp(p.title,'name="title"'))}${field('Content', rte(p.body,'name="body"','tall'))}</div></div>
  <div class="stack"><div class="card"><div class="hd"><h3>Publish</h3></div><div class="bd">${sel(['Published','Draft'], p.status, 'name="status"')}</div></div>
  <div class="card"><div class="hd"><h3>Search engine listing</h3></div><div class="bd f">${field('URL', `<div class="ig"><span>/</span>${inp(p.slug,'name="slug"')}</div>`, 'Footer links to this page are updated if you change it.')}${field('Meta description', ta(p.meta||'','name="meta" style="min-height:60px" placeholder="Up to 160 characters"'))}</div></div></div></form>` + savebar(); };

/* --- header & footer (P2) --- */
V.headerfooter = () => head(`Header &amp; Footer ${P2}`, 'Text and links shown at the top and bottom of every page.') +
  `<form id="hfform" class="stack">
  <div class="card"><div class="hd"><h3>Top offer strip</h3><span class="muted small">Green bar above the header · 1 to 6 messages · {free_shipping} shows ${rs(S.ship.free)}, {welcome_coupon} shows ${esc(S.welcome||'nothing')}</span><button type="button" class="btn btn-o btn-s" data-act="addstrip" ${HF().header.strip.length>=6?'disabled':''}>${ic('plus')}Add message</button></div><div class="bd f">${HF().header.strip.map((s,i) => field(`Message ${i+1}`, `<div style="display:flex;gap:8px">${inp(s, `data-strip="${i}" maxlength="60"`)}<button type="button" class="btn btn-r btn-s" data-rmstrip="${i}" ${HF().header.strip.length<2?'disabled':''} title="Remove">${ic('trash')}</button></div>`)).join('')}</div></div>
  <div class="card"><div class="hd"><h3>Main menu</h3><button type="button" class="btn btn-o btn-s" data-act="addmenu">${ic('plus')}Add link</button></div>
    ${HF().header.menu.map(([l,u],i) => `<div class="row"><button type="button" class="btn btn-o btn-s" data-mmove="${i}" data-d="-1" ${i===0?'disabled':''} title="Move up">${ic('up')}</button><button type="button" class="btn btn-o btn-s" data-mmove="${i}" data-d="1" ${i===HF().header.menu.length-1?'disabled':''} title="Move down">${ic('down')}</button><div class="f2" style="flex:1">${inp(l, `data-menu="${i}|0"`)}${inp(u, `data-menu="${i}|1"`)}${linkWarn(u) ? `<small style="grid-column:1/-1">${linkWarn(u).replace(' · ','')}</small>` : ''}</div><button type="button" class="btn btn-r btn-s" data-rmmenu="${i}">${ic('trash')}</button></div>`).join('')}</div>
  <div class="card"><div class="hd"><h3>Footer</h3></div><div class="bd f">
    ${field('About text', ta(HF().footer.about, 'data-foot="about"'))}
    <div><label class="l">Contact details shown in the footer</label>
      <div class="note green">${ic('store')}<span>${esc(S.store.phone)} · ${esc(S.store.email)} · WhatsApp ${esc(S.store.wa)}<br>${esc(S.store.addr)}<br>FSSAI licence: ${S.store.fssai ? esc(S.store.fssai) : '<i>not entered yet</i>'}<br>
        <a class="lnk" href="#/store">Change in Store details</a> – one place for the whole website, emails and invoices.</span></div></div>
    <div class="f3">${field('Facebook', inp(HF().footer.fb,'data-foot="fb"'))}${field('Instagram', inp(HF().footer.ig,'data-foot="ig"'))}${field('YouTube', inp(HF().footer.yt,'data-foot="yt"'))}</div>
    ${field('Copyright line', inp(HF().footer.copy,'data-foot="copy"'))}
  </div></div>
  <div class="grid g3">${HF().footer.cols.map((c,ci) => `<div class="card"><div class="hd"><h3>Column: ${esc(c.t)}</h3><button type="button" class="btn btn-o btn-s" data-fladd="${ci}" title="Add link">${ic('plus')}</button></div>${c.links.map(([l,u],li) => `<div class="row"><div class="tx"><b>${esc(l)}</b><small>${esc(u)}${linkWarn(u)}</small></div><button type="button" class="btn btn-o btn-s" data-fledit="${ci}|${li}" title="Edit">${ic('edit')}</button><button type="button" class="btn btn-r btn-s" data-flrm="${ci}|${li}" title="Remove">${ic('trash')}</button></div>`).join('') || '<div class="empty">No links.</div>'}</div>`).join('')}</div>
  </form>` + savebar();

/* --- shipping --- */
V.shipping = () => head('Shipping', 'India-wide delivery. Charges are calculated from the total weight of the cart.') +
  `<form id="shform" class="grid g-side"><div class="stack">
    <div class="card"><div class="hd"><h3>Free shipping</h3></div><div class="bd f">${field('Free shipping when the order total is at least', `<div class="ig" style="max-width:220px"><span>₹</span>${inp(SH().free,'name="free" type="number"')}</div>`, 'Shown on the website as “Free Shipping Above ₹' + SH().free + '”. Customers see how much more to add in the cart.')}</div></div>
    <div class="card"><div class="hd"><h3>Charges by weight</h3><button type="button" class="btn btn-o btn-s" data-act="addslab">${ic('plus')}Add slab</button></div>
      <div class="tw"><table class="t var"><thead><tr><th>From (g)</th><th>To (g)</th><th>Charge (₹)</th><th></th></tr></thead><tbody>
      ${SH().slabs.map((s,i) => `<tr><td><input class="in" type="number" value="${s[0]}" data-slab="${i}|0" style="width:110px"></td><td><input class="in" type="number" value="${s[1]}" data-slab="${i}|1" style="width:110px"></td><td><input class="in" type="number" value="${s[2]}" data-slab="${i}|2" style="width:110px"></td><td><button type="button" class="btn btn-r btn-s" data-rmslab="${i}">${ic('trash')}</button></td></tr>`).join('')}
      </tbody></table></div><div class="bd f"><div class="hint">Slabs start at 0 g and follow each other: if one ends at 500 g, the next starts at 501 g. Free shipping is checked on the order amount after the coupon.</div>${field('Above the last slab, add for every extra kg', `<div class="ig" style="max-width:220px"><span>₹</span>${inp(SH().extraPerKg,'name="extra" type="number"')}</div>`)}</div></div>
    <div class="card"><div class="hd"><h3>Delivery</h3></div><div class="bd f"><div class="f2">${field('Delivery time shown to customers', inp(SH().days,'name="days" data-sh="days"'))}${field('Ship-from PIN code', inp(SH().fromPin,'name="fromPin" data-sh="fromPin" placeholder="6 digits"'))}</div>
      ${swRow('PIN code check on product page', 'Optional in the proposal; uses the delivery list below', SH().pinCheck, 'name="pinCheck" data-sh="pinCheck"')}</div></div>
    <div class="card"><div class="hd"><h3>Where we deliver ${P2}</h3></div><div class="bd f">
      ${field('Deliver to', sel([['all','All of India, except blocked PIN codes'],['list','Only the PIN codes listed below']], SH().pins.mode, 'data-sh="pins.mode"'))}
      ${field('PIN codes we deliver to <em>(used only with “Only the PIN codes listed”)</em>', ta(SH().pins.allow, 'data-sh="pins.allow" style="min-height:60px" placeholder="600040, 600017, 641"'))}
      ${field('Blocked PIN codes', ta(SH().pins.block, 'data-sh="pins.block" style="min-height:60px" placeholder="744, 737101"'), '6 digits for one PIN code, or the first 3 digits for a whole area (744 = Andaman &amp; Nicobar). Separate with commas or new lines. Checked at checkout and when you edit an order address.')}
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><input class="in" id="pintest" data-nodirty placeholder="Check a PIN code" maxlength="6" style="max-width:170px"><button type="button" class="btn btn-o" data-act="pintest">Check</button><span id="pinres" class="small"></span></div></div></div>
    <div class="card"><div class="hd"><h3>Courier booking ${P2}</h3></div><div class="bd f">
      ${field('How you book couriers', sel([['Manual','Manual: type the courier and tracking number on each order'],['Shiprocket','Shiprocket: book shipments and print labels from Orders']], SH().sr.mode, 'data-sh="sr.mode"'))}
      <div class="f2">${field('Shiprocket login email', inp(SH().sr.email, 'data-sh="sr.email" type="email"'))}${field('Shiprocket API password', '<input class="in" type="password" placeholder="Stored encrypted on the server" autocomplete="new-password">')}</div>
      <div class="f3">${field('Pickup location <em>(as in Shiprocket)</em>', inp(SH().sr.pickup, 'data-sh="sr.pickup"'))}${field('Default box (cm)', inp(SH().sr.dims, 'data-sh="sr.dims" placeholder="20 x 15 x 10"'))}${field('Packing weight (g)', inp(SH().sr.pack, 'data-sh="sr.pack" type="number"'), 'Added to the item weight')}</div>
      <div class="hint">Shiprocket moves orders to Shipped and Delivered from courier tracking. Courier charges are billed by Shiprocket to you; the customer pays only the shipping set above.</div></div></div>
  </div><div class="stack"><div class="card"><div class="hd"><h3>Example</h3></div><div class="bd" id="shipex">${shipExample()}</div></div></div></form>` + savebar();
function shipCost(g, total, sh=S.ship){ if(total >= sh.free) return 0; const sl = sh.slabs; if(!sl.length) return 0; const s = sl.find(x => g>=x[0] && g<=x[1]); if(s) return s[2]; const last = sl[sl.length-1]; return last[2] + Math.ceil(Math.max(0, g-last[1])/1000)*sh.extraPerKg; }
/* slabs must start at 0 g and follow each other with no gap or overlap; returns the first problem, or '' */
function slabError(sl){
  if(!sl.length) return 'Keep at least one weight slab';
  for(let i=0;i<sl.length;i++){ const [f,t,c] = sl[i];
    if(![f,t,c].every(Number.isFinite) || f<0 || c<0) return `Slab ${i+1}: enter numbers of 0 or more`;
    if(t <= f) return `Slab ${i+1}: “To” must be more than “From”`;
    if(i===0 && f!==0) return 'The first slab must start at 0 g';
    if(i>0 && f !== sl[i-1][1]+1) return `Slab ${i+1} must start at ${sl[i-1][1]+1} g (right after slab ${i}), with no gap or overlap`; }
  return '';
}
/* edit screens work on a copy; the copy goes live only when Save passes its checks */
let shD = null, hfD = null, invEd = {};   /* invEd: quantities typed on Inventory, kept while filtering */
const SH = () => shD || (shD = JSON.parse(JSON.stringify(S.ship)));
const HF = () => hfD || (hfD = JSON.parse(JSON.stringify({header:S.header, footer:S.footer})));
const shipExample = () => [[350,420],[900,640],[1600,780],[1200,860],[6500,700]].map(([g,t]) => `<div class="sw"><div><b>${g} g cart, ${rs(t)}</b><small>${t>=SH().free?'Above free-shipping amount':'Weight slab applies'}</small></div><b>${shipCost(g,t,SH())?rs(shipCost(g,t,SH())):'FREE'}</b></div>`).join('');

/* --- tax (P2) --- */
V.tax = () => head(`Tax &amp; GST ${P2}`, 'Invoices are GST-ready. GST filing and accounting are not part of the website.') +
  `<form id="taxform" class="grid g-side"><div class="stack"><div class="card"><div class="hd"><h3>Business</h3></div><div class="bd f">
    ${swRow('GST registered', 'Turn on when you have a GSTIN; invoices then show GST', S.tax.registered, 'name="registered"')}
    <div class="f2">${field('GSTIN', inp(S.tax.gstin,'name="gstin" placeholder="33XXXXX0000X1Z5"'))}${field('Legal business name', inp(S.tax.legal,'name="legal"'))}</div>
    <div class="f2">${field('State', sel(['Tamil Nadu','Karnataka','Kerala','Puducherry','Andhra Pradesh','Telangana'], S.tax.state, 'name="state"'), 'Same state = CGST + SGST, other states = IGST.')}${field('Invoice number prefix', inp(S.tax.prefix,'name="prefix"'))}</div>
    ${swRow('Prices include GST', 'Website prices are the final price the customer pays', S.tax.inclusive, 'name="inclusive"')}</div></div>
  <div class="card"><div class="hd"><h3>GST rate by category</h3></div><div class="tw"><table class="t var"><thead><tr><th>Category</th><th>HSN code</th><th>GST %</th></tr></thead><tbody>
    ${S.tax.rates.map((r,i) => `<tr><td>${esc(catName(r.cat))}</td><td><input class="in" value="${esc(r.hsn)}" data-hsn="${i}" placeholder="4–8 digits" style="width:110px"></td><td>${sel(['0','5','12','18'], String(r.rate), `data-rate="${i}" style="width:90px"`)}</td></tr>`).join('')}
  </tbody></table></div><div class="bd"><div class="note gold">${ic('info')}<span>Sample HSN codes and rates. Please confirm the correct HSN and GST rate for each product with your accountant.</span></div></div></div></div>
  <div class="card"><div class="hd"><h3>Invoice preview</h3><span class="muted small">changes as you edit</span></div><div class="bd small" id="invprev">${invPrev(S.tax)}</div></div></form>` + savebar();
function readTaxForm(){ const f = $('#taxform'), v = n => f.querySelector(`[name=${n}]`); const i = S.tax.rates.findIndex(r => r.cat==='health-mix');
  return {registered:v('registered').checked, gstin:v('gstin').value.trim().toUpperCase(), state:v('state').value, inclusive:v('inclusive').checked, prefix:v('prefix').value, rates:S.tax.rates.map((r,k) => ({...r, rate: +(f.querySelector(`[data-rate="${k}"]`)||{value:r.rate}).value}))}; }
/* sample line: Sathu Maavu Health Mix 500g at ₹315, shown for a buyer in the same state and in another state */
function invPrev(x){
  const price = 315, r = (x.rates.find(q => q.cat==='health-mix')||{rate:5}).rate, head = `<b>Magithi</b><br>${x.registered ? 'GSTIN ' + esc(x.gstin||'—') : 'Not GST registered'}<br><br>`;
  if(!x.registered) return head + `<b>Bill of supply</b> ${esc(x.prefix)}0001<br>Sathu Maavu Health Mix 500g × 1 — ₹315.00<br><b>Total ₹315.00</b><div class="hint">No GST is charged or shown until you turn on “GST registered”.</div>`;
  const taxable = x.inclusive ? price/(1+r/100) : price, gst = taxable*r/100, total = taxable + gst, other = x.state==='Karnataka' ? 'Tamil Nadu' : 'Karnataka';
  return head + `<b>Tax invoice</b> ${esc(x.prefix)}0001<br>Sathu Maavu Health Mix 500g × 1 · HSN ${esc((x.rates.find(q => q.cat==='health-mix')||{}).hsn||'—')}<br>Taxable value ${rs2(taxable)}<br><br>
    <b>Buyer in ${esc(x.state)}:</b> CGST ${r/2}% ${rs2(gst/2)} + SGST ${r/2}% ${rs2(gst/2)}<br><b>Buyer in ${other}:</b> IGST ${r}% ${rs2(gst)}<br><br><b>Total ${rs2(total)}</b> ${x.inclusive ? '(price includes GST)' : '(GST added on top of the price)'}`;
}

/* --- gateway --- */
V.gateway = () => head('UPI payment', 'Customers pay by scanning a UPI QR code. The money goes straight to your bank account, and you verify each payment.') +
  `<form id="gwform" class="grid g-side"><div class="stack"><div class="card"><div class="hd"><h3>Your UPI ID</h3></div><div class="bd f">
    <div class="f2">${field('UPI ID', inp(S.pay.upiId,'readonly'))}${field('Name shown in UPI apps', inp(S.pay.payee,'readonly'))}</div>
    <div class="note gold">${ic('lock')}<span>For safety these cannot be changed here. If someone got into this admin login, they could otherwise put in their own UPI ID and take your customers' money. To change them, ask your developer (it is a server setting).</span></div>
    <div class="hint">Use a business / merchant UPI ID from your bank, not a personal one.</div></div></div>
  <div class="card"><div class="hd"><h3>Timings</h3></div><div class="bd f"><div class="f3">${field('Keep items while paying', `<input class="in" type="number" name="payMin" min="10" max="120" value="${S.pay.payMin}">`, 'minutes')}${field('Remind me about unchecked payments after', `<input class="in" type="number" name="alertH" min="1" max="48" value="${S.pay.alertH}">`, 'hours')}${field('Tries to send a UPI reference', `<input class="in" type="number" name="tries" min="1" max="5" value="${S.pay.tries}">`, 'per order')}</div></div></div>
  <div class="card"><div class="hd"><h3>Payment methods</h3></div><div class="bd">
    ${swRow('UPI QR','GPay, PhonePe, Paytm, BHIM and every bank UPI app',true,'disabled')}${swRow('Cards, net banking, wallets','Need a payment gateway (Razorpay or Cashfree). Can be added later.',false,'disabled')}${swRow('Cash on delivery','Off by agreement',false,'disabled')}
  </div></div></div>
  <div class="card"><div class="hd"><h3>How it works</h3></div><div class="bd"><ol class="small" style="margin-left:18px;display:grid;gap:6px"><li>The customer scans the QR for the exact amount; the order number is in the payment note.</li><li>They enter the 12-digit UPI reference. The items are kept for them.</li><li>You find the credit in your bank app and press <b>Verify</b> under <a class="lnk" href="#/verify">Payments to verify</a>.</li><li>The order moves to Pending and the customer is emailed.</li></ol><div class="hint" style="margin-top:10px">No gateway fees. Refunds are sent by you from your bank app.</div></div></div></form>` + savebar();

/* --- notifications (P2) --- */
V.notifications = () => head(`Notifications &amp; emails ${P2}`, 'Choose which messages go out, and edit their text.') +
  `<form id="nform" class="stack"><div class="grid g2"><div class="card"><div class="hd"><h3>Email sender</h3></div><div class="bd f">
    <div class="f2">${field('From name', inp(S.notify.fromName,'data-n="fromName"'))}${field('From email', inp(S.notify.fromEmail,'data-n="fromEmail" type="email"'))}</div><div class="f2">${field('Reply-to', inp(S.notify.replyTo,'data-n="replyTo" type="email"'))}${field('Admin alerts go to', inp(S.notify.adminEmail,'data-n="adminEmail" type="email"'))}</div></div></div>
   <div class="card"><div class="hd"><h3>WhatsApp</h3></div><div class="bd f">${swRow('WhatsApp order messages','Needs a WhatsApp Business API provider (paid by you)',S.notify.waOn,'data-nb="waOn"')}${field('Provider', sel(['Not connected','Interakt','Wati','Gupshup','AiSensy'], S.notify.waProvider||'Not connected', 'data-n="waProvider"'))}</div></div></div>
  <div class="card"><div class="hd"><h3>Messages</h3></div><div class="tw"><table class="t"><thead><tr><th>Message</th><th>To</th><th>Email</th><th>WhatsApp</th><th>Admin</th><th></th></tr></thead><tbody>
  ${S.tpl.map(t => `<tr><td><b>${t.name}</b><br><small class="muted">${esc(t.subject)}</small></td><td>${t.who}</td><td>${t.who==='Customer'?tg(t.email,`data-tch="${t.k}|email"`):'—'}</td><td>${t.who==='Customer'?tg(t.wa,`data-tch="${t.k}|wa" ${S.notify.waOn?'':'disabled title="Turn on WhatsApp messages first"'}`):'—'}</td><td>${t.who==='Admin'?tg(t.admin,`data-tch="${t.k}|admin"`):'—'}</td><td class="r"><a class="btn btn-o btn-s" href="#/notifications/${t.k}">${ic('edit')}Edit text</a></td></tr>`).join('')}
  </tbody></table></div></div></form>` + savebar();
const VARS = ['{customer_name}','{order_id}','{order_total}','{amount}','{utr}','{free_shipping}','{welcome_coupon}','{courier}','{tracking_number}','{track_link}','{product_name}','{pack_size}','{stock}','{reset_link}'];
const SAMPLE = {'{amount}':'₹415.00','{utr}':'402319876543','{customer_name}':'Priya Ramesh','{order_id}':'MG10248','{order_total}':'₹865.00','{courier}':'DTDC','{tracking_number}':'7012345600','{track_link}':'magithi.in/track/MG10248','{product_name}':'Ragi Flour','{pack_size}':'500g','{stock}':'3','{reset_link}':'magithi.in/reset/…'};
const fill = s => esc(s).replace(/\{[a-z_]+\}/g, v => { const x = TOKENS.includes(v) ? tok(v) : SAMPLE[v]; return x ? `<b>${esc(x)}</b>` : v; });
V.template = k => { const t = S.tpl.find(x => x.k===k); if(!t) return head('Template not found');
  return head(`${t.name} ${P2}`, `Sent to the ${t.who.toLowerCase()}`, `<button class="btn btn-o" data-act="soon" data-msg="Test email sent to ${S.admin.email} (prototype)">${ic('mail')}Send test</button>`, `<a href="#/notifications">Notifications &amp; emails</a> / ${t.name}`) +
  `<div class="grid g2"><div class="card"><div class="bd f" id="tform" data-k="${k}">${field('Subject', inp(t.subject,'name="subject"'))}${field('Message', ta(t.body,'name="body" style="min-height:220px"'))}
    <div><label class="l">Insert a field <em>(click to add)</em></label><div class="chips">${VARS.filter(v => !VAR_ONLY[v] || VAR_ONLY[v].includes(k)).map(v => `<span class="code" data-var="${v}">${v}</span>`).join('')}</div></div></div></div>
  <div class="card"><div class="hd"><h3>Preview</h3><span class="muted small">with sample data</span></div><div class="bd"><div class="email"><div class="in-mail" id="tprev">${tplPrev(t)}</div></div></div></div></div>` + savebar(); };
const tplPrev = t => `<img src="logo.webp" alt="Magithi"><p><b>${fill(t.subject)}</b></p><p>${fill(t.body)}</p><p class="muted small">Magithi · ${esc(S.store.addr)}</p>`;

/* --- seo --- */
V.seo = () => head('SEO', 'How the website appears in Google. Product, blog and page titles are set on their own edit pages.') +
  `<form id="seoform" class="stack"><div class="card"><div class="hd"><h3>Website defaults</h3></div><div class="bd f">${field('Site title', inp(S.seo.title,'data-seo="title"'), 'Up to 60 characters.')}${field('Default meta description', ta(S.seo.desc,'style="min-height:64px" data-seo="desc"'), 'Up to 160 characters.')}
    <div class="note">${ic('search')}<span><b style="color:#1a0dab">${esc(S.seo.title)}</b><br><span style="color:#006621">magithi.in</span><br>${esc(tok(S.seo.desc))}</span></div></div></div>
  <div class="card"><div class="hd"><h3>Main pages</h3></div><div class="tw"><table class="t var"><thead><tr><th>Page</th><th>URL</th><th>Page title</th></tr></thead><tbody>
    ${S.seo.pages.map(([n,u,t],i) => `<tr><td><b>${n}</b></td><td class="muted">${u}</td><td><input class="in" value="${esc(t)}" data-seop="${i}"></td></tr>`).join('')}</tbody></table></div></div>
  <div class="card"><div class="hd"><h3>Tracking &amp; search tools ${P2}</h3></div><div class="bd f"><div class="f3">${field('Google Analytics 4 ID', inp(S.seo.ga,'placeholder="G-XXXXXXXXXX" data-seo="ga"'))}${field('Search Console verification', inp(S.seo.gsc,'placeholder="google-site-verification=…" data-seo="gsc"'))}${field('Meta Pixel ID', inp(S.seo.pixel,'placeholder="15–16 digits" data-seo="pixel"'))}</div>
    ${swRow('Sitemap.xml', 'Updated automatically when products, blogs or pages change', S.seo.sitemap, 'data-seob="sitemap"')}${swRow('Structured data', 'Product price, stock and ratings for Google results', S.seo.schema, 'data-seob="schema"')}</div></div></form>` + savebar();

/* --- store --- */
V.store = () => head('Store details', 'The one place for your contact details. The website header and footer, product pages, emails and invoices all use these.') +
  `<form class="grid g-side"><div class="card"><div class="bd f"><div class="f2">${field('Store name', inp(S.store.name,'data-st="name"'))}${field('Tag line', inp(S.store.tagline,'data-st="tagline"'))}</div>
    <div class="f3">${field('Phone', inp(S.store.phone,'data-st="phone"'))}${field('WhatsApp number', inp(S.store.wa,'data-st="wa"'))}${field('Email', inp(S.store.email,'data-st="email" type="email"'))}</div>
    ${field('Address', ta(S.store.addr,'style="min-height:64px" data-st="addr"'))}${field('Google Maps link <em>(for the map on the Contact page)</em>', inp(S.store.map,'data-st="map" placeholder="Paste the Share link from Google Maps"'), 'Open your shop in Google Maps, tap Share, copy the link and paste it here. Empty = the map shows the address above.')}<div class="f2">${field('Business hours', inp(S.store.hours,'data-st="hours"'))}${field('FSSAI licence no.', inp(S.store.fssai,'placeholder="14 digits" data-st="fssai"'), 'Shown in the footer and on every product page.')}</div>
    ${swRow('WhatsApp chat button', 'Floating button on every page', S.store.waButton, 'data-stb="waButton"')}${field('Currency', inp('Indian Rupee (₹)','disabled'))}</div></div>
  <div class="stack"><div class="card"><div class="hd"><h3>Logo</h3></div><div class="bd"><img src="logo.webp" alt="" style="max-height:80px;margin-bottom:12px"><button type="button" class="btn btn-o btn-s" data-act="pickimg">${ic('upload')}Change logo</button></div></div>
    <div class="card"><div class="hd"><h3>Browser icon</h3></div><div class="bd"><button type="button" class="btn btn-o btn-s" data-act="pickimg">${ic('upload')}Upload favicon</button><div class="hint">Square PNG, 512 × 512 px.</div></div></div></div></form>` + savebar();

/* --- account --- */
V.account = () => head('Admin account', 'There is one admin login for this store.') +
  `<div class="grid g2"><div class="card"><div class="hd"><h3>Profile</h3></div><div class="bd f">${field('Name', inp(S.admin.name,'id="pname"'))}${field('Login email', inp(S.admin.email,'type="email" id="pemail"'), 'Used to log in and for password reset.')}<div><button class="btn btn-g" data-act="saveprofile">Save profile</button></div></div></div>
  <div class="card"><div class="hd"><h3>Change password</h3></div><div class="bd f">${field('Current password','<input class="in" type="password" id="pw0" autocomplete="current-password">')}${field('New password','<input class="in" type="password" id="pw1" autocomplete="new-password">','At least 10 characters, with letters and numbers.')}${field('Confirm new password','<input class="in" type="password" id="pw2" autocomplete="new-password">')}<div><button class="btn btn-g" data-act="savepw">Change password</button></div></div></div></div>
  <div class="card" style="margin-top:18px"><div class="hd"><h3>New order alerts ${P2}</h3><button class="btn btn-o btn-s" data-act="testalert">${ic('bell')}Test alert</button></div><div class="bd">
    ${swRow('Play a sound', 'When a new paid order arrives while the admin panel is open', S.alerts.sound, 'data-alert="sound"')}
    ${swRow('Browser notification', 'Shows a pop-up even when the admin tab is in the background. The browser asks for permission once.', S.alerts.browser, 'data-alert="browser"')}
    <div class="hint">The panel checks for new orders every 30 seconds. The order also shows in the bell and in Orders.</div></div></div>
  <div class="card" style="margin-top:18px"><div class="hd"><h3>Security</h3></div><div class="bd"><div class="note green">${ic('lock')}<span>Passwords are stored hashed. After 5 wrong attempts the login is locked for 15 minutes. Only the admin can open this panel.</span></div>
    <table class="t" style="margin-top:12px"><thead><tr><th>Recent logins</th><th>Device</th><th>Location</th></tr></thead><tbody><tr><td>7 Dec 2026, 10:42 AM</td><td>Chrome on Windows</td><td>Chennai</td></tr><tr><td>6 Dec 2026, 6:15 PM</td><td>Safari on iPhone</td><td>Chennai</td></tr><tr><td>5 Dec 2026, 11:03 AM</td><td>Chrome on Windows</td><td>Chennai</td></tr></tbody></table></div></div>`;

/* --- reports (P2) --- */
let rp = 'month';
const RP = [['month','This month'],['7d','Last 7 days'],['30d','Last 30 days'],['year','This year']];
const inPeriod = d => { const back = n => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate()-n);
  return rp==='month' ? inMonth(d) : rp==='year' ? d.getFullYear()===TODAY.getFullYear() : d >= back(rp==='7d'?6:29) && d < back(-1); };
V.reports = () => {
  const inP = S.orders.filter(o => inPeriod(o.date)), ok = inP.filter(live), label = RP.find(x=>x[0]===rp)[1].toLowerCase();
  const rev = ok.reduce((a,o)=>a+netOf(o),0);
  const byP = {}; ok.forEach(o => o.items.forEach(x => { byP[x.pid] = (byP[x.pid]||0) + x.price*x.qty; }));
  const top = Object.entries(byP).sort((a,b)=>b[1]-a[1]).slice(0,6); const tmax = top[0]?.[1]||1;
  const byC = {}; ok.forEach(o => o.items.forEach(x => { const c = pv(x.pid).cat; byC[c] = (byC[c]||0) + x.price*x.qty; }));
  const cmax = Math.max(...Object.values(byC), 1);
  return head(`Reports ${P2}`, 'Sales and stock reports. Sample data.', `${sel(RP, rp, 'id="rperiod" style="width:auto"')}<button class="btn btn-o" data-act="soon" data-msg="CSV export">${ic('download')}Export CSV</button>`) +
  `<div class="grid g4"><div class="card kpi"><small>Revenue</small><b>${rs(rev)}</b><span class="d">paid orders, ${label}, after claim refunds</span></div><div class="card kpi"><small>Orders</small><b>${ok.length}</b><span class="d">${inP.length-ok.length} cancelled / refunded</span></div>
   <div class="card kpi"><small>Average order</small><b>${rs(ok.length ? rev/ok.length : 0)}</b><span class="d">free shipping from ${rs(S.ship.free)}</span></div><div class="card kpi"><small>Customers</small><b>${new Set(ok.map(o=>o.cust)).size}</b><span class="d">bought ${label}</span></div></div>
  <div class="grid g2" style="margin-top:18px"><div class="card"><div class="hd"><h3>Top products</h3><span class="muted small">item value, before shipping and coupons</span></div><div class="bd">${top.length ? '' : '<div class="empty">No paid orders in this period.</div>'}${top.map(([id,v]) => `<div class="hbar"><span>${esc(pv(id).name)}</span><i><b style="width:${v/tmax*100}%"></b></i><span class="r num">${rs(v)}</span></div>`).join('')}</div></div>
   <div class="card"><div class="hd"><h3>Sales by category</h3><span class="muted small">item value, before shipping and coupons</span></div><div class="bd">${Object.entries(byC).sort((a,b)=>b[1]-a[1]).map(([c,v]) => `<div class="hbar"><span>${esc(catName(c))}</span><i><b style="width:${v/cmax*100}%"></b></i><span class="r num">${rs(v)}</span></div>`).join('')}</div></div></div>
  ${gstReport(inP.filter(o => !o.repl), label)}<div class="card" style="margin-top:18px"><div class="hd"><h3>Stock report</h3><a class="lnk small" href="#/inventory">Open inventory</a></div><div class="bd"><dl class="kv"><dt>Pack sizes</dt><dd>${S.products.filter(p=>p.status!=='Archived').reduce((a,p)=>a+p.sizes.length,0)}</dd><dt>Low stock</dt><dd>${S.products.filter(p=>p.status!=='Archived').reduce((a,p)=>a+p.sizes.filter(s=>sellable(p.id,s)>0&&sellable(p.id,s)<=S.lowAt).length,0)}</dd><dt>Sold out</dt><dd>${S.products.filter(p=>p.status!=='Archived').reduce((a,p)=>a+p.sizes.filter(s=>sellable(p.id,s)<=0).length,0)}</dd></dl></div></div>`;
};

/* ==================== Phase 2 operations (client requests, Dec 2026) ==================== */
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate()+n);
/* state (place of supply) from the first digits of the PIN code */
/* sample mapping by PIN prefix; the live site stores the state the customer picks at checkout (needed for border PINs) */
const PIN_STATES = [[110,110,'Delhi'],[121,136,'Haryana'],[140,160,'Punjab'],[171,177,'Himachal Pradesh'],[180,194,'Jammu & Kashmir'],[201,285,'Uttar Pradesh'],[244,263,'Uttarakhand'],[301,345,'Rajasthan'],[360,396,'Gujarat'],[400,445,'Maharashtra'],[403,403,'Goa'],[450,488,'Madhya Pradesh'],[490,497,'Chhattisgarh'],
  [500,509,'Telangana'],[510,535,'Andhra Pradesh'],[560,591,'Karnataka'],[600,643,'Tamil Nadu'],[670,695,'Kerala'],[700,743,'West Bengal'],[744,744,'Andaman & Nicobar'],[751,770,'Odisha'],[781,788,'Assam'],[800,855,'Bihar'],[814,835,'Jharkhand']];
const pinState = pin => { const p = String(pin||''), n = +p.slice(0,3), q = +p;
  if(/^60500\d|^60501[0-4]|^6096\d\d|^533464|^673310/.test(p)) return 'Puducherry';
  const hit = PIN_STATES.filter(([a,b]) => n>=a && n<=b).sort((x,y) => (x[1]-x[0]) - (y[1]-y[0]))[0]; return hit ? hit[2] : `Other (PIN ${p.slice(0,3)}…)`; };
/* every order keeps its own delivery name, phone, address and PIN (editable until a shipment is booked) */
S.orders.forEach(o => { const c = cust(o.cust); o.addr = String(o.addr||'').replace(/ - \d{6}$/, ''); o.pin = c.pin; o.phone = c.phone; o.shipName = c.name; });
const shipTo = o => `${o.addr}${o.pin ? ' - ' + o.pin : ''}`;
const curOrder = () => S.orders.find(x => x.id===decodeURIComponent(location.hash.split('/')[2]||''));

/* ---- batches & expiry: the packs of a pack size are split into batches; s.stock is always the sum of its batches ---- */
S.bseq = 1; S.batches = [];
const lifeDays = p => { const m = /(\d+)\s*(day|month|year)/i.exec(p.life||''); return m ? +m[1] * ({day:1, month:30, year:365})[m[2].toLowerCase()] : 180; };
const newBatch = (pid, sku, no, mfg, exp, qty) => { const b = {id:S.bseq++, pid, sku, no, mfg, exp, qty}; S.batches.push(b); return b; };
{ const bno = (d, k) => 'MG' + ymd(d).slice(2).replace(/-/g,'') + 'ABCD'[k%4], special = [12, -3, 25];
  S.products.forEach((p,i) => p.sizes.forEach((s,k) => { if(s.stock<=0) return;
    const life = lifeDays(p), nm = addDays(TODAY, -(8 + (i*3+k)%15));
    if(s.stock >= 6){ const old = Math.max(1, Math.floor(s.stock/3)); let oe = addDays(TODAY, 45 + (i*7+k)%40);
      if(k===0 && i>0 && special.length) oe = addDays(TODAY, special.shift());
      const om = addDays(oe, -life); newBatch(p.id, s.sku, bno(om,k), ymd(om), ymd(oe), old); newBatch(p.id, s.sku, bno(nm,k), ymd(nm), ymd(addDays(nm, life)), s.stock - old); }
    else newBatch(p.id, s.sku, bno(nm,k), ymd(nm), ymd(addDays(nm, life)), s.stock); })); }
const isExp = b => !!b.exp && b.exp < ymd(TODAY);
const daysLeft = b => b.exp ? Math.round((dOnly(b.exp) - TODAY)/864e5) : null;
const lotsOf = (pid, sku) => S.batches.filter(b => b.pid===pid && b.sku===sku && b.qty>0).sort((a,b) => (a.exp||'9999').localeCompare(b.exp||'9999'));
const expiredQty = (pid, sku) => lotsOf(pid, sku).filter(isExp).reduce((a,b) => a+b.qty, 0);
const sellable = (pid, s) => s.stock - expiredQty(pid, s.sku);
/* FEFO: take from the batch that expires first; orders never take expired packs */
function stockOut(pid, s, qty, skipExpired=true){ const alloc = []; let left = qty;
  for(const b of lotsOf(pid, s.sku)){ if(!left) break; if(skipExpired && isExp(b)) continue; const n = Math.min(b.qty, left); b.qty -= n; left -= n; alloc.push({b:b.id, no:b.no, qty:n}); }
  s.stock -= (qty - left); return {alloc, short:left}; }
/* back into stock: to the same batches the order took, else to the newest batch */
function stockIn(pid, s, qty, alloc){ let left = qty;
  (alloc||[]).forEach(a => { const b = S.batches.find(x => x.id===a.b); if(b && left){ const n = Math.min(a.qty, left); b.qty += n; left -= n; } });
  if(left){ const b = S.batches.filter(b => b.pid===pid && b.sku===s.sku && !isExp(b)).sort((a,b) => (b.exp||'').localeCompare(a.exp||''))[0];
    if(b) b.qty += left; else newBatch(pid, s.sku, 'NO-BATCH', '', '', left); }
  s.stock += qty; }
const renameSku = (pid, from, to) => { S.batches.forEach(b => { if(b.pid===pid && b.sku===from) b.sku = to; }); S.carts.forEach(c => c.items.forEach(x => { if(x.pid===pid && x.sku===from) x.sku = to; })); };
/* orders not yet shipped: the batch to pick */
S.orders.filter(o => ['Pending','Packed'].includes(o.status)).forEach(o => o.items.forEach(x => { const l = lotsOf(x.pid, x.sku).filter(b => !isExp(b)); if(l[0]) x.alloc = [{b:l[0].id, no:l[0].no, qty:x.qty}]; }));
const lotNote = (pid, s) => { const l = lotsOf(pid, s.sku), nx = l.find(b => !isExp(b) && b.exp), ex = l.filter(isExp).reduce((a,b) => a+b.qty, 0);
  return (nx ? `<br><small>Next expiry ${fmtD(dOnly(nx.exp))}${daysLeft(nx)<=30 ? ` <b style="color:var(--gold)">(${daysLeft(nx)} days)</b>` : ''}</small>` : '') + (ex ? `<br><small style="color:var(--red)">${ex} expired, not sold</small>` : ''); };
const BST = {Good:'green', 'Expiring soon':'gold', Expired:'red', 'No expiry date':'gold'};
const bState = b => !b.exp ? 'No expiry date' : isExp(b) ? 'Expired' : daysLeft(b) <= 30 ? 'Expiring soon' : 'Good';
const liveLots = () => S.batches.filter(b => b.qty>0 && prod(b.pid) && sizeOf(b));
let bt = {tab:'All', q:''};
V.batches = () => {
  const rows = liveLots(), cnt = k => rows.filter(b => k==='All' || bState(b)===k).length;
  const list = rows.filter(b => (bt.tab==='All' || bState(b)===bt.tab) && (!bt.q || (pv(b.pid).name+' '+b.sku+' '+b.no).toLowerCase().includes(bt.q.toLowerCase()))).sort((a,b) => (a.exp||'9999').localeCompare(b.exp||'9999'));
  const expQ = rows.filter(isExp).reduce((a,b) => a+b.qty, 0);
  return head(`Batches &amp; expiry ${P2}`, 'Every stock entry has a batch number and an expiry date. Orders take the batch that expires first (FEFO). Expired packs are never sold.', `<a class="btn btn-o" href="#/inventory">${ic('layers')}Inventory</a><button class="btn btn-g" data-act="receive">${ic('plus')}Receive stock</button>`) +
  `<div class="grid g3" style="margin-bottom:18px"><div class="card kpi"><small>Batches in stock</small><b>${rows.length}</b><span class="d">${rows.reduce((a,b)=>a+b.qty,0)} packs</span></div>
    <div class="card kpi"><small>Expiring in 30 days</small><b>${cnt('Expiring soon')}</b><span class="d dn">sell these first</span></div>
    <div class="card kpi"><small>Expired</small><b>${expQ}</b><span class="d dn">packs in ${cnt('Expired')} batch${cnt('Expired')===1?'':'es'}: not sold, write them off</span></div></div>
  <div class="card"><div class="tbar"><div class="tabs">${['All','Expiring soon','Expired','No expiry date'].map(t => `<button data-bt="${t}" class="${bt.tab===t?'on':''}">${t}<span>${cnt(t)}</span></button>`).join('')}</div><span class="sp"></span>
    <label class="search">${ic('search')}<input id="bq" placeholder="Product, SKU or batch" value="${esc(bt.q)}"></label></div>
  <div class="tw"><table class="t"><thead><tr><th>Product</th><th>Batch</th><th>Made on</th><th>Expires</th><th class="r">Packs</th><th>Status</th><th></th></tr></thead><tbody>
  ${list.map(b => { const p = pv(b.pid), s = sizeOf(b), d = daysLeft(b), st = bState(b); return `<tr><td><div class="pr"><img src="${pimg(p)}" alt=""><div><b>${esc(p.name)}</b><small>${esc(s.w)} · ${esc(b.sku)}${p.status==='Archived'?' · archived':''}</small></div></div></td>
    <td><span class="code">${esc(b.no)}</span></td><td class="muted">${b.mfg ? fmtD(dOnly(b.mfg)) : '—'}</td><td>${b.exp ? fmtD(dOnly(b.exp)) + `<br><small class="muted">${d<0 ? `${-d} day${d===-1?'':'s'} ago` : d===0 ? 'today' : `in ${d} day${d===1?'':'s'}`}</small>` : '<small class="muted">not recorded</small>'}</td>
    <td class="r"><b>${b.qty}</b></td><td>${pill(st, BST[st])}</td><td class="r"><button class="btn btn-o btn-s" data-wo="${b.id}">Write off</button></td></tr>`; }).join('') || '<tr><td colspan="7" class="empty">Nothing here.</td></tr>'}
  </tbody></table></div></div>
  <div class="note green" style="margin-top:16px">${ic('info')}<span>The website sells only packs that have not expired. A cancelled or refunded order puts its packs back into the batch they came from. Opening stock of a new pack size is recorded as batch OPENING, with the expiry worked out from the product's shelf life.</span></div>`;
};
function receiveModal(pre){
  const opts = S.products.filter(p => p.status!=='Archived').flatMap(p => p.sizes.map(s => [p.id+'|'+s.sku, `${p.name} · ${s.w} (${s.sku})`]));
  modal('Receive stock', `<div class="f">${field('Product and pack size', sel(opts, pre||opts[0][0], 'name="ps"'))}
    <div class="f2">${field('Batch number', inp('', 'name="no" placeholder="As printed on the pack" style="text-transform:uppercase"'))}${field('Packs received', inp('', 'name="qty" type="number" min="1"'))}</div>
    <div class="f2">${field('Made / packed on', inp(ymd(TODAY), 'name="mfg" type="date"'))}${field('Best before / expiry', inp('', 'name="exp" type="date"'), 'Empty = packed date + the shelf life of the product')}</div></div>`, m => {
    const v = n => m.querySelector(`[name=${n}]`).value.trim(), [pid, sku] = v('ps').split('|'), p = prod(pid), s = p.sizes.find(x => x.sku===sku);
    const no = v('no').toUpperCase(), qty = +v('qty'), mfg = v('mfg'), exp = v('exp') || (mfg ? ymd(addDays(dOnly(mfg), lifeDays(p))) : '');
    const bad = !/^[A-Z0-9][A-Z0-9\/-]{1,19}$/.test(no) ? 'Batch number: 2 to 20 letters, numbers, - or /'
      : S.batches.some(b => b.pid===pid && b.sku===sku && b.no===no) ? `Batch ${no} of this pack size is already in stock. Check the number on the pack.`
      : !Number.isInteger(qty) || qty < 1 || qty > 100000 ? 'Packs received: a whole number of 1 or more'
      : !mfg ? 'Choose the packed date' : mfg > ymd(TODAY) ? 'The packed date cannot be in the future'
      : exp <= mfg ? 'Expiry must be after the packed date' : exp < ymd(TODAY) ? 'This batch has already expired. Do not add it to stock.' : '';
    if(bad){ toast(bad); return false; }
    S.stockLog.unshift({d:now(), pid, w:s.w, from:s.stock, to:s.stock+qty, reason:`New stock received (batch ${no})`});
    newBatch(pid, sku, no, mfg, exp, qty); s.stock += qty; invEd = {};
    const d = Math.round((dOnly(exp) - TODAY)/864e5);
    toast(`${qty} packs added to ${p.name} ${s.w}, batch ${no}` + (d <= 30 ? ` · note: it expires in ${d} day${d===1?'':'s'}` : '')); rerender(); }, 'Add to stock');
}
function writeOff(id){
  const b = S.batches.find(x => x.id===id), p = pv(b.pid), s = sizeOf(b);
  modal(`Write off batch ${esc(b.no)}`, `<p>${esc(p.name)} ${esc(s.w)} · ${b.qty} in stock · ${b.exp ? (isExp(b) ? 'expired ' : 'expires ') + fmtD(dOnly(b.exp)) : 'no expiry date'}</p>
    <div class="f2" style="margin-top:12px">${field('Packs to remove', inp(b.qty, 'name="n" type="number" min="1"'))}${field('Reason', sel(['Expired','Damaged','Quality issue'], isExp(b) ? 'Expired' : 'Damaged', 'name="why"'))}</div><div class="hint">The packs leave stock and the change is logged under Inventory.</div>`, m => {
    const n = +m.querySelector('[name=n]').value, why = m.querySelector('[name=why]').value;
    if(!Number.isInteger(n) || n < 1 || n > b.qty){ toast(`Enter a number from 1 to ${b.qty}`); return false; }
    if(why==='Expired' && !isExp(b)){ toast(b.exp ? `Batch ${b.no} expires on ${fmtD(dOnly(b.exp))}, it has not expired yet. Choose Damaged or Quality issue.` : 'This batch has no expiry date. Choose Damaged or Quality issue.'); return false; }
    S.stockLog.unshift({d:now(), pid:b.pid, w:s.w, from:s.stock, to:s.stock-n, reason:`Written off: ${why.toLowerCase()} (batch ${b.no})`}); b.qty -= n; s.stock -= n;
    toast(`${n} pack${n===1?'':'s'} written off`); rerender(); }, 'Write off');
}

/* ---- delivery PIN codes ---- */
const pinList = s => String(s||'').split(/[\s,]+/).filter(Boolean);
const pinListErr = (s, name) => { const bad = pinList(s).find(x => !/^[1-9]\d{2}(\d{3})?$/.test(x)); return bad ? `${name}: “${bad}” is not a PIN code. Use 6 digits (600040), or the first 3 digits for a whole area (600).` : ''; };
function pinOk(pin, P=S.ship.pins){ pin = String(pin||'').trim(); if(!/^[1-9]\d{5}$/.test(pin)) return {ok:false, why:'it is not a 6-digit PIN code'};
  const hit = l => pinList(l).find(x => pin.startsWith(x)), b = hit(P.block);
  if(b) return {ok:false, why: b.length===6 ? 'it is on the blocked list' : `PIN codes starting ${b} are blocked`};
  if(P.mode==='list' && !hit(P.allow)) return {ok:false, why:'it is not in the list of PIN codes you deliver to'};
  return {ok:true, why: P.mode==='list' ? 'it is in your delivery list' : 'you deliver all over India'}; }

/* ---- courier booking (Shiprocket) ---- */
const RATES = [['Delhivery',45,30,'3–5 days'],['DTDC',50,28,'3–4 days'],['Xpressbees',42,34,'4–6 days'],['Ekart',48,26,'4–5 days']];
const rateFor = (g, pin) => RATES.map(([c,base,per,eta]) => ({c, eta, cost: base + Math.max(0, Math.ceil(g/500)-1)*per + (pinState(pin)===pinState(S.ship.fromPin) ? 0 : 15)})).sort((a,b) => a.cost-b.cost);
const pickupDay = () => { let d = addDays(TODAY, 1); if(d.getDay()===0) d = addDays(d, 1); return ymd(d); };
const shipBlock = o => o.status!=='Packed' ? `#${o.id} is ${o.status}, not Packed` : o.shipment ? `#${o.id} already has a shipment` : !pinOk(o.pin).ok ? `#${o.id}: no delivery to PIN ${o.pin}` : '';
function bookShip(o, g, dims, r){ const awb = String(19041000000 + Math.floor(Math.random()*8e8));
  o.shipment = {awb, courier:r.c, cost:r.cost, g, dims, d:now(), pickup:pickupDay()}; o.courier = r.c; o.tracking = awb;
  o.notes.push({t:`Shipment booked on Shiprocket: ${r.c}, AWB ${awb}, charge ${rs(r.cost)}, pickup ${fmtD(dOnly(o.shipment.pickup))}.`, d:now()}); }
function shipModal(o){
  if(S.ship.sr.mode!=='Shiprocket') return toast('Turn on Shiprocket under Settings › Shipping first');
  const err = shipBlock(o); if(err) return toast(err);
  const g = orderGrams(o) + S.ship.sr.pack, rates = rateFor(g, o.pin);
  modal(`Create shipment · #${o.id}`, `<div class="f"><div class="f2">${field('Weight with packing (g)', inp(g, 'name="g" type="number"'), `Items ${orderGrams(o)} g + packing ${S.ship.sr.pack} g`)}${field('Box size (cm)', inp(S.ship.sr.dims, 'name="dims"'))}</div>
    <div><label class="l">Courier</label>${rates.map((r,i) => `<label class="sw" style="cursor:pointer"><span><input type="radio" name="cr" value="${r.c}" ${i===0?'checked':''}> <b>${r.c}</b> <small class="muted">${r.eta}${i===0?' · cheapest':''}</small></span><b>${rs(r.cost)}</b></label>`).join('')}</div>
    <div class="note">${ic('truck')}<span>Pickup from ${esc(S.ship.sr.pickup)} (PIN ${esc(S.ship.fromPin)}) to ${esc(o.shipName)}, PIN ${esc(o.pin)}, ${esc(pinState(o.pin))}. Sample rates; Shiprocket shows the live rates. Prepaid only, no cash on delivery.</span></div></div>`, m => {
    const g2 = +m.querySelector('[name=g]').value, dims = m.querySelector('[name=dims]').value.trim(), c = m.querySelector('[name=cr]:checked').value;
    if(!Number.isInteger(g2) || g2 < 50 || g2 > 30000){ toast('Weight: 50 to 30000 g'); return false; }
    if(!/^\d+\s*[x×]\s*\d+\s*[x×]\s*\d+$/i.test(dims)){ toast('Box size: three numbers in cm, e.g. 20 x 15 x 10'); return false; }
    bookShip(o, g2, dims, rateFor(g2, o.pin).find(r => r.c===c)); toast(`Shipment booked with ${c} · AWB ${o.shipment.awb}`); route(); }, 'Book shipment');
}
const labelHtml = o => { const sh = o.shipment; return `<div style="border:2px solid #222;border-radius:6px;padding:12px;margin-bottom:12px;font-size:13px;background:#fff;color:#222">
  <div style="display:flex;justify-content:space-between"><b>${esc(sh.courier)}</b><b>PREPAID · no cash to collect</b></div>
  <div style="height:46px;margin:8px 0;background:repeating-linear-gradient(90deg,#222 0 2px,#fff 2px 4px,#222 4px 5px,#fff 5px 8px)"></div>
  <div style="text-align:center;font-family:monospace;font-size:15px;letter-spacing:2px">${sh.awb}</div><hr style="border:0;border-top:1px dashed #999;margin:8px 0">
  <b>To:</b> ${esc(o.shipName)} · ${esc(o.phone)}<br>${esc(shipTo(o))}<hr style="border:0;border-top:1px dashed #999;margin:8px 0">
  <b>From:</b> ${esc(S.store.name)}, ${esc(S.ship.sr.pickup)}, PIN ${esc(S.ship.fromPin)} · ${esc(S.store.phone)}<br><small>Order #${o.id} · ${sh.g} g · ${esc(sh.dims)} cm</small></div>`; };
const manifestHtml = list => { const by = {}; list.forEach(o => (by[o.shipment.courier] = by[o.shipment.courier] || []).push(o));
  return Object.entries(by).map(([c,os]) => `<h4 style="margin:12px 0 6px">${esc(c)} · ${os.length} parcel${os.length===1?'':'s'}</h4><table class="t"><thead><tr><th>Order</th><th>AWB</th><th>Customer</th><th>PIN</th><th class="r">Weight</th></tr></thead><tbody>${os.map(o => `<tr><td>#${o.id}</td><td><span class="code">${o.shipment.awb}</span></td><td>${esc(o.shipName)}</td><td>${esc(o.pin)}</td><td class="r">${o.shipment.g} g</td></tr>`).join('')}</tbody></table>`).join('') + '<div class="hint">Print one manifest per courier. The pickup person signs it.</div>'; };
function shipCard(o){
  const sh = o.shipment;
  if(!sh && !['Pending','Packed'].includes(o.status)) return '';
  return `<div class="card"><div class="hd"><h3>Shipment ${P2}</h3><span class="muted small">${S.ship.sr.mode==='Shiprocket' ? 'Shiprocket' : 'Manual booking'}</span></div><div class="bd f">` + (sh ?
    `<dl class="kv"><dt>Courier</dt><dd>${esc(sh.courier)}</dd><dt>AWB</dt><dd><span class="code">${sh.awb}</span></dd><dt>Charge</dt><dd>${rs(sh.cost)} <small class="muted">(paid by you to Shiprocket)</small></dd><dt>Parcel</dt><dd>${sh.g} g · ${esc(sh.dims)} cm</dd><dt>Pickup</dt><dd>${fmtD(dOnly(sh.pickup))}</dd></dl>
     <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-o" data-act="label">${ic('printer')}Print label</button>${o.status==='Packed' ? `<button class="btn btn-r" data-act="cancelship">Cancel shipment</button>` : ''}</div>
     <div class="hint">Shiprocket moves the order to Shipped when the courier picks it up, and to Delivered from tracking; the customer gets the tracking email.</div>`
    : o.status==='Pending' ? '<div class="muted small">Mark the order Packed first, then book the shipment.</div>'
    : S.ship.sr.mode!=='Shiprocket' ? `<div class="note">${ic('info')}<span>Courier booking is manual: book the courier, then type the courier and tracking number above. To book from here and print labels, turn on Shiprocket under <a class="lnk" href="#/shipping">Shipping</a>.</span></div>`
    : `<div><button class="btn btn-g" data-act="createship">${ic('truck')}Create shipment</button></div><div class="hint">Books a courier on Shiprocket, gets the AWB number and schedules the pickup.</div>`) + '</div></div>';
}
function editAddr(o){
  if(!['Pending','Packed'].includes(o.status)) return toast('The order has left the shop; the address cannot be changed now');
  if(o.shipment) return toast(`A shipment is booked (AWB ${o.shipment.awb}) and its label has the old address. Cancel the shipment first.`);
  modal('Edit delivery details', `<div class="f"><div class="f2">${field('Name', inp(o.shipName, 'name="n"'))}${field('Phone', inp(o.phone, 'name="ph" placeholder="10-digit mobile"'))}</div>
    ${field('Address', ta(o.addr, 'name="a" style="min-height:64px"'))}${field('PIN code', inp(o.pin, 'name="pin" maxlength="6" style="max-width:160px"'), 'The state is taken from the PIN code. The shipping charge the customer paid does not change.')}</div>`, m => {
    const v = n => m.querySelector(`[name=${n}]`).value.trim(), ph = v('ph').replace(/[\s-]/g,'').replace(/^(\+91|91|0)(?=\d{10}$)/, ''), x = {shipName:v('n'), phone:ph, addr:v('a'), pin:v('pin')};
    const pk = pinOk(x.pin);
    const bad = !x.shipName ? 'Enter the name' : !/^[6-9]\d{9}$/.test(ph) ? 'Phone: a 10-digit Indian mobile number' : x.addr.length < 10 ? 'Enter the full address (house, street, area, city)'
      : !/^[1-9]\d{5}$/.test(x.pin) ? 'PIN code has 6 digits' : !pk.ok ? `We do not deliver to PIN ${x.pin}: ${pk.why}. Check Settings › Shipping.` : '';
    if(bad){ toast(bad); return false; }
    const ch = [['name','shipName'],['phone','phone'],['address','addr'],['PIN','pin']].filter(([,k]) => x[k]!==o[k]);
    if(!ch.length){ toast('No changes'); return false; }
    const st0 = pinState(o.pin), st1 = pinState(x.pin);
    o.notes.push({t:`Delivery details changed (${ch.map(([l]) => l).join(', ')}). Before: ${o.shipName}, ${o.phone}, ${shipTo(o)}.`, d:now()}); Object.assign(o, x);
    const kind = st => st===S.tax.state ? 'CGST + SGST' : 'IGST';
    toast(st0===st1 ? 'Delivery details saved' : S.tax.registered && kind(st0)!==kind(st1) ? `Saved. The delivery state changed from ${st0} to ${st1}, so the invoice is re-issued with ${kind(st1)}.` : `Saved. Delivery state is now ${st1}; the invoice shows the new place of supply.`); route(); }, 'Save');
}

/* ---- returns & damage claims ---- */
S.returnDays = 7; S.rseq = 1001; S.returns = [];
const CLAIM_REASONS = ['Damaged in transit','Wrong item sent','Missing item','Expired or quality issue'];
const claimRefund = o => S.returns.filter(r => r.order===o.id && r.refund).reduce((a,r) => a + r.amount, 0);
const netOf = o => o.total - claimRefund(o);   /* what the shop keeps from an order after claim refunds */
/* what the customer really paid for some lines of an order: the coupon discount is shared over the items */
const paidVal = (o, items) => Math.round(items.reduce((a,x) => a + x.price*x.qty, 0) * (o.sub ? (o.sub - o.disc)/o.sub : 1) * 100)/100;
/* value of free replacements sent for an order's claims (a cancelled replacement does not count) */
const replValue = o => S.returns.filter(r => r.order===o.id && r.res==='replace' && r.st==='Approved').reduce((a,r) => a + paidVal(o, r.items), 0);
const refundable = o => Math.max(0, Math.round((netOf(o) - replValue(o))*100)/100);
const inWindow = o => o.status==='Delivered' && !!o.hist.Delivered && (now() - o.hist.Delivered) <= S.returnDays*864e5;
const claimedQty = (o, sku) => S.returns.filter(r => r.order===o.id && r.st!=='Rejected').reduce((a,r) => a + r.items.filter(x => x.sku===sku).reduce((b,x) => b + x.qty, 0), 0);
const retState = r => r.st==='Approved' ? (r.res==='refund' ? 'Refunded' : 'Replacement sent') : r.st;
const RST = {Requested:'gold', Refunded:'green', 'Replacement sent':'green', Rejected:'grey'};
{ const del = S.orders.filter(o => o.status==='Delivered' && o.hist.Delivered).sort((a,b) => b.hist.Delivered - a.hist.Delivered);
  const mid = d => new Date(+d + Math.min(3*36e5, Math.max(6e4, (CLOCK0 - d)/2)));
  const mk = (o, why, note, photos, st, more={}) => { const x = o.items[0]; const r = {id:'RT'+(S.rseq++), order:o.id, items:[{pid:x.pid, sku:x.sku, w:x.w, price:x.price, qty:1}], reason:why, note, photos, d:mid(o.hist.Delivered), st, ...more}; S.returns.push(r); return r; };
  if(del[0]) mk(del[0], 'Damaged in transit', 'The pouch was torn when the parcel arrived and half the powder had spilled.', 2, 'Requested');
  if(del[1]){ const r = mk(del[1], 'Missing item', 'This item was not in the box.', 1, 'Approved', {res:'refund'}); r.amount = paidVal(del[1], r.items); r.refund = {id:uref(777), d:new Date((+r.d + +CLOCK0)/2)}; del[1].pay = 'Partly refunded'; }
  if(del[2]) mk(del[2], 'Expired or quality issue', 'Tastes different from last time.', 0, 'Rejected', {why:'Within its shelf life and no defect seen; taste preference is not covered.'}); }
let rt = 'Requested';
V.returns = () => {
  const inTab = r => rt==='All' || (rt==='Requested' ? r.st==='Requested' : r.st!=='Requested');
  const list = S.returns.filter(inTab).sort((a,b) => b.d - a.d);
  const ref = S.returns.filter(r => r.refund && inMonth(r.refund.d)).reduce((a,r) => a + r.amount, 0);
  return head(`Returns &amp; claims ${P2}`, `Food is not returned for a change of mind. Within ${S.returnDays} days of delivery, customers can claim for damaged, wrong, missing or expired items, with photos.`, `<button class="btn btn-o" data-act="retsettings">${ic('clock')}Claim window: ${S.returnDays} days</button><button class="btn btn-g" data-act="logclaim">${ic('plus')}Log a claim</button>`) +
  `<div class="grid g3" style="margin-bottom:18px"><div class="card kpi"><small>Waiting for a decision</small><b>${S.returns.filter(r => r.st==='Requested').length}</b><span class="d dn">reply within 2 working days</span></div>
    <div class="card kpi"><small>Refunded for claims in Dec</small><b>${rs(ref)}</b><span class="d">part refunds, the order stays Delivered</span></div>
    <div class="card kpi"><small>Replacements sent</small><b>${S.returns.filter(r => r.res==='replace').length}</b><span class="d">free, no invoice</span></div></div>
  <div class="card"><div class="tbar"><div class="tabs">${['Requested','Resolved','All'].map(t => `<button data-rt="${t}" class="${rt===t?'on':''}">${t}<span>${S.returns.filter(r => t==='All' || (t==='Requested' ? r.st==='Requested' : r.st!=='Requested')).length}</span></button>`).join('')}</div></div>
  <div class="tw"><table class="t"><thead><tr><th>Claim</th><th>Order</th><th>Customer</th><th>Items</th><th>Reason</th><th>Date</th><th>Status</th><th></th></tr></thead><tbody>
  ${list.map(r => { const o = S.orders.find(x => x.id===r.order) || {cust:''}; return `<tr><td><b>${r.id}</b><br><small class="muted">${r.photos} photo${r.photos===1?'':'s'}</small></td><td><a class="lnk" href="#/orders/${r.order}">#${r.order}</a></td><td>${esc(cust(o.cust).name)}</td>
    <td class="small">${r.items.map(x => `${esc(pv(x.pid).name)} ${esc(x.w)} × ${x.qty}`).join('<br>')}</td><td class="small">${esc(r.reason)}</td><td class="muted">${fmtDT(r.d)}</td><td>${pill(retState(r), RST[retState(r)])}</td>
    <td class="r"><button class="btn ${r.st==='Requested'?'btn-g':'btn-o'} btn-s" data-ret="${r.id}">${r.st==='Requested'?'Review':'View'}</button></td></tr>`; }).join('') || '<tr><td colspan="8" class="empty">No claims here.</td></tr>'}
  </tbody></table></div></div>`;
};
function claimsCard(o){
  const list = S.returns.filter(r => r.order===o.id);
  if(o.status!=='Delivered' && !list.length) return '';
  return `<div class="card"><div class="hd"><h3>Returns &amp; claims ${P2}</h3>${inWindow(o) ? `<button class="btn btn-o btn-s" data-act="logclaim">${ic('plus')}Log a claim</button>` : ''}</div><div class="bd f">
    ${list.map(r => `<div class="row" style="padding:6px 0"><div class="tx"><b>${r.id} · ${esc(r.reason)}</b><small>${r.items.map(x => `${esc(pv(x.pid).name)} ${esc(x.w)} × ${x.qty}`).join(', ')} · ${fmtDT(r.d)}</small></div>${pill(retState(r), RST[retState(r)])}<button class="btn btn-o btn-s" data-ret="${r.id}">${r.st==='Requested'?'Review':'View'}</button></div>`).join('')}
    ${inWindow(o) ? `<div class="hint">Claims are accepted until ${fmtDT(new Date(+o.hist.Delivered + S.returnDays*864e5))} (${S.returnDays} days after delivery).</div>` : o.status==='Delivered' ? `<div class="hint">Claim window closed (${S.returnDays} days after delivery).</div>` : ''}</div></div>`;
}
function claimModal(fixed){
  const opts = S.orders.filter(inWindow);
  if(fixed && !inWindow(fixed)) return toast(`Claims are accepted only within ${S.returnDays} days of delivery`);
  if(!fixed && !opts.length) return toast(`No order was delivered in the last ${S.returnDays} days`);
  let o = fixed || opts[0];
  const lines = o => o.items.map((x,k) => { const max = x.qty - claimedQty(o, x.sku); return `<div class="sw"><div><b>${esc(pv(x.pid).name)} ${esc(x.w)}</b><small>Ordered ${x.qty}${max<x.qty ? ` · ${x.qty-max} already claimed` : ''} · ${rs(x.price)} each</small></div><input class="in" type="number" min="0" max="${max}" value="0" data-cq="${k}" style="width:80px" ${max?'':'disabled'}></div>`; }).join('');
  const m = modal('Log a claim', `<div class="f">${fixed ? `<div><b>Order #${o.id}</b> · ${esc(cust(o.cust).name)} · delivered ${fmtDT(o.hist.Delivered)}</div>` : field('Order', sel(opts.map(x => [x.id, `#${x.id} · ${cust(x.cust).name} · delivered ${fmtD(x.hist.Delivered)}`]), o.id, 'name="ord"'))}
    <div><label class="l">Packs claimed</label><div id="clines">${lines(o)}</div></div>
    <div class="f2">${field('Reason', sel(CLAIM_REASONS, CLAIM_REASONS[0], 'name="why"'))}${field('Photos from the customer', sel(['0','1','2','3','4','5'], '1', 'name="ph"'), 'Needed for damaged, wrong or expired items')}</div>
    ${field("Customer's message", ta('', 'name="note" style="min-height:60px"'))}</div>`, m => {
    if(!inWindow(o)){ toast('The claim window for this order has closed'); return false; }
    const q = [...m.querySelectorAll('[data-cq]')].map(i => ({x:o.items[+i.dataset.cq], n:+i.value, max:+i.max}));
    if(q.some(r => !Number.isInteger(r.n) || r.n < 0 || r.n > r.max)){ toast('Packs claimed: 0 up to the number ordered (less any already claimed)'); return false; }
    const items = q.filter(r => r.n > 0).map(({x,n}) => ({pid:x.pid, sku:x.sku, w:x.w, price:x.price, qty:n}));
    if(!items.length){ toast('Enter the number of packs for at least one item'); return false; }
    const why = m.querySelector('[name=why]').value, ph = +m.querySelector('[name=ph]').value;
    if(why!=='Missing item' && !ph){ toast('Ask the customer for at least one photo of the problem'); return false; }
    S.returns.push({id:'RT'+(S.rseq++), order:o.id, items, reason:why, note:m.querySelector('[name=note]').value.trim(), photos:ph, d:now(), st:'Requested'});
    toast('Claim logged – review it under Returns & claims'); route(); }, 'Log claim');
  const os = m.querySelector('[name=ord]'); if(os) os.addEventListener('change', () => { o = S.orders.find(x => x.id===os.value); m.querySelector('#clines').innerHTML = lines(o); });
}
function reviewClaim(id){
  const r = S.returns.find(x => x.id===id), o = S.orders.find(x => x.id===r.order), val = paidVal(o, r.items), closedO = ['Cancelled','Refunded'].includes(o.status);
  const maxRef = closedO ? 0 : Math.min(val, refundable(o)), canRepl = !closedO && refundable(o) >= val - 0.01;
  const open = r.st==='Requested';
  const body = `<div class="f"><dl class="kv"><dt>Order</dt><dd><a class="lnk" href="#/orders/${o.id}">#${o.id}</a> · ${esc(cust(o.cust).name)} · ${pill(o.pay, stCls(o.pay))}</dd><dt>Delivered</dt><dd>${o.hist.Delivered ? fmtDT(o.hist.Delivered) : '—'}</dd><dt>Claimed</dt><dd>${fmtDT(r.d)}</dd><dt>Reason</dt><dd>${esc(r.reason)}</dd>
      <dt>Packs</dt><dd>${r.items.map(x => `${esc(pv(x.pid).name)} ${esc(x.w)} × ${x.qty}`).join('<br>')}<br><small class="muted">Value paid ${rs2(val)}${o.disc ? ' (after the coupon discount)' : ''}</small></dd></dl>
    ${closedO ? `<div class="note gold">${ic('info')}<span>Order #${o.id} was ${o.status.toLowerCase()} and the customer got the full amount back, so this claim can only be rejected.</span></div>` : ''}
    ${r.note ? `<div class="note gold">${ic('doc')}<span>${esc(r.note)}</span></div>` : ''}
    <div><label class="l">Photos (${r.photos})</label><div style="display:flex;gap:8px;flex-wrap:wrap">${Array.from({length:r.photos}, () => `<img class="thumb" style="width:72px;height:72px" src="${pimg(pv(r.items[0].pid))}" alt="">`).join('') || '<span class="muted small">No photos</span>'}</div></div>
    ${open ? `<div><label class="l">Decision</label>
      <label class="sw" style="cursor:pointer"><span><input type="radio" name="res" value="refund" ${maxRef?'checked':'disabled'}> <b>Refund</b> <small class="muted">by UPI to the account that paid, up to ${rs2(maxRef)}</small></span><span style="display:flex;gap:6px">${inp(maxRef, 'name="amt" type="number" style="width:110px"')}${inp('', 'name="rref" inputmode="numeric" maxlength="12" placeholder="UPI ref of refund" style="width:170px"')}</span></label>
      <label class="sw" style="cursor:pointer"><span><input type="radio" name="res" value="replace" ${!canRepl?'disabled':maxRef?'':'checked'}> <b>Send a replacement</b> <small class="muted">${canRepl ? 'free order, packs taken from the batch that expires first' : 'not possible: the money for these packs was already returned'}</small></span></label>
      <label class="sw" style="cursor:pointer"><span><input type="radio" name="res" value="reject" ${maxRef || canRepl ? '' : 'checked'}> <b>Reject</b></span>${inp('', 'name="rej" placeholder="Reason told to the customer" style="max-width:260px"')}</label>
      ${r.reason==='Missing item' ? `<label style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" name="found"><span>The pack is still in our shop (it was not packed). Add it back to stock.</span></label>` : ''}
      <div class="hint">${r.reason==='Wrong item sent' ? 'A different pack left the shop: correct the stock of the pack that was sent under Inventory (Count correction). ' : 'Damaged food is not sent back, so nothing goes back into stock. '}The customer is emailed the decision.</div></div>`
    : `<div class="note ${r.st==='Rejected'?'':'green'}">${ic(r.st==='Rejected'?'x':'check')}<span>${r.res==='refund' ? `Refunded ${rs2(r.amount)} on ${fmtDT(r.refund.d)} · <span class="code">${r.refund.id}</span>` : r.res==='replace' ? `Replacement order <a class="lnk" href="#/orders/${r.repl}">#${r.repl}</a>` : `Rejected: ${esc(r.why)}`}</span></div>`}</div>`;
  const m = modal(`Claim ${r.id}`, body, open ? m => {
    const res = (m.querySelector('[name=res]:checked')||{}).value;
    if(res==='refund'){ const a = Math.round(+m.querySelector('[name=amt]').value*100)/100;
      if(!(a > 0) || a > maxRef){ toast(`Refund: more than ₹0 and at most ${rs2(maxRef)}`); return false; }
      const rref = m.querySelector('[name=rref]').value.trim(); if(!/^\d{12}$/.test(rref)){ toast('Send the refund by UPI first, then enter its 12-digit UPI reference'); return false; }
      Object.assign(r, {st:'Approved', res:'refund', amount:a, refund:{id:rref, d:now()}});
      o.pay = netOf(o) <= 0 ? 'Refunded' : 'Partly refunded'; o.notes.push({t:`Claim ${r.id}: refunded ${rs2(a)} (${r.reason.toLowerCase()}).`, d:now()});
      toast(`${rs2(a)} refund recorded (UPI ref ${rref}); the customer is emailed`); }
    else if(res==='replace'){
      const short = r.items.find(x => { const s = sizeOf(x); return !s || sellable(x.pid, s) < x.qty; });
      if(short){ const s = sizeOf(short); toast(s ? `Not enough stock of ${pv(short.pid).name} ${short.w}: ${sellable(short.pid, s)} left that has not expired` : `${pv(short.pid).name} ${short.w} is no longer on sale. Refund instead.`); return false; }
      const id = `${o.id}-R${S.orders.filter(x => x.repl===o.id).length + 1}`;
      const items = r.items.map(x => { const s = sizeOf(x); S.stockLog.unshift({d:now(), pid:x.pid, w:s.w, from:s.stock, to:s.stock-x.qty, reason:`Replacement #${id} (claim ${r.id})`}); return {pid:x.pid, sku:x.sku, w:x.w, price:0, qty:x.qty, alloc:stockOut(x.pid, s, x.qty).alloc}; });
      S.orders.unshift({id, cust:o.cust, addr:o.addr, pin:o.pin, phone:o.phone, shipName:o.shipName, items, sub:0, ship:0, disc:0, total:0, coupon:'', date:now(), hist:{Pending:now()}, status:'Pending', pay:'No charge', method:'Replacement', txn:'—', courier:'', tracking:'', cnote:'', notes:[{t:`Free replacement for claim ${r.id} on order #${o.id}.`, d:now()}], repl:o.id, claim:r.id});
      Object.assign(r, {st:'Approved', res:'replace', repl:id}); o.notes.push({t:`Claim ${r.id}: replacement order #${id} created.`, d:now()});
      toast(`Replacement order #${id} created – pack it with the other orders`); }
    else if(res==='reject'){ const w = m.querySelector('[name=rej]').value.trim(); if(!w){ toast('Type the reason for rejecting, it is sent to the customer'); return false; }
      Object.assign(r, {st:'Rejected', why:w}); toast('Claim rejected; the customer is emailed the reason'); }
    else { toast('Choose a decision'); return false; }
    const found = m.querySelector('[name=found]');
    if(found && found.checked && res!=='reject') r.items.forEach(x => { const s = sizeOf(x); if(s){ S.stockLog.unshift({d:now(), pid:x.pid, w:s.w, from:s.stock, to:s.stock+x.qty, reason:`Claim ${r.id}: pack was not packed, back to stock`}); stockIn(x.pid, s, x.qty, (o.items.find(y => y.sku===x.sku)||{}).alloc); } });
    refreshShell(); } : null, 'Confirm decision');
  m.querySelector('.box').style.maxWidth = '640px';
}

/* ---- abandoned carts & payment links ---- */
S.recover = {on:true, first:1, second:24, ch:'Email', coupon:''};
{ const it = (seed, n) => Array.from({length:n}, (_,k) => { const p = S.products[(seed*5+k*13)%S.products.length], s = p.sizes[(seed+k)%p.sizes.length]; return {pid:p.id, sku:s.sku, w:s.w, qty:1+((seed+k)%2)}; });
  const ro = S.orders.find(o => o.status==='Delivered' && o.date < new Date(2026,11,5));
  S.carts = [{id:'CT2051', cust:'C1006', items:it(1,2), d:new Date(2026,11,7,17,40), sent:[]},
    {id:'CT2050', cust:'C1011', items:it(2,1), d:new Date(2026,11,7,9,15), sent:[{ch:'Email', d:new Date(2026,11,7,10,15)}]},
    {id:'CT2049', cust:'C1004', items:it(3,3), d:new Date(2026,11,6,21,5), sent:[{ch:'Email', d:new Date(2026,11,6,22,5)}]},
    ...(ro ? [{id:'CT2047', cust:ro.cust, items:ro.items.map(({pid,sku,w,qty}) => ({pid,sku,w,qty})), d:new Date(+ro.date - 5*36e5), sent:[{ch:'Email', d:new Date(+ro.date - 4*36e5)}], order:ro.id}] : []),
    {id:'CT2040', cust:'C1008', items:it(5,2), d:new Date(2026,10,28,13,30), sent:[{ch:'Email', d:new Date(2026,10,28,14,30)}]}]; }
const cartState = c => c.order ? 'Recovered' : (now() - c.d) > 7*864e5 ? 'Expired' : 'Open';
const inStockLine = x => { const s = sizeOf(x); return s && sellable(x.pid, s) > 0; };
const cartVal = (c, onlyStock) => c.order ? (S.orders.find(o => o.id===c.order)||{total:0}).total : c.items.filter(x => !onlyStock || inStockLine(x)).reduce((a,x) => a + ((sizeOf(x)||{}).price||0)*x.qty, 0);
const CST = {Open:'blue', Recovered:'green', Expired:'grey'};
const fillMap = (s, map) => esc(s).replace(/\{[a-z_]+\}/g, v => map[v]!==undefined ? `<b>${esc(map[v])}</b>` : TOKENS.includes(v) ? `<b>${esc(tok(v))}</b>` : v).replace(/\n/g, '<br>');
V.carts = () => {
  const by = st => S.carts.filter(c => cartState(c)===st), open = by('Open'), rec = by('Recovered'), rem = S.carts.filter(c => c.sent.length);
  const R = S.recover;
  return head(`Abandoned carts ${P2}`, 'Logged-in customers who added items and left without paying. A reminder brings them back to their saved cart.', `<button class="btn btn-o" data-act="cartsettings">${ic('bell')}Reminder settings</button>`) +
  `<div class="grid g3" style="margin-bottom:18px"><div class="card kpi"><small>Open carts</small><b>${open.length}</b><span class="d">${rs(open.reduce((a,c) => a + cartVal(c), 0))} waiting</span></div>
    <div class="card kpi"><small>Recovered</small><b>${rec.length}</b><span class="d">${rs(rec.reduce((a,c) => a + cartVal(c), 0))} in orders</span></div>
    <div class="card kpi"><small>Recovery rate</small><b>${rem.length ? Math.round(rec.filter(c => c.sent.length).length/rem.length*100) + '%' : '—'}</b><span class="d">of carts that got a reminder</span></div></div>
  <div class="note ${R.on?'green':'gold'}" style="margin-bottom:18px">${ic('info')}<span>${R.on ? `Automatic: an email ${R.first} hour${R.first>1?'s':''} after the cart is left${+R.second ? `, then a ${R.ch==='WhatsApp'?'WhatsApp message':'second email'} after ${R.second} hours` : ''}${R.coupon ? `, with coupon ${esc(R.coupon)}` : ''}. Reminders stop when the customer orders. Carts expire after 7 days.` : 'Automatic reminders are off. You can still send one by hand.'}</span></div>
  <div class="card"><div class="tw"><table class="t"><thead><tr><th>Customer</th><th>Items</th><th class="r">Value</th><th>Left at</th><th>Reminders</th><th>Status</th><th></th></tr></thead><tbody>
  ${[...S.carts].sort((a,b) => b.d - a.d).map(c => { const cu = cust(c.cust), st = cartState(c), last = c.sent[c.sent.length-1]; return `<tr><td><b>${esc(cu.name)}</b><br><small class="muted">${esc(cu.phone)}</small></td>
    <td class="small">${c.items.map(x => `${esc(pv(x.pid).name)} ${esc(x.w)} × ${x.qty}${st==='Open' && !inStockLine(x) ? ' <b style="color:var(--red)">sold out</b>' : ''}`).join('<br>')}</td><td class="r num">${rs(cartVal(c))}</td><td class="muted">${fmtDT(c.d)}</td>
    <td class="small">${c.sent.length ? `${c.sent.length} · last ${fmtDT(last.d)} (${last.ch})` : '<span class="muted">none yet</span>'}</td><td>${pill(st, CST[st])}</td>
    <td class="r">${st==='Open' ? `<button class="btn btn-o btn-s" data-cartsend="${c.id}">${ic('mail')}Send reminder</button>` : st==='Recovered' ? `<a class="lnk" href="#/orders/${c.order}">#${c.order}</a>` : ''}</td></tr>`; }).join('')}
  </tbody></table></div></div>`;
};
function cartRemind(id){
  const c = S.carts.find(x => x.id===id), cu = cust(c.cust), last = c.sent[c.sent.length-1];
  if(cartState(c)!=='Open') return toast('This cart is no longer open');
  if(cu.blocked) return toast('This customer is blocked');
  if(c.sent.length >= 2) return toast('Already reminded twice. More would feel like spam.');
  if(!S.tpl.find(t => t.k==='cart').email) return toast('The “Abandoned cart reminder” email is turned off under Notifications & emails');
  if(last && now() - last.d < 36e5) return toast('A reminder went less than an hour ago');
  const ok = c.items.filter(inStockLine); if(!ok.length) return toast('Every item in this cart is sold out, so a reminder would not help');
  const t = S.tpl.find(x => x.k==='cart'), cp = S.coupons.find(x => x.code===S.recover.coupon && couponState(x)==='Active');
  const map = {'{customer_name}':cu.name, '{cart_items}':ok.map(x => `${pv(x.pid).name} ${x.w} × ${x.qty}`).join(', '), '{cart_total}':rs2(cartVal(c, true)), '{cart_link}':'magithi.in/cart/' + c.id.toLowerCase()};
  modal('Send cart reminder', `<div class="f">${field('Send by', sel(['Email', ...(S.notify.waOn ? ['WhatsApp'] : [])], 'Email', 'name="ch"'), S.notify.waOn ? '' : 'WhatsApp is off (Notifications & emails).')}
    <div class="email"><div class="in-mail"><p><b>${fillMap(t.subject, map)}</b></p><p>${fillMap(t.body, map)}</p>${cp ? `<p>Use code <b>${esc(cp.code)}</b> for ${cp.type==='Percentage' ? cp.value+'%' : rs(cp.value)} off.</p>` : ''}</div></div>
    ${ok.length < c.items.length ? '<div class="hint">Sold-out items are left out of the reminder.</div>' : ''}</div>`, m => {
    const ch = m.querySelector('[name=ch]').value; c.sent.push({ch, d:now()}); toast(`Reminder sent to ${cu.name} by ${ch}`); rerender(); }, 'Send');
}
/* cart-reminder message */
S.tpl.splice(S.tpl.findIndex(t => t.who==='Admin'), 0,
  T('cart','Abandoned cart reminder','Customer','You left something in your cart','Hi {customer_name},\n\nYou left {cart_items} in your cart ({cart_total}). It is saved for you: {cart_link}\n\nTeam Magithi',[1,0,0]));
VARS.push('{cart_items}','{cart_total}','{cart_link}');
Object.assign(SAMPLE, {'{cart_items}':'Ragi Flour 500g × 2', '{cart_total}':'₹540.00', '{cart_link}':'magithi.in/cart/…'});
/* fields that only have a value in some messages */
const ORDER_T = ['placed','paid','utrReceived','payRejected','shipped','delivered','cancelled','refunded','newOrder','verifyPay'];
const VAR_ONLY = {'{order_id}':ORDER_T, '{order_total}':ORDER_T, '{courier}':['shipped','delivered'], '{tracking_number}':['shipped','delivered'], '{track_link}':['shipped','delivered'],
  '{customer_name}':['placed','paid','utrReceived','payRejected','shipped','delivered','cancelled','refunded','welcome','reset','cart','newOrder','verifyPay'], '{amount}':['refunded'], '{utr}':['utrReceived','payRejected','verifyPay'], '{cart_items}':['cart'], '{cart_total}':['cart'], '{cart_link}':['cart'],
  '{product_name}':['lowStock'], '{pack_size}':['lowStock'], '{stock}':['lowStock'], '{reset_link}':['reset']};

/* ---- GST report (HSN-wise and state-wise) ---- */
function gstReport(list, label){
  /* invoices issued in the period (by order date), less credit notes issued in the period (full refunds and claim refunds, by refund date);
     an amount is shared over the lines by their value; prices include GST, so the taxable value is taken out of it */
  const rows = [];
  const add = (o, items, amt, sign) => { const st = pinState(o.pin), base = items.reduce((a,x) => a + x.price*x.qty, 0) || 1;
    items.forEach(x => { const share = amt * x.price*x.qty/base, r = S.tax.rates.find(q => q.cat===pv(x.pid).cat) || {hsn:'', rate:0};
      const taxable = S.tax.inclusive ? share/(1 + r.rate/100) : share, tax = taxable*r.rate/100;
      rows.push({o: sign>0 ? o.id : '', st, intra:st===S.tax.state, hsn:r.hsn || '—', rate:r.rate, cat:pv(x.pid).cat, qty:sign*x.qty, taxable:sign*taxable, tax:sign*tax}); }); };
  list.forEach(o => add(o, o.items, o.total, 1));
  const notes = [...S.orders.filter(o => o.refund && !o.repl && inPeriod(o.refund.d)).map(o => [o, o.items, o.refund.amount]),
    ...S.returns.filter(r => r.refund && inPeriod(r.refund.d)).map(r => [S.orders.find(o => o.id===r.order), r.items, r.amount])].filter(n => n[0]);
  notes.forEach(([o, items, amt]) => add(o, items, amt, -1));
  const group = key => { const m = {}; rows.forEach(r => { const k = key(r), a = m[k] || (m[k] = {k, r, cats:new Set(), orders:new Set(), qty:0, taxable:0, cgst:0, igst:0}); a.cats.add(r.cat); if(r.o) a.orders.add(r.o); a.qty += r.qty; a.taxable += r.taxable; if(r.intra) a.cgst += r.tax/2; else a.igst += r.tax; }); return Object.values(m).sort((a,b) => b.taxable - a.taxable); };
  const hs = group(r => r.hsn + '|' + r.rate), sts = group(r => r.st), T = k => hs.reduce((a,h) => a + h[k], 0);
  const cnN = notes.length, cn = notes.reduce((a,n) => a + n[2], 0), rs2 = v => rs2_(Math.abs(v) < 0.005 ? 0 : v);
  return `<div class="card" style="margin-top:18px"><div class="hd"><h3>GST summary by HSN ${P2}</h3><span class="muted small">invoices ${label}, less credit notes · for GSTR-1</span></div>
    ${S.tax.registered ? '' : `<div class="bd" style="padding-bottom:0"><div class="note gold">${ic('info')}<span>You are not GST registered yet, so invoices are bills of supply and no GST is collected. These figures show what GST would be once you register (<a class="lnk" href="#/tax">Tax &amp; GST</a>).</span></div></div>`}
    <div class="tw"><table class="t"><thead><tr><th>HSN</th><th>Category</th><th class="r">GST</th><th class="r">Qty</th><th class="r">Taxable value</th><th class="r">CGST</th><th class="r">SGST</th><th class="r">IGST</th></tr></thead><tbody>
    ${hs.map(h => `<tr><td><b>${esc(h.r.hsn)}</b></td><td class="small">${[...h.cats].map(c => esc(catName(c))).join(', ')}</td><td class="r">${h.r.rate}%</td><td class="r">${h.qty}</td><td class="r num">${rs2(h.taxable)}</td><td class="r num">${rs2(h.cgst)}</td><td class="r num">${rs2(h.cgst)}</td><td class="r num">${rs2(h.igst)}</td></tr>`).join('') || '<tr><td colspan="8" class="empty">No paid orders in this period.</td></tr>'}
    ${hs.length ? `<tr><td colspan="3"><b>Total</b></td><td class="r"><b>${T('qty')}</b></td><td class="r num"><b>${rs2(T('taxable'))}</b></td><td class="r num"><b>${rs2(T('cgst'))}</b></td><td class="r num"><b>${rs2(T('cgst'))}</b></td><td class="r num"><b>${rs2(T('igst'))}</b></td></tr>` : ''}</tbody></table></div>
    <div class="bd"><div class="hint">Shipping on an order is shared over its items at their GST rate; coupon discounts lower the taxable value. ${cnN ? `Includes ${cnN} credit note${cnN===1?'':'s'} for refunds in this period (${rs2(cn)}), taken off by refund date even when the invoice is from an earlier month.` : ''} Uses today's GST rate of each category. Please confirm with your accountant before filing.</div></div></div>
  <div class="card" style="margin-top:18px"><div class="hd"><h3>Sales by state ${P2}</h3><span class="muted small">place of supply = state of the delivery PIN code · your state: ${esc(S.tax.state)}</span></div>
    <div class="tw"><table class="t"><thead><tr><th>State</th><th class="r">Orders</th><th class="r">Taxable value</th><th class="r">GST</th><th>Tax type</th></tr></thead><tbody>
    ${sts.map(s => `<tr><td><b>${esc(s.k)}</b></td><td class="r">${s.orders.size}</td><td class="r num">${rs2(s.taxable)}</td><td class="r num">${rs2(s.cgst*2 + s.igst)}</td><td class="small">${s.k===S.tax.state ? 'Same state: CGST + SGST' : 'Other state: IGST'}</td></tr>`).join('') || '<tr><td colspan="5" class="empty">No paid orders in this period.</td></tr>'}
    </tbody></table></div></div>`;
}

/* ---- bulk product / price import from CSV ---- */
function parseCSV(t){ const rows = []; let row = [], f = '', q = false;
  for(let i=0;i<t.length;i++){ const c = t[i];
    if(q){ if(c==='"'){ if(t[i+1]==='"'){ f += '"'; i++; } else q = false; } else f += c; }
    else if(c==='"') q = true; else if(c===','){ row.push(f); f = ''; }
    else if(c==='\n' || c==='\r'){ if(c==='\r' && t[i+1]==='\n') i++; row.push(f); f = ''; if(row.some(x => x.trim())) rows.push(row); row = []; }
    else f += c; }
  row.push(f); if(row.some(x => x.trim())) rows.push(row); return rows; }
const CSV_COLS = ['sku','product','category','pack','weight_g','mrp','price','stock'];
function csvCheck(text){
  const rows = parseCSV(String(text).replace(/^﻿/, '')); if(rows.length < 2) return {err:'Paste the column names in the first row and at least one product row'};
  const hdr = rows[0].map(h => h.trim().toLowerCase()), miss = CSV_COLS.filter(n => !hdr.includes(n));
  if(miss.length) return {err:`Missing column${miss.length>1?'s':''}: ${miss.join(', ')}. The first row must be the column names.`};
  const seen = new Set(), newP = {}, packs = new Set();
  return {rows: rows.slice(1).map((r,i) => { const g = n => (r[hdr.indexOf(n)]||'').trim();
    const x = {line:i+2, sku:g('sku').toUpperCase(), name:g('product'), cat:g('category'), w:g('pack'), g:+g('weight_g'), mrp:+g('mrp') || +g('price'), price:+g('price'), stock:g('stock')==='' ? 0 : +g('stock')};
    const e = m => ({...x, act:'Error', msg:m});
    if(!x.sku) return e('SKU is empty'); if(seen.has(x.sku)) return e(`SKU ${x.sku} is in the file twice`); seen.add(x.sku);
    if(!(x.price > 0)) return e('Price must be more than 0'); if(x.mrp < x.price) return e('Price is more than MRP');
    const hit = S.products.find(p => p.sizes.some(s => s.sku===x.sku));
    if(hit){ const s = hit.sizes.find(s => s.sku===x.sku);
      if(x.name && x.name.toLowerCase()!==hit.name.toLowerCase()) return e(`SKU ${x.sku} belongs to ${hit.name}`);
      const c0 = S.cats.find(c => c.id===x.cat.toLowerCase() || c.name.toLowerCase()===x.cat.toLowerCase());
      const ign = [x.w && x.w.toLowerCase()!==s.w.toLowerCase() ? 'pack' : '', x.g && x.g!==s.g ? 'weight' : '', x.cat && (!c0 || c0.id!==hit.cat) ? 'category' : '', g('stock')!=='' && x.stock!==s.stock ? 'stock' : ''].filter(Boolean);
      const note = ign.length ? ` · ${ign.join(', ')} not changed by import (edit the product${ign.includes('stock') ? '; stock: use Receive stock' : ''})` : '';
      if(s.price===x.price && s.mrp===x.mrp) return {...x, act:'No change', msg:'same price' + note, p:hit, s};
      return {...x, act:'Update price', p:hit, s, msg:`${rs(s.price)} → ${rs(x.price)}` + (s.mrp!==x.mrp ? `, MRP ${rs(s.mrp)} → ${rs(x.mrp)}` : '') + note}; }
    if(!x.name) return e('Product name is empty');
    const c = S.cats.find(c => c.id===x.cat.toLowerCase() || c.name.toLowerCase()===x.cat.toLowerCase()); if(!c) return e(`Category “${x.cat}” not found`);
    if(!x.w) return e('Pack size is empty'); if(!(x.g > 0)) return e('weight_g must be more than 0');
    if(!Number.isInteger(x.stock) || x.stock < 0) return e('Stock must be 0 or a whole number');
    if(!/^[A-Z0-9-]{3,40}$/.test(x.sku)) return e('SKU: letters, numbers and dashes only');
    const key = x.name.toLowerCase() + '|' + x.w.toLowerCase(); if(packs.has(key)) return e(`${x.name} ${x.w} is in the file twice`); packs.add(key);
    const p = S.products.find(p => p.name.toLowerCase()===x.name.toLowerCase());
    if(p){ if(p.status==='Archived') return e(`${p.name} is archived. Restore it first, then import.`);
      if(p.sizes.some(s => s.w.toLowerCase()===x.w.toLowerCase())) return e(`${p.name} already has a ${x.w} pack (another SKU)`);
      if(p.cat!==c.id) return e(`${p.name} is in ${catName(p.cat)}, not ${c.name}`); return {...x, act:'New pack size', p, c, msg:`added to ${p.name}`}; }
    if(newP[x.name.toLowerCase()] && newP[x.name.toLowerCase()]!==c.id) return e(`${x.name} has two different categories in the file`);
    if(!slug(x.name)) return e('Add an English name too (e.g. “Thinai Murukku / தினை முறுக்கு”): the web address needs English letters');
    if(!newP[x.name.toLowerCase()] && (S.products.some(p => (p.slug || slug(p.name))===slug(x.name)) || Object.keys(newP).some(n => slug(n)===slug(x.name)))) return e('Another product has almost the same name (same web address)');
    newP[x.name.toLowerCase()] = c.id; return {...x, act:'New product (Draft)', c, msg:`in ${c.name}, saved as Draft`}; })};
}
function csvApply(res){ const made = {}; let up = 0, np = 0, ns = 0;
  res.rows.forEach(x => {
    if(x.act==='Update price'){ x.s.price = x.price; x.s.mrp = x.mrp; up++; }
    else if(x.act==='New pack size' || x.act==='New product (Draft)'){
      let p = x.p || made[x.name.toLowerCase()];
      if(!p){ p = {id:slug(x.name)+'-'+Date.now().toString(36)+np, name:x.name, cat:x.c.id, status:'Draft', badge:'', featured:false, short:'', desc:'', ingredients:'', images:[catImg(x.c.id)], sizes:[], howto:'', storage:'', life:'', nutrition:'', fssai:'', video:'', seoTitle:'', seoDesc:''}; S.products.unshift(p); made[x.name.toLowerCase()] = p; np++; }
      const s = {w:x.w, g:x.g, price:x.price, mrp:x.mrp, sku:x.sku, stock:0}; p.sizes.push(s); ns++;
      if(x.stock > 0){ S.stockLog.unshift({d:now(), pid:p.id, w:s.w, from:0, to:x.stock, reason:'Opening stock (CSV import)'}); newBatch(p.id, s.sku, 'OPENING', ymd(TODAY), ymd(addDays(TODAY, lifeDays(p))), x.stock); s.stock = x.stock; } } });
  return {up, np, ns}; }
const csvCell = v => /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g,'""')}"` : String(v);
function csvModal(){
  const a = S.products[0], s = a.sizes[0], b = S.products.find(p => p.status==='Published' && !p.sizes.some(x => x.w.toLowerCase()==='1kg')) || S.products[1];
  const sample = [CSV_COLS, [s.sku, a.name, a.cat, s.w, s.g, s.mrp+10, s.price+10, s.stock], [b.sizes[0].sku, b.name, b.cat, b.sizes[0].w, b.sizes[0].g, b.sizes[0].mrp, b.sizes[0].price, b.sizes[0].stock],
    ['MG-NEW-001-1KG', b.name, b.cat, '1kg', 1000, 520, 480, 12], ['MG-SNA-NEW-200G', 'Thinai Murukku', 'snacks', '200g', 200, 120, 110, 25], ['MG-HER-NEW-100G', 'Avarampoo Powder', 'herbs', '100g', 100, 90, 95, 10]].map(r => r.map(csvCell).join(',')).join('\n');
  const m = modal(`Import products and prices ${P2}`, `<div class="f"><p class="small">One row per pack size. Columns: <span class="code">${CSV_COLS.join(', ')}</span>. A known SKU gets the new price and MRP (stock is changed only with Receive stock). A new SKU is added to the product with the same name, or becomes a new <b>Draft</b> product with that opening stock.</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input type="file" accept=".csv,text/csv" id="csvfile" class="small"><button type="button" class="btn btn-o btn-s" data-csvtpl>${ic('download')}Fill in an example</button></div>
    ${ta('', 'id="csvtext" style="min-height:150px;font-family:monospace;font-size:12px" placeholder="or paste the rows here"')}
    <div><button type="button" class="btn btn-o" data-csvcheck>${ic('check')}Check rows</button></div><div id="csvres"></div></div>`, m => {
    const text = m.querySelector('#csvtext').value;
    if(!m._res || m._text!==text){ show(); if(m._res && !m._res.err) toast('Check the result below, then click Import again'); return false; }
    const ok = m._res.rows.filter(x => ['Update price','New pack size','New product (Draft)'].includes(x.act));
    if(!ok.length){ toast('Nothing to import: fix the rows marked Error'); return false; }
    const r = csvApply(m._res); toast(`Imported: ${r.up} price${r.up===1?'':'s'} updated, ${r.ns} pack size${r.ns===1?'':'s'} added (${r.np} new draft product${r.np===1?'':'s'})` + (m._res.rows.length > ok.length ? ` · ${m._res.rows.length-ok.length} row(s) skipped` : '')); rerender(); }, 'Import');
  const AC = {'Update price':'blue', 'New pack size':'green', 'New product (Draft)':'green', 'No change':'grey', Error:'red'};
  const show = () => { const text = m.querySelector('#csvtext').value, res = csvCheck(text); m._res = res; m._text = text;
    m.querySelector('#csvres').innerHTML = res.err ? `<div class="note gold">${ic('info')}<span>${esc(res.err)}</span></div>` : `<div class="small" style="margin-bottom:6px"><b>${res.rows.filter(x => !['Error','No change'].includes(x.act)).length} to import</b> · ${res.rows.filter(x => x.act==='Error').length} with errors (skipped) · ${res.rows.filter(x => x.act==='No change').length} unchanged</div>
      <div class="tw"><table class="t"><thead><tr><th>Row</th><th>SKU</th><th>Product</th><th class="r">Price</th><th>Result</th></tr></thead><tbody>${res.rows.map(x => `<tr><td class="muted">${x.line}</td><td class="small">${esc(x.sku)}</td><td class="small">${esc(x.name || (x.p||{}).name || '')} ${esc(x.w)}</td><td class="r num">${x.price ? rs(x.price) : '—'}</td><td>${pill(x.act, AC[x.act])}<br><small class="muted">${esc(x.msg||'')}</small></td></tr>`).join('')}</tbody></table></div>`; };
  m.addEventListener('click', e => { if(e.target.closest('[data-csvtpl]')){ m.querySelector('#csvtext').value = sample; show(); } if(e.target.closest('[data-csvcheck]')) show(); });
  m.querySelector('#csvfile').addEventListener('change', e => { const f = e.target.files[0]; if(!f) return; if(f.size > 2e6){ toast('The file is larger than 2 MB'); return; } const rd = new FileReader(); rd.onload = () => { m.querySelector('#csvtext').value = rd.result; show(); }; rd.readAsText(f); });
  m.querySelector('.box').style.maxWidth = '760px';
}

/* shipping screen fields write into the draft copy, so redrawing (e.g. Add slab) keeps them */
const shSync = t => { const [a,b] = t.dataset.sh.split('.'), val = t.type==='checkbox' ? t.checked : t.type==='number' ? +t.value : t.value; if(b) SH()[a][b] = val; else SH()[a] = val; };
/* ---- dashboard items for the new screens ---- */
function dashP2(){
  const lots = liveLots(), soon = lots.filter(b => b.exp && !isExp(b) && daysLeft(b) <= 30), ex = lots.filter(isExp), exQ = ex.reduce((a,b) => a + b.qty, 0);
  const req = S.returns.filter(r => r.st==='Requested').length, carts = S.carts.filter(c => cartState(c)==='Open').length, toShip = S.orders.filter(o => o.status==='Packed' && !o.shipment).length;
  return (req ? `<a class="note gold" href="#/returns">${ic('refresh')}<span><b>${req} claim${req>1?'s':''}</b> waiting for a decision. ${P2}</span></a>` : '') +
    (exQ ? `<a class="note gold" href="#/batches">${ic('clock')}<span><b style="color:var(--red)">${exQ} expired pack${exQ>1?'s':''}</b> in ${ex.length} batch${ex.length>1?'es':''}: not sold, write them off. ${P2}</span></a>` : '') +
    (soon.length ? `<a class="note gold" href="#/batches">${ic('clock')}<span><b>${soon.length} batch${soon.length>1?'es':''}</b> expire within 30 days. ${P2}</span></a>` : '') +
    (toShip && S.ship.sr.mode==='Shiprocket' ? `<a class="note" href="#/orders">${ic('truck')}<span><b>${toShip} packed order${toShip>1?'s':''}</b> without a shipment booked. ${P2}</span></a>` : '') +
    (carts ? `<a class="note" href="#/carts">${ic('cart')}<span><b>${carts} abandoned cart${carts>1?'s':''}</b> could get a reminder. ${P2}</span></a>` : '');
}

/* ---------- login ---------- */
const loginView = () => `<div class="login"><form class="box f" id="login" autocomplete="off"><img src="logo.webp" alt="Magithi"><div><h1>Admin login</h1><p class="sub">Sign in to manage your store</p></div>
  ${field('Email', `<input class="in" type="email" value="${esc(S.admin.email)}" required>`)}${field('Password', '<input class="in" type="password" placeholder="Prototype: any password" required>')}
  <button class="btn btn-g" style="justify-content:center;width:100%;padding:11px">Log in</button><a class="small" style="text-align:center" href="#" data-act="soon" data-msg="Password reset email sent (prototype)">Forgot password?</a>
  <p class="note" style="justify-content:center">Prototype with sample data. Nothing is sent or saved.</p></form></div>`;

/* ---------- router ---------- */
function route(){
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  const [r, id] = [parts[0] || 'dashboard', parts[1] ? decodeURIComponent(parts[1]) : ''];
  const root = $('#root');
  lastHash = location.hash; dirty = false; shD = hfD = ofD = null; invEd = {};
  if(!authed){ root.innerHTML = loginView(); return; }
  const detail = {products:'product', orders:'order', customers:'customer', blog:'blogpost', pages:'page', notifications:'template'};
  const fn = id && detail[r] ? V[detail[r]] : V[r];
  if(!$('.app')) root.innerHTML = shell(r);
  document.querySelectorAll('.side a').forEach(a => a.classList.toggle('on', a.getAttribute('href')==='#/'+r));
  $('#side').classList.remove('open');
  $('#page').innerHTML = fn ? fn(id) : head('Not found', '', `<a class="btn btn-o" href="#/dashboard">Dashboard</a>`);
  document.title = (($('#page h1')||{}).textContent || 'Admin').replace('Phase 2','').trim() + ' · Magithi Admin';
  window.scrollTo(0,0);
}
const rerender = () => { const y = scrollY; $('#page').innerHTML = (V[cur()]||(()=>''))(); scrollTo(0,y); };
const cur = () => location.hash.replace(/^#\/?/, '').split('/')[0] || 'dashboard';
const refreshShell = () => { const r = cur(); $('#root').innerHTML = shell(r); route(); };

/* ---------- events ---------- */
document.addEventListener('submit', e => { if(e.target.id==='login'){ e.preventDefault(); authed = true; scheduleDemoOrder(); if(!location.hash || location.hash==='#') location.hash = '#/dashboard'; route(); } else e.preventDefault(); });
document.addEventListener('click', e => {
  const t = e.target;
  const go = t.closest('[data-go]'); if(go && !t.closest('a,button,input,label')){ location.hash = go.dataset.go; return; }
  if(t.closest('#burger')){ $('#side').classList.toggle('open'); return; }
  if(t.closest('#logout')){ dirty = false; authed = false; $('#root').innerHTML = ''; route(); return; }
  if(t.closest('#page [data-rmslab], #page [data-act=addslab], #page [data-rmstrip], #page [data-act=addstrip], #page [data-act=addmenu], #page [data-mmove], #page [data-rmmenu]')) dirty = true;
  const a = t.closest('[data-act]'); if(a){ e.preventDefault(); act(a.dataset.act, a); return; }
  let el;
  if(el = t.closest('[data-ptab]')){ pf.tab = el.dataset.ptab; rerender(); }
  else if(el = t.closest('[data-otab]')){ of.tab = el.dataset.otab; rerender(); }
  else if(el = t.closest('[data-itab]')){ inv.tab = el.dataset.itab; rerender(); }
  else if(el = t.closest('[data-rtab]')){ rtab = el.dataset.rtab; rerender(); }
  else if(el = t.closest('[data-btab]')){ btab = el.dataset.btab; rerender(); }
  else if(el = t.closest('[data-fcat]')){ fcat = el.dataset.fcat; rerender(); }
  else if(el = t.closest('[data-rev]')){ const [i,s] = el.dataset.rev.split('|'); S.reviews[i].st = s; toast(s==='Approved'?'Review approved – now on the website':'Review hidden'); rerender(); }
  else if(el = t.closest('[data-rmimg]')){ const p = formProd(); if(p){ p.images.splice(+el.dataset.rmimg,1); keepForm(); } }
  else if(el = t.closest('[data-rmsize]')){ const p = formProd(); if(p){ if(p.sizes.length<2) return toast('A product needs at least one pack size'); const sk = p.sizes[+el.dataset.rmsize].sku; if(S.orders.some(o => o.items.some(x => x.pid===p.id && x.sku===sk))) return toast(`${p.sizes[+el.dataset.rmsize].w} is in past orders, so it cannot be removed. Set its stock to 0 to stop selling it.`); const os = p.sizes[+el.dataset.rmsize].orig, live = os && (prod(p.id)||{sizes:[]}).sizes.find(x => x.sku===os); if(live && live.stock > 0) return toast(`${live.w} still has ${live.stock} pack${live.stock===1?'':'s'} in stock. Write them off under Batches & expiry first, or keep the size.`);
    p.sizes.splice(+el.dataset.rmsize,1); keepForm(); } }
  else if(el = t.closest('[data-catmove]')){ const c = S.cats.find(x=>x.id===el.dataset.catmove), d = +el.dataset.d; const o = S.cats.find(x=>x.order===c.order+d); if(o){ o.order -= d; c.order += d; rerender(); } }
  else if(el = t.closest('[data-catedit]')){ const c = S.cats.find(x=>x.id===el.dataset.catedit); modal('Edit category', catForm(c), m => { const n = m.querySelector('[name=name]').value.trim(); if(!n){ toast('Enter a name'); return false; } if(S.cats.some(x => x!==c && x.name.toLowerCase()===n.toLowerCase())){ toast(`A category called ${n} already exists`); return false; } c.name = n; c.tag = m.querySelector('[name=tag]').value; c.desc = m.querySelector('[name=desc]').value; toast('Category saved'); rerender(); }); }
  else if(el = t.closest('[data-catdel]')){ const c = S.cats.find(x=>x.id===el.dataset.catdel), n = S.products.filter(p=>p.cat===c.id).length;
    if(n) modal('Cannot delete this category', `<p><b>${esc(c.name)}</b> has ${n} product${n>1?'s':''}. Move them to another category first, or hide the category with the Show switch.</p>`);
    else modal('Delete category?', `<p><b>${esc(c.name)}</b> has no products and will be deleted. Menu or footer links to it will be removed too.</p>`, () => { S.cats = S.cats.filter(x=>x!==c); S.cats.sort((a,b)=>a.order-b.order).forEach((x,i)=>x.order=i+1); S.tax.rates = S.tax.rates.filter(r=>r.cat!==c.id);
      const url = 'category.html?c='+c.id; S.header.menu = S.header.menu.filter(([,u])=>u!==url); S.footer.cols.forEach(col => col.links = col.links.filter(([,u])=>u!==url)); toast('Category deleted'); rerender(); }, 'Delete'); }
  else if(el = t.closest('[data-cpedit]')){ const c = S.coupons[+el.dataset.cpedit]; modal('Edit coupon', couponForm(c), m => { const v = readCoupon(m), err = couponError(v, c); if(err){ toast(err); return false; } const wasW = c.code===S.welcome; Object.assign(c, v); if(wasW) S.welcome = c.code;
    toast(wasW && couponState(c)!=='Active' ? `Coupon saved. Note: ${c.code} is advertised on the website and is now ${couponState(c).toLowerCase()}.` : 'Coupon saved'); rerender(); }); }
  else if(el = t.closest('[data-hmove]')){ const i = +el.dataset.hmove, j = i + (+el.dataset.d); [S.home[i], S.home[j]] = [S.home[j], S.home[i]]; rerender(); }
  else if(el = t.closest('[data-hedit]')){ const h = S.home[+el.dataset.hedit]; modal(esc(h.name), homeForm(h), m => { const v = n => m.querySelector(`[name=${n}]`); h.title = v('title').value; if(v('count')) h.count = +v('count').value; if(v('text')){ h.text = v('text').value; h.points = v('points').value; } toast('Section saved'); rerender(); }); }
  else if(el = t.closest('[data-bedit]')){ editBanner(+el.dataset.bedit); }
  else if(el = t.closest('[data-fedit]')){ const f = S.faqs.find(x=>x.id==el.dataset.fedit); modal('Edit question', faqForm(f), m => { const v = readFaq(m); if(!faqOk(v, f)) return false; Object.assign(f, v); toast('Question saved'); rerender(); }); }
  else if(el = t.closest('[data-fdel]')){ const f = S.faqs.find(x=>x.id==el.dataset.fdel); modal('Delete question?', `<p>“${esc(f.q)}” will be removed from the FAQ page.</p>`, () => { S.faqs = S.faqs.filter(x=>x!==f); toast('Question deleted'); rerender(); }, 'Delete'); }
  else if(el = t.closest('[data-rmstrip]')){ syncHF(); if(HF().header.strip.length<2) return toast('Keep at least one message'); HF().header.strip.splice(+el.dataset.rmstrip,1); rerender(); }
  else if(el = t.closest('[data-fladd]')){ footerLink(+el.dataset.fladd); }
  else if(el = t.closest('[data-fledit]')){ const [ci,li] = el.dataset.fledit.split('|').map(Number); footerLink(ci, li); }
  else if(el = t.closest('[data-flrm]')){ const [ci,li] = el.dataset.flrm.split('|').map(Number), l = HF().footer.cols[ci].links[li];
    modal('Remove footer link?', `<p>“${esc(l[0])}” will be removed from the footer.</p>`, () => { syncHF(); HF().footer.cols[ci].links.splice(li,1); dirty = true; toast('Link removed – click Save changes to publish it'); rerender(); }, 'Remove'); }
  else if(el = t.closest('[data-fmove]')){ const f = S.faqs.find(x=>x.id==el.dataset.fmove), same = S.faqs.filter(x => x.c===f.c), o = same[same.indexOf(f) + (+el.dataset.d)];
    if(o){ const a = S.faqs.indexOf(f), b = S.faqs.indexOf(o); [S.faqs[a], S.faqs[b]] = [S.faqs[b], S.faqs[a]]; rerender(); } }
  else if(el = t.closest('[data-mmove]')){ syncHF(); const i = +el.dataset.mmove, j = i + (+el.dataset.d); [HF().header.menu[i], HF().header.menu[j]] = [HF().header.menu[j], HF().header.menu[i]]; rerender(); }
  else if(el = t.closest('[data-rmmenu]')){ syncHF(); HF().header.menu.splice(+el.dataset.rmmenu,1); rerender(); }
  else if(el = t.closest('[data-rmslab]')){ if(SH().slabs.length<2) return toast('Keep at least one weight slab'); SH().slabs.splice(+el.dataset.rmslab,1); rerender(); }
  else if(el = t.closest('[data-bt]')){ bt.tab = el.dataset.bt; rerender(); }
  else if(el = t.closest('[data-rt]')){ rt = el.dataset.rt; rerender(); }
  else if(el = t.closest('[data-wo]')){ writeOff(+el.dataset.wo); }
  else if(el = t.closest('[data-ret]')){ reviewClaim(el.dataset.ret); }
  else if(el = t.closest('[data-cartsend]')){ cartRemind(el.dataset.cartsend); }
  else if(el = t.closest('[data-var]')){ const b = document.querySelector('#tform [name=body]'); const p = b.selectionStart ?? b.value.length; b.value = b.value.slice(0,p) + el.dataset.var + b.value.slice(p); b.focus(); b.dispatchEvent(new Event('input',{bubbles:true})); }
});
document.addEventListener('change', e => {
  const t = e.target, d = t.dataset;
  if(t.id==='pcat'){ pf.cat = t.value; rerender(); }
  else if(d.osel){ t.checked ? of.sel.add(d.osel) : of.sel.delete(d.osel); rerender(); }
  else if(t.matches('[data-oselall]')){ document.querySelectorAll('[data-osel]').forEach(c => t.checked ? of.sel.add(c.dataset.osel) : of.sel.delete(c.dataset.osel)); rerender(); }
  else if(t.id==='ocourier'){ const x = $('#oother'); x.style.display = t.value==='Other' ? '' : 'none'; if(t.value==='Other') x.focus(); }
  else if(t.id==='welcomecp'){ S.welcome = t.value; toast(t.value ? `Website and emails now show ${t.value}` : 'No welcome coupon shown'); rerender(); }
  else if(t.closest && t.closest('#taxform')){ const x = $('#invprev'); if(x) x.innerHTML = invPrev(readTaxForm()); }
  else if(t.id==='rperiod'){ rp = t.value; rerender(); }
  else if(t.id==='orange'){ of.range = t.value; rerender(); }
  else if(t.id==='ofrom' || t.id==='oto'){ of[t.id==='ofrom'?'from':'to'] = t.value; if(of.from && of.to && of.from > of.to){ toast('“From” date is after the “To” date'); } rerender(); }
  else if(t.id==='lowat'){ S.lowAt = Math.max(0, Math.floor(+t.value)||0); toast(`Low-stock level set to ${S.lowAt} – used on the dashboard and for alerts`); rerender(); }
  else if(d.catshow){ const c = S.cats.find(c=>c.id===d.catshow), n = S.products.filter(p=>p.cat===c.id && p.status==='Published').length; c.show = t.checked;
    toast(t.checked ? 'Category shown on the website' : `Category hidden – its ${n} published product${n===1?'':'s'} and menu links are hidden too`); rerender(); }
  else if(d.hon!==undefined){ S.home[+d.hon].on = t.checked; toast(t.checked?'Section shown on the home page':'Section hidden from the home page'); }
  else if(d.bon!==undefined){ S.banners[+d.bon].on = t.checked; toast(t.checked?'Slide shown':'Slide hidden'); }
  else if(d.fhome){ const f = S.faqs.find(x=>x.id==d.fhome);
    if(t.checked && !f.on){ t.checked = false; return toast('Publish the question first'); }
    if(t.checked && homeFaqs(f).length>=5){ t.checked = false; return toast('Up to 5 questions can show on the homepage'); }
    f.home = t.checked; rerender(); }
  else if(d.fon){ const f = S.faqs.find(x=>x.id==d.fon); f.on = t.checked; if(!f.on) f.home = false; toast(t.checked?'Published':'Unpublished – also removed from the homepage'); rerender(); }
  else if(d.alert){ const k = d.alert;
    if(k==='browser' && t.checked){
      if(!('Notification' in window)){ t.checked = false; return toast('This browser does not support notifications'); }
      Notification.requestPermission().then(r => { S.alerts.browser = r==='granted'; t.checked = S.alerts.browser; toast(S.alerts.browser ? 'Browser notifications on' : 'Permission not given. Allow notifications for this site in the browser settings.'); });
      return; }
    S.alerts[k] = t.checked; toast(`${k==='sound'?'Sound':'Browser notification'} ${t.checked?'on':'off'}`); }
  else if(d.block){ cust(d.block).blocked = t.checked; toast(t.checked?'Customer blocked':'Customer unblocked'); }
  else if(d.sh){ shSync(t); }
  else if(d.slab){ const [i,k] = d.slab.split('|'); SH().slabs[i][k] = +t.value; $('#shipex').innerHTML = shipExample(); }
  else if(t.name==='free' && t.closest('#shform')){ SH().free = +t.value; $('#shipex').innerHTML = shipExample(); }
  else if(t.name==='extra' && t.closest('#shform')){ SH().extraPerKg = +t.value; $('#shipex').innerHTML = shipExample(); }
  else if(d.stk){ t.classList.toggle('zero', +t.value<=0); t.classList.toggle('low', +t.value>0 && +t.value<=S.lowAt); invEd[d.stk] = t.value; }
});
document.addEventListener('input', e => {
  const t = e.target;
  if(t.id==='pq'){ pf.q = t.value; refocus(() => rerender(), 'pq'); }
  else if(t.id==='oq'){ of.q = t.value; refocus(() => rerender(), 'oq'); }
  else if(t.id==='iq'){ inv.q = t.value; refocus(() => rerender(), 'iq'); }
  else if(t.id==='cq'){ cq = t.value; refocus(() => rerender(), 'cq'); }
  else if(t.id==='bq'){ bt.q = t.value; refocus(() => rerender(), 'bq'); }
  else if(t.id==='vurl'){ $('#vprev').innerHTML = videoPrev(ytId(t.value), (document.querySelector('#pform [name=name]')||{}).value); }
  else if(t.closest('#tform')){ const f = $('#tform'); $('#tprev').innerHTML = tplPrev({subject:f.querySelector('[name=subject]').value, body:f.querySelector('[name=body]').value}); }
  else if(t.id==='gsearch'){ /* prototype: global search jumps to orders */ }
});
document.addEventListener('keydown', e => { if(e.key==='Enter' && e.target.id==='gsearch'){ const q = e.target.value.trim(); if(q) location.hash = '#/search/' + encodeURIComponent(q); } if(e.key==='Escape') document.querySelector('.modal')?.remove(); });
function refocus(fn, id){ const el = document.getElementById(id), p = el.selectionStart; fn(); const n = document.getElementById(id); n.focus(); n.setSelectionRange(p,p); }

/* product form helpers: keep typed values when the form is re-drawn */
let draft = null;
function formProd(){ const f = $('#pform'); if(!f) return null; if(!draft || draft.id!==f.dataset.id) draft = JSON.parse(JSON.stringify(f.dataset.id==='new' ? {id:'new', images:[], sizes:[]} : prod(f.dataset.id))); readProd(f, draft); return draft; }
function readProd(f, p){
  ['name','short','desc','ingredients','howto','storage','life','nutrition','fssai','video','seoTitle','seoDesc','status','cat','badge','slug'].forEach(k => { const el = f.querySelector(`[name=${k}]`); if(el) p[k] = el.value; });
  const fe = f.querySelector('[name=featured]'); if(fe) p.featured = fe.checked;
  const fs = f.querySelector('[name=freeShip]'); if(fs) p.freeShip = fs.checked;
  p.sizes = [...f.querySelectorAll('tr[data-k]')].map(tr => ({w:tr.querySelector('[name=w]').value, g:+tr.querySelector('[name=g]').value, mrp:+tr.querySelector('[name=mrp]').value, price:+tr.querySelector('[name=price]').value, sku:tr.querySelector('[name=sku]').value.trim().toUpperCase(), orig:tr.dataset.orig||'', stock:+tr.querySelector('[name=stock]').value}));
}
function keepForm(){ const y = scrollY; $('#page').innerHTML = V.product(draft.id); scrollTo(0,y); }

/* product checks before save; returns the first problem, or '' */
function prodError(p){
  if(!p.name.trim()) return 'Enter the product name';
  if(!p.sizes.length) return 'Add at least one pack size';
  const own = new Set();
  const others = new Set(S.products.filter(x => x.id!==p.id).flatMap(x => x.sizes.map(s => s.sku.trim().toUpperCase())));
  for(const s of p.sizes){
    const n = s.w.trim() || 'a pack size';
    if(!s.w.trim()) return 'Every pack size needs a name, e.g. 250g';
    if(!(s.g > 0)) return `Enter the weight in grams for ${n}`;
    if(!(s.price > 0)) return `Enter the selling price for ${n}`;
    if(s.mrp && s.mrp < s.price) return `${n}: selling price cannot be more than MRP`;
    if(s.stock < 0 || !Number.isInteger(s.stock)) return `${n}: stock must be 0 or a whole number`;
    const sku = s.sku.trim().toUpperCase();
    if(!sku) return `${n}: enter a SKU`;
    if(own.has(sku) || others.has(sku)) return `SKU ${sku} is already used`;
    own.add(sku);
  }
  if(new Set(p.sizes.map(s => s.w.trim().toLowerCase())).size !== p.sizes.length) return 'Two pack sizes have the same name';
  /* pack sizes in past orders are linked by SKU: they cannot be removed or get a new SKU */
  const kept = new Set(p.sizes.map(s => s.sku.trim().toUpperCase()));
  const lost = [...new Set(S.orders.flatMap(o => o.items.filter(x => x.pid===p.id).map(x => x.sku)))].find(k => !kept.has(k));
  if(lost) return `SKU ${lost} is in past orders, so it must stay. Set its stock to 0 to stop selling it.`;
  if(p.status==='Published' && !p.images.length) return 'Add at least one image before publishing';
  const sl = (p.slug || '').trim() || slug(p.name); p.slug = sl;
  if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(sl)) return 'URL: small letters, numbers and dashes only';
  if(S.products.some(x => x.id!==p.id && (x.slug || slug(x.name))===sl)) return 'Another product already uses this URL';
  if(p.video.trim() && !ytId(p.video)) return 'Video: paste a YouTube link (youtube.com/watch?v=… or youtu.be/…)';
  return '';
}
/* packs of a product in this month's paid orders (cancelled and refunded left out) */
const soldIn = id => S.orders.filter(o => live(o) && inMonth(o.date)).reduce((a,o) => a + o.items.filter(x=>x.pid===id).reduce((b,x)=>b+x.qty,0), 0);
const inOrders = id => S.orders.filter(o => o.items.some(x => x.pid===id)).length;
/* coupon checks before save; returns the first problem, or '' */
function couponError(c, self){
  if(!/^[A-Z0-9]{3,15}$/.test(c.code)) return 'Code: 3 to 15 letters or numbers, no spaces';
  if(S.coupons.some(x => x!==self && x.code===c.code)) return `Code ${c.code} already exists`;
  if(!(c.value > 0)) return 'Enter a discount of more than 0';
  if(c.type==='Percentage' && c.value > 90) return 'A percentage discount can be at most 90%';
  if(!(c.min >= 0)) return 'Minimum order cannot be negative';
  if(c.type==='Fixed amount' && c.min && c.value >= c.min) return 'A fixed discount must be less than the minimum order amount';
  if(c.type==='Fixed amount' && !c.min) return 'Set a minimum order for a fixed-amount coupon, so the total never goes to ₹0';
  if(!c.from) return 'Choose a start date';
  if(c.to && c.to < c.from) return 'End date is before the start date';
  return '';
}
function readCoupon(m){ const v = n => m.querySelector(`[name=${n}]`); return {code:v('code').value.toUpperCase().trim(), desc:v('desc').value, type:v('type').value, value:+v('value').value, min:+v('min').value, limit:v('limit').value, from:v('from').value, to:v('to').value, active:v('active').checked}; }
function readFaq(m){ const v = n => m.querySelector(`[name=${n}]`); return {c:v('c').value, q:v('q').value, a:v('a').value, on:v('on').checked, home:v('home').checked}; }
function editBanner(i){
  const b = S.banners[i];
  const dates = `<div class="f2" style="margin-bottom:18px">${field('Start date <em>(optional)</em>', inp(b.from||'','type="date" data-s="from"'))}${field('End date <em>(optional)</em>', inp(b.to||'','type="date" data-s="to"'), 'Leave both empty to keep the slide always on. Useful for offers like Pongal or Diwali.')}</div><div class="hint" style="margin:-8px 0 14px">In the texts, {free_shipping} shows ${rs(S.ship.free)} and {welcome_coupon} shows ${esc(S.welcome||'nothing')}, and they update by themselves.</div>`;
  const body = dates + (b.type==='trio' ? b.cards.map((c,k) => `<div data-card="${k}">${bannerFields(c, 'Card '+(k+1))}</div>`).join('<hr style="border:0;border-top:1px solid var(--line);margin:18px 0">') : `<div data-card="x">${bannerFields(b, '', true)}</div>`);
  const m = modal(`Slide ${i+1}`, body, m => {
    const from = m.querySelector('[data-s=from]').value, to = m.querySelector('[data-s=to]').value;
    if(from && to && from > to){ toast('End date is before the start date'); return false; }
    b.from = from; b.to = to;
    m.querySelectorAll('[data-card]').forEach(box => { const tgt = box.dataset.card==='x' ? b : b.cards[+box.dataset.card]; box.querySelectorAll('[data-f]').forEach(inp => tgt[inp.dataset.f] = inp.value); });
    toast('Slide saved'); rerender(); });
  m.querySelector('.box').style.maxWidth = '720px';
}

function act(a, el){
  const page = cur();
  switch(a){
    case 'soon': toast(el.dataset.msg || 'Prototype only'); break;
    case 'back': history.length > 1 ? history.back() : (location.hash = '#/dashboard'); break;
    case 'pickimg': toast('Image picker opens here (prototype)'); break;
    case 'addsize': { const p = formProd(); p.sizes.push({w:'', g:0, mrp:0, price:0, sku:'', stock:0}); keepForm(); break; }
    case 'delprod': { const p = prod($('#pform').dataset.id); const n = inOrders(p.id);
      if(n) modal('Archive product?', `<p><b>${esc(p.name)}</b> is in ${n} order${n>1?'s':''}, so it cannot be deleted.</p><p class="hint" style="margin-top:8px">Archiving hides it from the website and keeps it for past orders, invoices and reports. You can restore it later by setting the status back to Published.</p>`,
        () => { dirty = false; p.status = 'Archived'; p.featured = false; draft = null; toast('Product archived'); location.hash = '#/products'; }, 'Archive');
      else modal('Delete product?', `<p><b>${esc(p.name)}</b> has no orders and will be deleted permanently.</p>`, () => { dirty = false; S.products = S.products.filter(x=>x!==p); draft = null; toast('Product deleted'); location.hash = '#/products'; }, 'Delete');
      break; }
    case 'save': save(page); break;
    case 'saveorder': { const o = S.orders.find(x=>x.id===location.hash.split('/')[2]); const st = $('#ostatus').value, tr = $('#otrack').value.trim(); let co = $('#ocourier').value;
      if(co==='Other'){ co = $('#oother').value.trim(); if(!co) return toast('Type the courier name'); }
      if(FLOW.indexOf(st) < FLOW.indexOf(o.status)) return toast('Status cannot go backwards');
      if(['Shipped','Delivered'].includes(st) && (!co || !tr)) return toast(`Add the courier and tracking number to mark it ${st}`);
      if(o.shipment && (co!==o.shipment.courier || tr!==o.shipment.awb)) return toast(`This order has a Shiprocket shipment (${o.shipment.courier}, AWB ${o.shipment.awb}). Cancel the shipment first to use another courier.`);
      if(st===o.status && co===o.courier && tr===o.tracking) return toast('No changes');
      FLOW.slice(1, FLOW.indexOf(st)+1).forEach(x => { if(!o.hist[x]) o.hist[x] = now(); });   /* a skipped step gets the same time */
      Object.assign(o, {status:st, courier:co, tracking:tr}); toast(`Order #${o.id} updated to ${st}`); refreshShell(); break; }
    case 'saveprofile': { const n = $('#pname').value.trim(), em = $('#pemail').value.trim();
      if(!n) return toast('Enter your name'); if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return toast('Check the email address');
      Object.assign(S.admin, {name:n, email:em}); toast('Profile saved'); refreshShell(); break; }
    case 'savepw': { const [a,b,c] = ['#pw0','#pw1','#pw2'].map(x => $(x).value);
      if(!a) return toast('Enter your current password'); if(b.length<10 || !/[a-z]/i.test(b) || !/\d/.test(b)) return toast('New password: at least 10 characters, with letters and numbers');
      if(b!==c) return toast('The new passwords do not match'); if(a===b) return toast('Choose a password different from the current one');
      ['#pw0','#pw1','#pw2'].forEach(x => $(x).value = ''); toast('Password changed (prototype)'); break; }
    case 'testalert': newOrderAlert(S.orders[0], true); break;
    case 'bulkclear': of.sel.clear(); rerender(); break;
    case 'bulkslips': slipsModal(S.orders.filter(o => of.sel.has(o.id))); break;
    case 'bulkpack': { const picked = S.orders.filter(o => of.sel.has(o.id)); const ok = picked.filter(o => o.status==='Pending');
      if(!ok.length) return toast('None of the selected orders is Pending');
      ok.forEach(o => { o.status = 'Packed'; o.hist.Packed = now(); }); of.sel.clear();
      toast(`${ok.length} order${ok.length>1?'s':''} marked Packed` + (picked.length>ok.length ? ` · ${picked.length-ok.length} skipped (not Pending)` : '')); refreshShell(); break; }
    case 'oneslip': slipsModal([S.orders.find(x=>x.id===location.hash.split('/')[2])]); break;
    case 'addnote': { const o = S.orders.find(x=>x.id===location.hash.split('/')[2]); const v = $('#onote').value.trim(); if(!v) return toast('Type a note first');
      o.notes.push({t:v, d:now()}); toast('Note added'); route(); break; }
    case 'verifypay': { const o = S.orders.find(x => x.id===(el.dataset.id || location.hash.split('/')[2])); if(!o || o.status!=='To verify') return;
      modal(`Verify payment for #${o.id}?`, `<p>Order total <b>${rs2(o.total)}</b> · UPI reference <span class="code">${o.txn}</span>.</p>
        <div style="margin-top:12px">${field('Amount you see credited in your bank app', inp('', 'name="recv" type="number" step="0.01" min="0" placeholder="e.g. ' + o.total + '"'))}</div>
        <label style="display:flex;gap:8px;align-items:flex-start;margin-top:12px"><input type="checkbox" id="vok"><span>Yes, I found this reference in my own bank / UPI app (not a screenshot).</span></label>`, m => {
        const recv = Math.round(+m.querySelector('[name=recv]').value*100)/100;
        if(!(recv > 0)){ toast('Enter the amount you see in your bank app'); return false; }
        if(recv !== Math.round(o.total*100)/100){ toast(`${rs2(recv)} is not the order total ${rs2(o.total)}. Use Reject, then send the ${rs2(recv)} back by UPI.`); return false; }
        if(!m.querySelector('#vok').checked){ toast('Tick the box after checking your bank app'); return false; }
        Object.assign(o, {status:'Pending', pay:'Paid', recv, hist:{Pending:now()}, inv:S.invNext++});
        o.items.forEach(x => { const sz = sizeOf(x); if(sz){ S.stockLog.unshift({d:now(), pid:x.pid, w:sz.w, from:sz.stock, to:sz.stock-x.qty, reason:`Order #${o.id} paid (UPI verified)`}); x.alloc = stockOut(x.pid, sz, x.qty).alloc; } });
        toast(`Payment verified – order #${o.id} is ready to pack; the customer is emailed`); refreshShell(); }, 'Verify'); break; }
    case 'rejectpay': { const o = S.orders.find(x => x.id===(el.dataset.id || location.hash.split('/')[2])); if(!o || o.status!=='To verify') return;
      modal(`Reject payment for #${o.id}?`, `<p>${esc(cust(o.cust).name)} sent UPI reference <span class="code">${o.txn}</span> for <b>${rs2(o.total)}</b>.</p>
        <div style="margin-top:12px">${field('Reason (sent to the customer)', sel(['No payment with this reference in my bank app','The amount received is different'], '', 'name="why"'))}</div>
        <div class="hint" style="margin-top:8px">The order goes back to waiting for payment and the items are kept again for ${S.pay.payMin} minutes. The customer is emailed and can send the right reference (${S.pay.tries} tries in all; after that the order is cancelled). If a different amount did arrive, send it back by UPI.</div>`, m => {
        const why = m.querySelector('[name=why]').value; S.rejected.unshift({txn:o.txn, ord:o.id, cust:o.cust, amount:o.total, date:now(), note:why, o});
        S.orders.splice(S.orders.indexOf(o), 1); toast(`Rejected – ${cust(o.cust).name} is asked to send the right reference. If the money shows up later, use Check again under Payments.`);
        if(location.hash.startsWith('#/orders/')) location.hash = '#/verify'; refreshShell(); }, 'Reject'); break; }
    case 'recheck': { const r = S.rejected.find(x => x.txn===el.dataset.utr); if(!r) return;
      modal('Check this payment again?', `<p>Use this when the money for UPI reference <span class="code">${r.txn}</span> (${rs2(r.amount)}, order #${r.ord}) shows up in your bank app after you rejected it.</p><p class="hint" style="margin-top:8px">It goes back to Payments to verify, and the items are held again if they are still in stock.</p>`, () => {
        S.rejected.splice(S.rejected.indexOf(r), 1);
        if(r.o && !S.orders.includes(r.o)){ Object.assign(r.o, {status:'To verify', pay:'To verify', sent:now()}); S.orders.unshift(r.o); location.hash = '#/verify'; }
        else toast(`Order #${r.ord} is not in this sample. In the live panel it moves back to Payments to verify.`);
        refreshShell(); }, 'Check again'); break; }
    case 'cancelorder': case 'refundorder': { const o = S.orders.find(x=>x.id===location.hash.split('/')[2]); const refund = a==='refundorder';
      const si = FLOW.indexOf(o.status);
      if(o.repl && refund) return toast('This is a free replacement: there is nothing to refund.');
      const openC = S.returns.find(r => r.order===o.id && r.st==='Requested'); if(openC) return toast(`Claim ${openC.id} on this order is waiting. Decide it first under Returns & claims.`);
      if(refund && refundable(o) <= 0) return toast('Nothing is left to refund on this order');
      if(!refund && si > 1) return toast('Shipped orders cannot be cancelled. Use Refund.');
      if(refund && si < 2) return toast('Not shipped yet. Use Cancel order.');
      const backQ = x => x.qty - claimedQty(o, x.sku), list = o.items.filter(x => backQ(x) > 0).map(x=>`${esc(pv(x.pid).name)} ${x.w} +${backQ(x)}`).join(', ') || 'nothing (all packs were claimed)';
      const rrefF = o.repl ? '' : `<div style="margin-top:12px">${field('UPI reference of your refund', inp('', 'name="rref" inputmode="numeric" maxlength="12" placeholder="12 digits, from your bank app"'), `Send the money first from your bank / UPI app to the account that paid (UPI ref ${o.txn}).`)}</div>`;
      modal(refund?'Refund this order?':'Cancel this order?', `<p>${refund?`Send ${rs2(refundable(o))} back to the customer by UPI.${claimRefund(o) || replValue(o) ? ` (Already settled through claims: ${rs2(claimRefund(o) + replValue(o))}.)` : ''}`:o.repl?'The free replacement will be cancelled.':`The order will be cancelled. Send ${rs2(o.total)} back to the customer by UPI.`}${!refund && o.shipment ? ` The Shiprocket shipment (AWB ${o.shipment.awb}) is cancelled too.` : ''}</p>` +
        (refund ? `<label style="display:flex;gap:8px;align-items:flex-start;margin-top:12px"><input type="checkbox" id="restock"><span>The items came back to us. Add them back to stock: ${list}.</span></label>`
                : `<p class="hint" style="margin-top:8px">The items go back into stock: ${list}.</p>`) + rrefF,
        m => { const rref = o.repl ? '' : m.querySelector('[name=rref]').value.trim();
          if(!o.repl && !/^\d{12}$/.test(rref)){ toast('Enter the 12-digit UPI reference of the money you sent back'); return false; }
          const back = !refund || m.querySelector('#restock').checked;
          const missed = []; if(back) o.items.forEach(x => { const s = sizeOf(x), q = backQ(x); if(q <= 0) return; if(s){ S.stockLog.unshift({d:now(), pid:x.pid, w:s.w, from:s.stock, to:s.stock+q, reason:`Order #${o.id} ${refund?'refunded, items returned':'cancelled'}`}); stockIn(x.pid, s, q, x.alloc); } else missed.push(`${pv(x.pid).name} ${x.w}`); });
          const amt = refundable(o); Object.assign(o, {status:refund?'Refunded':'Cancelled', restocked:back});
          if(o.repl) o.hist[o.status] = now(); else { Object.assign(o, {pay:'Refunded', refund:{id:rref, d:now(), amount:amt}}); o.hist[o.status] = o.refund.d; }
          if(!refund && o.shipment){ o.notes.push({t:`Shiprocket shipment cancelled (AWB ${o.shipment.awb}).`, d:now()}); o.shipment = null; }
          if(!refund){ o.courier = ''; o.tracking = ''; }
          if(o.repl){ const r = S.returns.find(x => x.id===o.claim); if(r){ Object.assign(r, {st:'Requested', res:'', repl:''}); r.note = (r.note ? r.note + ' ' : '') + `(Replacement #${o.id} was cancelled; decide again.)`; } }
          toast(`Order ${o.status.toLowerCase()}` + (!back ? '' : missed.length ? ` – stock added back, except ${missed.join(', ')} (no longer on sale)` : ' – stock added back')); refreshShell(); }, refund?'Refund':'Cancel order'); break; }
    case 'addcat': modal('Add category', catForm({id:'', name:'', tag:'', desc:'', img:'img/cat-herbal-700.webp'}), m => { const n = m.querySelector('[name=name]').value.trim(); if(!n){ toast('Enter a name'); return false; } const id = slug(m.querySelector('[name=id]').value || n); if(!id){ toast('Type the web address in English letters, e.g. millets'); return false; }
      if(S.cats.some(c => c.name.toLowerCase()===n.toLowerCase())){ toast(`A category called ${n} already exists`); return false; } if(S.cats.some(c => c.id===id)){ toast(`The address ${id} is already used by another category`); return false; }
      S.tax.rates.push({cat:id, hsn:'', rate:5}); S.cats.push({id, name:n, tag:m.querySelector('[name=tag]').value, desc:m.querySelector('[name=desc]').value, img:'img/cat-herbal-700.webp', show:true, order:S.cats.length+1}); toast('Category added. Set its GST rate under Tax & GST.'); rerender(); }); break;
    case 'addcoupon': modal('Create coupon', couponForm({code:'', desc:'', type:'Percentage', value:10, min:0, limit:'1 per customer', from:'2026-12-07', to:'2026-12-31', active:true, used:0}), m => { const c = readCoupon(m), err = couponError(c); if(err){ toast(err); return false; } S.coupons.unshift({...c, used:0}); toast('Coupon created'); rerender(); }); break;
    case 'addfaq': modal('Add question', faqForm({c:fcat==='All'?S.faqCats[0]:fcat, q:'', a:'', on:true, home:false}), m => { const f = readFaq(m); if(!faqOk(f)) return false; S.faqs.push({...f, id:Date.now()}); toast('Question added'); rerender(); }); break;
    case 'faqcats': listModal('FAQ categories', S.faqCats, c => S.faqs.filter(f=>f.c===c).length, 'question'); break;
    case 'blogcats': listModal('Blog categories', S.blogCats, c => S.blogs.filter(b=>b.cat===c).length, 'post'); break;
    case 'delblog': { const b = S.blogs.find(x=>x.id===$('#bform').dataset.id); modal('Delete post?', `<p>“${esc(b.title)}” will be removed from the website.</p>`, () => { dirty = false; S.blogs = S.blogs.filter(x=>x!==b); toast('Post deleted'); location.hash = '#/blog'; }, 'Delete'); break; }
    case 'addstrip': syncHF(); if(HF().header.strip.length>=6) return toast('Up to 6 messages'); HF().header.strip.push(''); rerender(); break;
    case 'addmenu': syncHF(); HF().header.menu.push(['','']); rerender(); break;
    case 'receive': receiveModal(); break;
    case 'csvimport': csvModal(); break;
    case 'editaddr': editAddr(curOrder()); break;
    case 'createship': shipModal(curOrder()); break;
    case 'label': { const o = curOrder(); modal(`Shipping label · #${o.id}`, labelHtml(o), () => { toast('Sent to printer (prototype)'); }, 'Print'); break; }
    case 'cancelship': { const o = curOrder(); if(o.status!=='Packed') return toast('The parcel has left; it cannot be cancelled here');
      modal('Cancel shipment?', `<p>The ${esc(o.shipment.courier)} shipment (AWB ${o.shipment.awb}) is cancelled on Shiprocket and the pickup is removed. The order stays Packed, so you can book again.</p>`, () => {
        o.notes.push({t:`Shiprocket shipment cancelled (AWB ${o.shipment.awb}).`, d:now()}); o.shipment = null; o.courier = ''; o.tracking = ''; toast('Shipment cancelled'); route(); }, 'Cancel shipment'); break; }
    case 'bulkship': { if(S.ship.sr.mode!=='Shiprocket') return toast('Turn on Shiprocket under Settings › Shipping first');
      const picked = S.orders.filter(o => of.sel.has(o.id)), ok = picked.filter(o => !shipBlock(o)), skip = picked.filter(o => shipBlock(o));
      if(!ok.length) return toast(`No shipment booked: ${shipBlock(skip[0])}`);
      ok.forEach(o => { const g = orderGrams(o) + S.ship.sr.pack; bookShip(o, g, S.ship.sr.dims, rateFor(g, o.pin)[0]); });
      of.sel.clear(); toast(`${ok.length} shipment${ok.length>1?'s':''} booked with the cheapest courier` + (skip.length ? ` · ${skip.length} skipped (${shipBlock(skip[0])}${skip.length>1?', …':''})` : '')); rerender(); break; }
    case 'bulklabels': { const l = S.orders.filter(o => of.sel.has(o.id) && o.shipment);
      if(!l.length) return toast('None of the selected orders has a shipment. Create shipments first.');
      const m = modal(`Labels & manifest (${l.length})`, l.map(labelHtml).join('') + manifestHtml(l), () => { toast('Sent to printer (prototype)'); }, 'Print'); m.querySelector('.box').style.maxWidth = '640px'; break; }
    case 'logclaim': claimModal(cur()==='orders' ? curOrder() : undefined); break;
    case 'retsettings': modal('Claim window', field('Customers can claim within', `<div class="ig" style="max-width:200px">${inp(S.returnDays, 'name="d" type="number" min="1" max="30"')}<span>days of delivery</span></div>`, 'Food claims: damaged, wrong, missing or expired items, with photos.'), m => {
      const d = +m.querySelector('[name=d]').value; if(!Number.isInteger(d) || d < 1 || d > 30){ toast('Enter 1 to 30 days'); return false; } S.returnDays = d; toast(`Claim window set to ${d} days. Update the Refund Policy page to match.`); rerender(); }); break;
    case 'cartsettings': { const R = S.recover;
      modal('Cart reminder settings', `<div class="f">${swRow('Send reminders automatically', '', R.on, 'name="on"')}
        <div class="f2">${field('First email after', sel([['1','1 hour'],['2','2 hours'],['4','4 hours']], String(R.first), 'name="first"'))}${field('Second reminder after', sel([['0','No second reminder'],['12','12 hours'],['24','24 hours'],['48','48 hours']], String(R.second), 'name="second"'))}</div>
        ${field('Second reminder by', sel(['Email','WhatsApp'], R.ch, 'name="ch"'), S.notify.waOn ? '' : 'WhatsApp needs a provider under Notifications & emails')}
        ${field('Coupon in the reminder', sel([['','No coupon'], ...S.coupons.filter(c => couponState(c)==='Active' && c.code!==S.welcome).map(c => [c.code, `${c.code} – ${c.desc}`])], R.coupon, 'name="cp"'), 'Only active coupons. The welcome coupon is left out: it works on a first order only.')}</div>`, m => {
        const v = n => m.querySelector(`[name=${n}]`), x = {on:v('on').checked, first:+v('first').value, second:+v('second').value, ch:v('ch').value, coupon:v('cp').value};
        if(x.second && x.ch==='WhatsApp' && !S.notify.waOn){ toast('Turn on WhatsApp under Notifications & emails first, or send the second reminder by email'); return false; }
        Object.assign(S.recover, x); toast('Reminder settings saved'); rerender(); }); break; }
    case 'pintest': { document.querySelectorAll('#shform [data-sh]').forEach(shSync); const v = $('#pintest').value.trim(), r = pinOk(v, SH().pins);
      $('#pinres').innerHTML = r.ok ? `<b style="color:var(--g7)">${ic('check')} We deliver to ${esc(v)}</b> (${r.why}) · ${esc(pinState(v))}` : `<b style="color:var(--red)">Not delivered</b>: ${esc(r.why)}`; break; }
    case 'addslab': { const l = SH().slabs[SH().slabs.length-1]; SH().slabs.push([l[1]+1, l[1]+1000, l[2]+40]); rerender(); break; }
  }
}
/* footer links: pick a page of the site, or type an address */
const linkTargets = () => [['home.html','Home'],['category.html','Shop all'],['blog.html','Blog'],['faq.html','FAQ'],['account.html','My account'],['account.html#orders','Track order'],
  ...S.pages.map(p => [p.slug, 'Page: '+p.title]), ...S.cats.map(c => ['category.html?c='+c.id, 'Category: '+c.name])];
const linkWarn = u => { const p = S.pages.find(x => x.slug===u), c = S.cats.find(x => 'category.html?c='+x.id===u);
  return p && p.status!=='Published' ? ' · <span style="color:var(--gold)">page is a draft, link hidden</span>' : c && !c.show ? ' · <span style="color:var(--gold)">category hidden, link hidden</span>' : ''; };
function footerLink(ci, li){
  const c = HF().footer.cols[ci], cur = li===undefined ? ['',''] : c.links[li], known = linkTargets().some(([u]) => u===cur[1]);
  const m = modal(li===undefined ? `Add link to “${esc(c.t)}”` : 'Edit footer link', `<div class="f">${field('Link text', inp(cur[0],'name="l"'))}
    ${field('Goes to', sel([...linkTargets(), ['__custom','Other address…']], known ? cur[1] : cur[1] ? '__custom' : 'home.html', 'name="to"'))}
    <div id="flcustom" style="${known || !cur[1] ? 'display:none' : ''}">${field('Address', inp(known ? '' : cur[1],'name="u" placeholder="https://… or a page address"'))}</div></div>`,
    m => { const l = m.querySelector('[name=l]').value.trim(), to = m.querySelector('[name=to]').value, u = to==='__custom' ? m.querySelector('[name=u]').value.trim() : to;
      if(!l){ toast('Enter the link text'); return false; } if(!u){ toast('Enter the address'); return false; }
      syncHF(); if(li===undefined) c.links.push([l,u]); else c.links[li] = [l,u]; dirty = true; toast('Footer link changed – click Save changes to publish it'); rerender(); });
  m.querySelector('[name=to]').addEventListener('change', e => m.querySelector('#flcustom').style.display = e.target.value==='__custom' ? '' : 'none');
}
/* keep what was typed in the strip and menu rows before they are re-drawn */
function syncHF(){ document.querySelectorAll('[data-strip]').forEach(i => HF().header.strip[+i.dataset.strip] = i.value); document.querySelectorAll('[data-foot]').forEach(i => HF().footer[i.dataset.foot] = i.value); syncMenu(); }
/* keep what was typed in the menu rows before they are re-drawn */
function syncMenu(){ document.querySelectorAll('[data-menu]').forEach(i => { const [r,c] = i.dataset.menu.split('|'); HF().header.menu[r][c] = i.value; }); }
function listModal(title, arr, used, noun){
  const draw = () => arr.map((c,i) => `<div class="row" style="padding:8px 0"><div class="tx"><b>${esc(c)}</b><small>${used(c)} ${noun}${used(c)===1?'':'s'}</small></div><button class="btn btn-r btn-s" data-li="${i}">${ic('trash')}</button></div>`).join('') + `<div style="display:flex;gap:8px;margin-top:12px"><input class="in" id="newli" placeholder="New category"><button class="btn btn-g" data-liadd>Add</button></div>`;
  const m = modal(title, `<div id="lim">${draw()}</div>`, () => { rerender(); }, 'Done');
  m.addEventListener('click', e => { const d = e.target.closest('[data-li]'); if(d){ const c = arr[+d.dataset.li], n = used(c); if(n) return toast(`${n} ${noun}${n>1?'s':''} use “${c}”. Move them to another category first.`); if(arr.length<2) return toast('Keep at least one category'); arr.splice(+d.dataset.li,1); m.querySelector('#lim').innerHTML = draw(); } if(e.target.closest('[data-liadd]')){ const v = m.querySelector('#newli').value.trim(); if(v && arr.some(x=>x.toLowerCase()===v.toLowerCase())) return toast(`“${v}” already exists`); if(v){ arr.push(v); m.querySelector('#lim').innerHTML = draw(); } } });
}
function save(page){
  const was = dirty; dirty = false; const fail = m => { dirty = was; toast(m); };   /* a failed check keeps the page "unsaved" */
  if(page==='products'){ const p = formProd(); if(p.id==='new' && !p.images.length) p.images = [catImg(p.cat)];   /* prototype: the picker is a stand-in, so a new product gets a sample image */
    const err = prodError(p); if(err) return fail(err);
    const old = p.id==='new' ? null : prod(p.id);
    p.sizes.forEach(s => { const live = old && s.orig ? old.sizes.find(x => x.sku===s.orig) : null;
      if(live) s.stock = live.stock;   /* stock of an existing pack size only changes in Inventory or through orders */
      else if(s.stock > 0) S.stockLog.unshift({d:now(), pid:p.id==='new' ? null : p.id, w:s.w, from:0, to:s.stock, reason:'Opening stock (new pack size)', _p:p});
      if(!live && s.stock > 0) s._open = true; if(live && s.sku!==s.orig) renameSku(p.id, s.orig, s.sku);
      delete s.orig; });
    if(p.id==='new'){ p.id = slug(p.name)+'-'+Date.now().toString(36); S.products.unshift(p); }
    else S.products[S.products.findIndex(x=>x.id===p.id)] = p;
    S.stockLog.forEach(l => { if(l._p===p){ l.pid = p.id; delete l._p; } });
    p.sizes.forEach(s => { if(s._open){ newBatch(p.id, s.sku, 'OPENING', ymd(TODAY), ymd(addDays(TODAY, lifeDays(p))), s.stock); delete s._open; } });
    localStorage.setItem('mg_freeship', JSON.stringify(S.products.filter(x=>x.freeShip).map(x=>x.id)));
    draft = null; toast('Product saved'); location.hash = '#/products'; return; }
  if(page==='combo'){ const o = OF(), t = o.tiers;
    if(![o.rewardMin,o.rewardOff].every(n=>Number.isInteger(n) && n>=0)) return fail('Cart reward: enter whole numbers of 0 or more');
    let prev = [o.rewardMin, o.rewardOff];
    for(const [i,l] of (o.rewardMore||[]).entries()){
      if(!l.every(Number.isInteger) || l[0]<=prev[0] || l[1]<=prev[1]) return fail(`Reward level ${i+2}: a higher cart value and a bigger saving than the level before`);
      prev = l; }
    for(let i=0;i<t.length;i++){ const [n,v] = t[i];
      if(!Number.isInteger(n) || n<2 || n>10) return fail(`Level ${i+1}: items must be from 2 to 10`);
      if(!Number.isInteger(v) || v<1) return fail(`Level ${i+1}: enter the rupees off`);
      if(i && (n<=t[i-1][0] || v<=t[i-1][1])) return fail(`Level ${i+1}: more items and a bigger discount than the level above`); }
    localStorage.setItem('mg_offers', JSON.stringify(o)); Object.assign(MG.OFFERS, JSON.parse(JSON.stringify(o))); ofD = null; toast('Combo offers saved'); rerender(); return; }
  if(page==='inventory'){ const ch = Object.entries(invEd).map(([key,v]) => { const [id,k] = key.split('|'); return {i:{value:v}, p:prod(id), s:prod(id).sizes[k]}; }).filter(x => x.i.value!=='' && +x.i.value !== x.s.stock);
    if(!ch.length){ invEd = {}; toast('No changes'); return; }
    if(ch.some(x => !Number.isInteger(+x.i.value) || +x.i.value < 0)) return fail('Stock must be 0 or a whole number');
    const reason = $('#stkreason').value; if(!reason) return fail('Choose the reason for the change');
    if(reason==='Damaged or expired' && ch.some(x => +x.i.value > x.s.stock)) return fail('“Damaged or expired” can only lower stock. New stock is added with Receive stock.');
    if(reason==='Returned by customer' && ch.some(x => +x.i.value < x.s.stock)) return fail('“Returned by customer” can only add stock');
    ch.forEach(x => { const to = +x.i.value, d = to - x.s.stock; S.stockLog.unshift({d:now(), pid:x.p.id, w:x.s.w, from:x.s.stock, to, reason}); d > 0 ? stockIn(x.p.id, x.s, d) : stockOut(x.p.id, x.s, -d, false); }); invEd = {};
    toast(`Stock updated for ${ch.length} pack size${ch.length>1?'s':''} (${reason.toLowerCase()})`); rerender(); return; }
  if(page==='blog'){ const f = $('#bform'); const v = n => f.querySelector(`[name=${n}]`).value; if(!v('title').trim()) return fail('Enter a title');
    const data = {title:v('title'), short:v('short'), body:v('body'), points:v('points'), quote:v('quote'), status:v('status'), date:v('date'), cat:v('cat'), meta:v('meta').trim(), slug:slug(v('slug') || v('title'))};
    if(!data.date) return fail('Choose the publish date');
    if(!data.slug) return fail('Type the URL in English letters, e.g. ragi-recipes (needed when the title is in Tamil)');
    if(S.blogs.some(b => b.id!==f.dataset.id && ((b.slug||b.id)===data.slug || b.id===data.slug))) return fail('Another post already uses this URL. Change the title or the URL.');
    if(f.dataset.id==='new') S.blogs.unshift({...data, id:data.slug, img:'img/1792130910504-900.webp'}); else Object.assign(S.blogs.find(b=>b.id===f.dataset.id), data);
    toast(data.status!=='Published' ? 'Draft saved' : data.date > ymd(TODAY) ? `Post scheduled: it goes live on ${fmtD(dOnly(data.date))}` : 'Post published'); location.hash = '#/blog'; return; }
  if(page==='pages'){ const f = $('#pgform'); const p = S.pages.find(x=>x.id===f.dataset.id); const v = n => f.querySelector(`[name=${n}]`).value.trim(); const sl = v('slug').toLowerCase();
    if(!v('title')) return fail('Enter the page title');
    if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(sl)) return fail('URL: small letters, numbers and dashes only, e.g. about-us');
    if(S.pages.some(x => x!==p && x.slug===sl)) return fail('Another page already uses this URL');
    if(sl!==p.slug) S.footer.cols.forEach(c => c.links.forEach(l => { if(l[1]===p.slug) l[1] = sl; }));
    Object.assign(p, {title:v('title'), body:f.querySelector('[name=body]').value, status:v('status'), slug:sl, meta:v('meta')});
    if(p.status==='Draft' && S.footer.cols.some(c => c.links.some(l => l[1]===sl))){ p.updated = '2026-12-07'; toast('Page saved as Draft – its footer link is hidden until you publish it'); location.hash = '#/pages'; return; } p.updated = '2026-12-07'; toast('Page saved'); location.hash = '#/pages'; return; }
  if(page==='notifications' && $('#tform')){ const f = $('#tform'), t = S.tpl.find(x=>x.k===f.dataset.k);
    const txt = f.querySelector('[name=subject]').value + ' ' + f.querySelector('[name=body]').value, bad = (txt.match(/{[^}]*}/g) || []).filter(v => !VARS.includes(v));
    if(bad.length) return fail(`Unknown field ${bad[0]}. Use one of the fields below the message.`);
    const wrong = (txt.match(/{[a-z_]+}/g) || []).find(v => VAR_ONLY[v] && !VAR_ONLY[v].includes(t.k)); if(wrong) return fail(`${wrong} has no value in “${t.name}”. Use only the fields listed below the message.`);
    if(!f.querySelector('[name=subject]').value.trim()) return fail('Enter the subject'); t.subject = f.querySelector('[name=subject]').value; t.body = f.querySelector('[name=body]').value; toast('Message saved'); location.hash = '#/notifications'; return; }
  if(page==='notifications' && $('#nform')){ const f = $('#nform'), n = {}; f.querySelectorAll('[data-n]').forEach(i => n[i.dataset.n] = i.value.trim()); f.querySelectorAll('[data-nb]').forEach(i => n[i.dataset.nb] = i.checked);
    if(!n.fromName) return fail('Enter the “From” name');
    for(const k of ['fromEmail','replyTo','adminEmail']) if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(n[k])) return fail(`Check the email address: ${n[k]||'(empty)'}`);
    if(n.waOn && n.waProvider==='Not connected') return fail('Choose the WhatsApp provider, or turn WhatsApp messages off');
    if(n.waProvider==='Not connected') n.waProvider = '';
    Object.assign(S.notify, n);
    f.querySelectorAll('[data-tch]').forEach(i => { const [k,ch] = i.dataset.tch.split('|'); S.tpl.find(t=>t.k===k)[ch] = i.checked; });
    if(!S.notify.waOn) S.tpl.forEach(t => t.wa = false);
    toast('Notification settings saved'); rerender(); return; }
  if(page==='gateway'){ const f = $('#gwform'), v = n => +f.querySelector(`[name=${n}]`).value; const p = {payMin:v('payMin'), alertH:v('alertH'), tries:v('tries')};
    if(!(p.payMin >= 10 && p.payMin <= 120)) return fail('Keep items for 10 to 120 minutes');
    if(!(p.alertH >= 1 && p.alertH <= 48)) return fail('Reminder after 1 to 48 hours');
    if(!(p.tries >= 1 && p.tries <= 5) || p.tries % 1) return fail('Tries: 1 to 5');
    Object.assign(S.pay, p); toast('UPI payment settings saved'); rerender(); return; }
  if(page==='tax'){ const f = $('#taxform'), v = n => f.querySelector(`[name=${n}]`); const x = {registered:v('registered').checked, gstin:v('gstin').value.trim().toUpperCase(), legal:v('legal').value.trim(), state:v('state').value, inclusive:v('inclusive').checked, prefix:v('prefix').value.trim()};
    if(x.registered && !/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(x.gstin)) return fail('GSTIN has 15 characters, e.g. 33ABCDE1234F1Z5');
    const code = {'Tamil Nadu':'33','Karnataka':'29','Kerala':'32','Puducherry':'34','Andhra Pradesh':'37','Telangana':'36'}[x.state];
    if(x.registered && x.gstin.slice(0,2)!==code) return fail(`GSTIN for ${x.state} starts with ${code}. Check the GSTIN or the State.`);
    if(x.registered && !x.legal) return fail('Enter the legal business name, as on the GST certificate');
    if(!x.prefix) return fail('Enter an invoice number prefix');
    const hsn = [...f.querySelectorAll('[data-hsn]')].map(i => i.value.trim()); const bad = hsn.findIndex(h => h && !/^\d{4,8}$/.test(h));
    if(bad>=0) return fail(`${catName(S.tax.rates[bad].cat)}: HSN code has 4 to 8 digits`);
    if(x.registered && hsn.some(h => !h)) return fail('Enter the HSN code for every category');
    Object.assign(S.tax, x); S.tax.rates.forEach((r,i) => { r.hsn = hsn[i]; r.rate = +f.querySelector(`[data-rate="${i}"]`).value; }); toast('Tax settings saved'); rerender(); return; }
  if(page==='seo'){ const f = $('#seoform'), x = {}; f.querySelectorAll('[data-seo]').forEach(i => x[i.dataset.seo] = i.value.trim()); f.querySelectorAll('[data-seob]').forEach(i => x[i.dataset.seob] = i.checked);
    if(!x.title) return fail('Enter the site title');
    if(x.ga && !/^G-[A-Z0-9]{6,12}$/i.test(x.ga)) return fail('Google Analytics 4 ID looks like G-XXXXXXXXXX');
    if(x.pixel && !/^\d{15,16}$/.test(x.pixel)) return fail('Meta Pixel ID has 15 or 16 digits');
    Object.assign(S.seo, x); f.querySelectorAll('[data-seop]').forEach(i => S.seo.pages[+i.dataset.seop][2] = i.value.trim());
    toast(x.title.length>60 || x.desc.length>160 ? 'Saved. Note: Google may cut titles over 60 or descriptions over 160 characters.' : 'SEO settings saved'); rerender(); return; }
  if(page==='shipping'){ const f = $('#shform'), D = SH(); f.querySelectorAll('[data-sh]').forEach(shSync); const err = slabError(D.slabs); if(err) return fail(err);
    if(!(D.free > 0)) return fail('Enter a free-shipping amount of more than ₹0');
    if(!(D.extraPerKg >= 0)) return fail('The charge for every extra kg must be ₹0 or more');
    D.fromPin = String(D.fromPin).trim(); D.days = String(D.days).trim(); const pin = D.fromPin;
    if(pin && !/^[1-9]\d{5}$/.test(pin)) return fail('Ship-from PIN code has 6 digits');
    if(!D.days) return fail('Enter the delivery time shown to customers');
    const P = D.pins, pe = pinListErr(P.allow, 'PIN codes we deliver to') || pinListErr(P.block, 'Blocked PIN codes'); if(pe) return fail(pe);
    if(P.mode==='list' && !pinList(P.allow).length) return fail('Add the PIN codes you deliver to, or choose “All of India”');
    const both = pinList(P.allow).find(x => pinList(P.block).includes(x)); if(both) return fail(`${both} is in both lists. Remove it from one.`);
    const R = D.sr; R.email = R.email.trim(); R.pickup = R.pickup.trim(); R.dims = R.dims.trim();
    if(R.mode==='Shiprocket'){ if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(R.email)) return fail('Enter the Shiprocket login email'); if(!R.pickup) return fail('Enter the pickup location name, as set up in Shiprocket'); if(!pin) return fail('Enter the ship-from PIN code: Shiprocket needs it for pickups and rates'); }
    if(!/^\d+\s*[x×]\s*\d+\s*[x×]\s*\d+$/i.test(R.dims)) return fail('Default box: three numbers in cm, e.g. 20 x 15 x 10');
    if(!Number.isInteger(R.pack) || R.pack < 0 || R.pack > 2000) return fail('Packing weight: a whole number from 0 to 2000 g');
    const open = S.orders.filter(o => o.shipment && o.status==='Packed').length;
    S.ship = D; shD = null; toast(R.mode==='Manual' && open ? `Shipping saved. ${open} packed order${open>1?'s':''} still have a Shiprocket shipment booked.` : 'Shipping saved'); rerender(); return; }
  if(page==='store'){ const m = {}; document.querySelectorAll('[data-st]').forEach(i => m[i.dataset.st] = i.value.trim()); document.querySelectorAll('[data-stb]').forEach(i => m[i.dataset.stb] = i.checked);
    if(!m.name) return fail('Enter the store name');
    if(m.waButton && !m.wa) return fail('Enter the WhatsApp number, or turn off the chat button');
    if(m.fssai && !/^\d{14}$/.test(m.fssai)) return fail('FSSAI licence number has 14 digits');
    if(m.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m.email)) return fail('Check the email address');
    Object.assign(S.store, m); toast('Store details saved – website, emails and invoices now use them'); return; }
  if(page==='headerfooter'){ if([...document.querySelectorAll('[data-menu]')].some(i => !i.value.trim())) return fail('Every menu link needs a name and an address');
    if([...document.querySelectorAll('[data-strip]')].some(i => !i.value.trim())) return fail('Fill in or remove the empty strip message');
    syncHF(); S.header = HF().header; S.footer = HF().footer; hfD = null; toast('Header & footer saved'); rerender(); return; }
  toast('Saved');
}

/* ---------- new order alert ---------- */
function beep(){ try{ const A = new (window.AudioContext||window.webkitAudioContext)(); [[880,0],[1175,.18]].forEach(([f,t]) => { const o = A.createOscillator(), g = A.createGain(); o.frequency.value = f; o.connect(g); g.connect(A.destination);
  g.gain.setValueAtTime(.0001, A.currentTime+t); g.gain.exponentialRampToValueAtTime(.25, A.currentTime+t+.02); g.gain.exponentialRampToValueAtTime(.0001, A.currentTime+t+.16); o.start(A.currentTime+t); o.stop(A.currentTime+t+.18); }); }catch(e){} }
function newOrderAlert(o, test){
  const msg = `${o.status==='To verify' ? 'Payment to verify' : 'New order'} #${o.id} · ${rs(o.total)} · ${cust(o.cust).name}`;
  if(S.alerts.sound) beep();
  if(S.alerts.browser && 'Notification' in window && Notification.permission==='granted'){ try{ new Notification(test ? 'Test: new order' : 'New order on Magithi', {body:msg, icon:'logo.webp'}); }catch(e){} }
  toast((test ? 'Test – ' : '') + msg);
  if(!test){ const pend = S.orders.filter(x => x.status==='Pending').length; const a = document.querySelector('.side a[href="#/orders"] .p2'); if(a) a.textContent = pend;
    const nv = S.orders.filter(x => x.status==='To verify').length, va = document.querySelector('.side a[href="#/verify"]');
    if(va){ const b = va.querySelector('.p2'); if(b) b.textContent = nv; else if(nv) va.insertAdjacentHTML('beforeend', vbadge(nv)); }
    const bell = document.querySelector('.top a.ib'); if(bell){ if(nv) bell.setAttribute('href', '#/verify'); if(!bell.querySelector('.dot')) bell.insertAdjacentHTML('beforeend','<span class="dot"></span>'); }
    if(['dashboard','orders','verify','payments'].includes(cur()) && !location.hash.split('/')[2]) rerender(); }
}
let demoTimer;
/* prototype only: one customer sends a UPI reference 30 seconds after login, to show the alert */
function scheduleDemoOrder(){ clearTimeout(demoTimer); demoTimer = setTimeout(() => { if(!authed) return;
  const p = S.products[4], s = p.sizes[0];
  const c2 = cust('C1002'), o = {id:'MG10249', cust:'C1002', addr:c2.addr.replace(/ - \d{6}$/, ''), pin:c2.pin, phone:c2.phone, shipName:c2.name, coupon:'', items:[{pid:p.id, sku:s.sku, w:s.w, price:s.price, qty:2}], sub:s.price*2, disc:0, date:now(), hist:{}, sent:now(),
    status:'To verify', pay:'To verify', method:'UPI QR', txn:uref(4242), courier:'', tracking:'', cnote:'', notes:[]};
  priceOrder(o); if(!S.orders.some(x => x.id===o.id)){ S.orders.unshift(o); newOrderAlert(o); } }, 30000); }

/* unsaved changes: typing in an edit form marks the page; leaving it asks first */
let dirty = false, lastHash = location.hash, skipGuard = false;
const markDirty = e => { const t = e.target; if(t.dataset && t.dataset.nodirty!==undefined) return; if(t.closest('#page form, #tform') || (t.dataset && t.dataset.stk)) dirty = true; };
document.addEventListener('input', markDirty); document.addEventListener('change', markDirty);
window.addEventListener('beforeunload', e => { if(dirty && authed){ e.preventDefault(); e.returnValue = ''; } });
window.addEventListener('hashchange', () => {
  if(skipGuard){ skipGuard = false; return; }
  if(dirty && authed){ const to = location.hash; skipGuard = true; location.hash = lastHash;
    modal('Leave without saving?', '<p>You changed this page but did not save. If you leave now, the changes are lost.</p>', () => { dirty = false; location.hash = to; }, 'Leave without saving'); return; }
  draft = null; route(); });
route();
})();
