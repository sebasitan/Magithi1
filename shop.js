/* One shop page for two pages: category.html (food) and cosmetics.html (own list, own filters) */
const {CATS,PRODUCTS,ic,pack,card,mount,catOf,reviewPanel,catIcon,COSMETICS} = MG;
const COS = document.body.dataset.shop === 'cosmetics', BASE = COS ? 'cosmetics.html' : 'category.html';
const GROUPS = COS ? COSMETICS.subs : CATS;                          /* category list: chips on top + filter on the left */
const grp = id => COS ? COSMETICS.subs.find(x=>x.id===id) : catOf(id);
const groupOf = p => COS ? p.sub : p.cat;
mount(COS ? 'cosmetics' : 'shop');
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=ic(e.dataset.i));

const qs = new URLSearchParams(location.search);
const S = {cat: qs.get('c')||'', q:(qs.get('q')||'').trim(), price:'', rate:'', off:false, best:qs.get('best')==='1', sort:qs.get('sort')||'pop', page:1,
           mode: 'scroll', shown:0};
const PER = 12;
const PR = COS ? [{v:'0-99',t:'Under ₹100'},{v:'100-149',t:'₹100 – ₹149'},{v:'150-199',t:'₹150 – ₹199'},{v:'200-9999',t:'₹200 & above'}]
               : [{v:'0-99',t:'Under ₹100'},{v:'100-199',t:'₹100 – ₹199'},{v:'200-299',t:'₹200 – ₹299'},{v:'300-9999',t:'₹300 & above'}];

/* category quick-switch row + sidebar list */
function renderCats(){
  const sample = c => PRODUCTS.find(p=>p.cat===c.id);
  document.getElementById('qcats').innerHTML =
    `<a href="${BASE}" data-c="" class="${S.cat?'':'on'}"><span class="d" style="--soft:#eef4e6">${ic('grid')}</span>${COS?'All Cosmetics':'All Products'}</a>`+
    GROUPS.filter(c=>COS||c.id!=='cooking').map(c=>`<a href="?c=${c.id}" data-c="${c.id}" class="${S.cat===c.id?'on':''}"><span class="d" style="--soft:${c.soft}">${catIcon(c.id)}</span>${c.name}</a>`).join('');
  document.getElementById('qcats').insertAdjacentHTML('beforeend', `<a href="${BASE}?best=1" data-best class="${S.best?'on':''}"><span class="d" style="--soft:#fff4d6">${ic('tag')}</span>Best Sellers</a>`);
  document.getElementById('fCat').innerHTML =
    `<label class="${S.cat?'':'on'}"><input type="radio" name="cat" value="" ${S.cat?'':'checked'}> ${COS?'All cosmetics':'All products'}</label>`+
    GROUPS.map(c=>`<label class="${S.cat===c.id?'on':''}"><input type="radio" name="cat" value="${c.id}" ${S.cat===c.id?'checked':''}> ${c.name}</label>`).join('');
}
document.getElementById('fPrice').innerHTML = PR.map(r=>`<label><input type="radio" name="price" value="${r.v}"> ${r.t}</label>`).join('')+`<label><input type="radio" name="price" value="" checked> Any price</label>`;
document.getElementById('fRate').innerHTML = ['4.5','4'].map(r=>`<label><input type="radio" name="rate" value="${r}"> ${r}★ &amp; above</label>`).join('')+`<label><input type="radio" name="rate" value="" checked> Any rating</label>`;

function header(){
  const c = grp(S.cat);
  document.getElementById('cTitle').textContent = S.q ? `Results for “${S.q}”` : (c ? c.name : (COS ? 'Cosmetics' : 'All Products'));
  document.getElementById('cTag').textContent = COS
    ? (c ? `${c.tag}. Herbal personal care, made in small batches.` : 'Herbal personal care, made in small batches. Sample products for now.')
    : (c ? `${c.tag} — straight from traditional South Indian kitchens.` : 'Traditional South Indian foods, 100% natural, no added chemicals.');
  document.getElementById('cImg').src = c ? c.img : (COS ? COSMETICS.img : 'img/1771541897176-1800.webp');
  document.getElementById('crumbCat').innerHTML = c ? `${ic('chevr')} <b>${c.name}</b>` : '';
  document.title = (c ? c.name : (COS ? 'Cosmetics' : 'Shop')) + ' | Magithi';
}

function list(){
  let l = PRODUCTS.filter(p=>
    (COS ? p.cat==='cosmetics' : (S.q || p.cat!=='cosmetics')) &&     /* food shop leaves cosmetics out, unless you search */
    (!S.cat || groupOf(p)===S.cat) &&
    (!S.q || (p.name+' '+catOf(p.cat).name).toLowerCase().includes(S.q.toLowerCase())) &&
    (!S.price || (p.price>=+S.price.split('-')[0] && p.price<=+S.price.split('-')[1])) &&
    (!S.rate || +p.rating>=+S.rate) && (!S.off || p.off) && (!S.best || p.badge==='best'));
  const f = {pop:(a,b)=>a.pop-b.pop, new:(a,b)=>a.date-b.date, lo:(a,b)=>a.price-b.price, hi:(a,b)=>b.price-a.price, rate:(a,b)=>b.rating-a.rating}[S.sort];
  return l.sort(f);
}

const grid=document.getElementById('grid'), pager=document.getElementById('pager'), end=document.getElementById('end');
function render(scroll){
  const l = list(); header(); renderCats(); chips();
  document.getElementById('applyFilters').textContent = l.length ? `Show ${l.length} result${l.length>1?'s':''}` : 'No results';
  end.innerHTML='';
  if(!l.length){ grid.innerHTML=`<div class="empty"><b style="color:var(--ink);font-size:17px">No products match these filters</b><br>Try removing a filter or <a href="${BASE}" style="color:var(--g7);font-weight:700">browse all ${COS?'cosmetics':'products'}</a>.</div>`; pager.innerHTML=''; return; }
  if(S.mode==='pages'){
    const pages = Math.ceil(l.length/PER); S.page=Math.min(S.page,pages);
    const from=(S.page-1)*PER, to=Math.min(from+PER,l.length);
    grid.innerHTML = l.slice(from,to).map(card).join('');
    const nums=[]; for(let i=1;i<=pages;i++){ if(i===1||i===pages||Math.abs(i-S.page)<=1) nums.push(i); else if(nums[nums.length-1]!=='…') nums.push('…'); }
    pager.innerHTML = pages<2 ? '' : `<button data-p="${S.page-1}" ${S.page===1?'disabled':''}>${ic('chevl')} Prev</button>`+
      nums.map(n=>n==='…'?'<span style="padding:0 4px;color:var(--muted)">…</span>':`<button data-p="${n}" class="${n===S.page?'on':''}">${n}</button>`).join('')+
      `<button data-p="${S.page+1}" ${S.page===pages?'disabled':''}>Next ${ic('chevr')}</button><div class="info">Page ${S.page} of ${pages}</div>`;
    if(scroll) document.querySelector('.layout').scrollIntoView({behavior:'smooth'});
  } else {
    pager.innerHTML=''; S.shown=Math.min(PER,l.length);
    grid.innerHTML = l.slice(0,S.shown).map(card).join('');
    countScroll(l); setTimeout(nearEnd,50);
  }
}
function countScroll(l){
  if(S.shown>=l.length) end.innerHTML = `<div class="endnote">You've reached the end</div>`;
}
let loading=false;
function loadMore(){
  if(S.mode!=='scroll'||loading) return; const l=list(); if(S.shown>=l.length) return;
  loading=true; const n=Math.min(PER,l.length-S.shown);
  grid.insertAdjacentHTML('beforeend', Array.from({length:n},()=>'<div class="sk"><i class="a"></i><i class="b"></i><i class="c"></i></div>').join(''));
  setTimeout(()=>{ grid.querySelectorAll('.sk').forEach(s=>s.remove()); grid.insertAdjacentHTML('beforeend', l.slice(S.shown,S.shown+n).map(card).join('')); S.shown+=n; countScroll(l); loading=false; nearEnd(); }, 650);
}
const sent=document.getElementById('sentinel');
const nearEnd=()=>{ if(sent.getBoundingClientRect().top < innerHeight+400) loadMore(); };
addEventListener('scroll',nearEnd,{passive:true});

function chips(){
  const c=[]; if(S.cat) c.push(['cat',grp(S.cat).name]); if(S.q) c.push(['q',`“${S.q}”`]);
  if(S.price) c.push(['price',PR.find(r=>r.v===S.price).t]); if(S.rate) c.push(['rate',S.rate+'★ & above']);
  if(S.off) c.push(['off','On discount']); if(S.best) c.push(['best','Bestsellers']);
  document.getElementById('chips').innerHTML = c.map(([k,t])=>`<button data-rm="${k}">${t}${ic('x')}</button>`).join('');
}
function setURL(){ const u=new URLSearchParams(); if(S.cat) u.set('c',S.cat); if(S.q) u.set('q',S.q); if(S.best) u.set('best','1'); history.replaceState(null,'',BASE+(u+''?'?'+u:'')); }
const reset = () => { S.page=1; setURL(); render(); };

document.getElementById('qcats').addEventListener('click',e=>{const a=e.target.closest('a'); if(!a) return; e.preventDefault(); if(a.hasAttribute('data-best')){ S.best=!S.best; document.getElementById('fBest').checked=S.best; } else S.cat=a.dataset.c; reset(); a.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});});
document.getElementById('side').addEventListener('change',e=>{
  const t=e.target; if(t.name==='cat') S.cat=t.value; if(t.name==='price') S.price=t.value; if(t.name==='rate') S.rate=t.value;
  if(t.id==='fOff') S.off=t.checked; if(t.id==='fBest') S.best=t.checked; reset();
});
document.getElementById('chips').addEventListener('click',e=>{const b=e.target.closest('[data-rm]'); if(!b) return; const k=b.dataset.rm;
  if(k==='off'||k==='best'){S[k]=false; document.getElementById(k==='off'?'fOff':'fBest').checked=false;} else { S[k]=''; const r=document.querySelector(`[name="${k}"][value=""]`); if(r) r.checked=true; } reset();});
document.getElementById('clear').onclick=()=>{Object.assign(S,{cat:'',q:'',price:'',rate:'',off:false,best:false}); document.querySelectorAll('.side input').forEach(i=>i.checked=i.value===''&&i.type==='radio'); reset();};
document.getElementById('sort').value=S.sort; document.getElementById('fBest').checked=S.best;
document.getElementById('sort').onchange=e=>{S.sort=e.target.value; reset();};
pager.addEventListener('click',e=>{const b=e.target.closest('[data-p]'); if(!b||b.disabled) return; S.page=+b.dataset.p; render(true);});
const side=document.getElementById('side');
document.getElementById('openSide').onclick=()=>side.classList.add('open');
document.getElementById('closeSide').onclick=()=>side.classList.remove('open');
document.getElementById('applyFilters').onclick=()=>side.classList.remove('open');
const tt=document.getElementById('totop'); addEventListener('scroll',()=>tt.classList.toggle('show',scrollY>900),{passive:true}); tt.onclick=()=>scrollTo({top:0,behavior:'smooth'});

render();
