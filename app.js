/* Dewdrop Market – demo store. All data lives in localStorage; no real payments. */
const CATS = ['Skincare', 'Makeup', 'Hair Care', 'Fragrance', 'Bath & Body', 'Tools & Brushes'];
const P = [
  {id:1,name:'Aloe Vera & Rose Water Gel Moisturizer, 100 g',cat:'Skincare',price:299,old:399,r:4.6,rv:12840,type:'jar',c:'#cfe8f7',d:'Lightweight, non-sticky gel with pure aloe vera and distilled rose water. Cools and hydrates skin all day, even in humid weather.'},
  {id:2,name:'Vitamin C & Saffron Brightening Face Serum, 30 ml',cat:'Skincare',price:549,old:799,r:4.5,rv:9320,type:'dropper',c:'#ffe3b3',d:'Fades tan and dark spots with 10% vitamin C and kesar extract. Use in the morning before sunscreen.'},
  {id:3,name:'Neem & Tulsi Purifying Face Wash, 150 ml',cat:'Skincare',price:189,r:4.7,rv:20511,type:'tube',c:'#d8f0dc',d:'Soap-free foaming face wash that controls oil and acne. Made with neem, tulsi and tea tree.'},
  {id:4,name:'SPF 50 PA++++ Matte Sunscreen Gel, 50 g',cat:'Skincare',price:349,old:450,r:4.4,rv:7733,type:'tube',c:'#fff1b8',d:'Lightweight, no white cast, suited to Indian skin tones. Sweat-resistant and works well under makeup.'},
  {id:5,name:'Creamy Matte Lipstick – Brick Red',cat:'Makeup',price:349,r:4.3,rv:5120,type:'lipstick',c:'#f6c6d2',d:'Rich pigment with a smooth matte finish that lasts up to 8 hours. Looks lovely on wheatish to deep skin tones.'},
  {id:6,name:'Smudge-Proof Kajal Pencil, Intense Black',cat:'Makeup',price:199,old:249,r:4.5,rv:25622,type:'mascara',c:'#dcd3ea',d:'Waterproof, 24-hour kajal that glides on easily and stays put. Enriched with almond oil. Ophthalmologically tested.'},
  {id:7,name:'12-Shade Warm Earth Eyeshadow Palette',cat:'Makeup',price:599,r:4.6,rv:8801,type:'palette',c:'#f2d9c4',d:'Matte and shimmer shades in bronze, copper and wine. Highly pigmented and blendable.'},
  {id:8,name:'Skin-Tint Foundation SPF 20, Warm Medium',cat:'Makeup',price:499,old:650,r:4.2,rv:3902,type:'dropper',c:'#f3d2b5',d:'Buildable coverage with a natural finish, made for Indian undertones. Available in 20 shades.'},
  {id:9,name:'Onion & Bhringraj Hair Oil, 200 ml',cat:'Hair Care',price:249,old:320,r:4.5,rv:31042,type:'bottle',c:'#f7e0b0',d:'Cold-pressed coconut oil blended with onion, bhringraj and amla to reduce hair fall and boost growth.'},
  {id:10,name:'Shikakai & Reetha Herbal Shampoo, 340 ml',cat:'Hair Care',price:279,r:4.4,rv:6678,type:'bottle',c:'#d6ecd0',d:'Sulfate-free shampoo with traditional herbs that cleanses gently and keeps scalp balanced.'},
  {id:11,name:'Deep Repair Curd & Hibiscus Hair Mask, 200 g',cat:'Hair Care',price:399,old:499,r:4.6,rv:4480,type:'jar',c:'#e3d4f0',d:'Weekly treatment to tame frizz and repair damage from sun, heat and hard water.'},
  {id:12,name:'Sandalwood & Rose Eau de Parfum, 50 ml',cat:'Fragrance',price:699,old:999,r:4.5,rv:4450,type:'perfume',c:'#fde2c8',d:'Warm, long-lasting scent with chandan, rose and a hint of vanilla.'},
  {id:13,name:'Jasmine Mogra Body Mist, 150 ml',cat:'Fragrance',price:249,r:4.4,rv:3120,type:'spray',c:'#f8d3e6',d:'Light, floral mist with the fresh fragrance of mogra and jasmine. Alcohol-free.'},
  {id:14,name:'Ubtan Body Lotion with Turmeric & Besan, 400 ml',cat:'Bath & Body',price:329,r:4.7,rv:18210,type:'bottle',c:'#fbe9d0',d:'Brightens and softens skin with turmeric, besan and almond oil. Non-greasy and fast absorbing.'},
  {id:15,name:'Lavender & Oats Bath Salt Soak, 500 g',cat:'Bath & Body',price:349,old:425,r:4.6,rv:1877,type:'jar',c:'#e1d9f3',d:'Relaxing mineral soak with Himalayan salt and lavender oil to soothe tired muscles.'},
  {id:16,name:'Makeup Brush Set, 12 Pieces with Pouch',cat:'Tools & Brushes',price:599,old:999,r:4.5,rv:14230,type:'brush',c:'#e6e0f7',d:'Soft synthetic bristles for foundation, powder, blush and eyes. Includes a zip pouch.'},
  {id:17,name:'Rose Quartz Face Roller & Gua Sha Set',cat:'Tools & Brushes',price:449,r:4.3,rv:6401,type:'roller',c:'#cfeadb',d:'Natural stone massage tools to improve glow and de-puff. Comes in a gift box.'},
  {id:18,name:'Reusable Cotton Face Wipes, 16 Pack',cat:'Tools & Brushes',price:249,r:4.6,rv:5290,type:'rounds',c:'#f1ecdf',d:'Washable bamboo-cotton rounds that replace hundreds of disposable pads. Laundry bag included.'}
];

/* ---------- generated product art (no external images) ---------- */
function art(p){
  const s = {
    jar:'<rect x="80" y="130" width="140" height="95" rx="14" fill="#fff"/><rect x="72" y="100" width="156" height="36" rx="8" fill="#2f3a4a"/><rect x="100" y="160" width="100" height="36" rx="5" fill="CC"/>',
    dropper:'<rect x="125" y="40" width="50" height="40" rx="18" fill="#2f3a4a"/><rect x="138" y="78" width="24" height="26" fill="#ddd"/><rect x="100" y="102" width="100" height="130" rx="14" fill="#fff"/><rect x="112" y="140" width="76" height="50" rx="4" fill="CC"/>',
    tube:'<path d="M95 60h110l-8 150H103z" fill="#fff"/><rect x="108" y="40" width="84" height="26" rx="5" fill="#2f3a4a"/><rect x="112" y="110" width="76" height="50" rx="4" fill="CC"/>',
    lipstick:'<rect x="115" y="140" width="70" height="90" rx="6" fill="#2f3a4a"/><rect x="123" y="90" width="54" height="52" fill="#d8b46a"/><path d="M127 92v-34c0-12 22-22 46-4v38z" fill="#b5283f"/>',
    mascara:'<rect x="135" y="130" width="30" height="100" rx="6" fill="#2f3a4a"/><rect x="146" y="30" width="8" height="100" fill="#555"/><rect x="138" y="30" width="24" height="70" rx="10" fill="#111"/>',
    palette:'<rect x="55" y="80" width="190" height="130" rx="14" fill="#2f3a4a"/>'+[0,1,2,3].map(i=>[0,1,2].map(j=>`<rect x="${68+i*44}" y="${92+j*38}" width="36" height="30" rx="5" fill="${['#d9a98a','#b97c5e','#8d5a45','#e8cbb0','#6e4234','#c48d73','#f3dfc9','#a56b53','#53332a','#dcb497','#9c6650','#ecc0a2'][i+j*4]}"/>`).join('')).join(''),
    bottle:'<rect x="135" y="30" width="30" height="40" rx="6" fill="#2f3a4a"/><rect x="95" y="68" width="110" height="170" rx="22" fill="#fff"/><rect x="108" y="110" width="84" height="76" rx="6" fill="CC"/>',
    spray:'<rect x="130" y="30" width="55" height="26" rx="5" fill="#2f3a4a"/><rect x="138" y="54" width="26" height="26" fill="#2f3a4a"/><rect x="105" y="80" width="90" height="155" rx="14" fill="#fff"/><rect x="115" y="115" width="70" height="70" rx="6" fill="CC"/>',
    perfume:'<rect x="125" y="30" width="50" height="36" rx="5" fill="#d8b46a"/><rect x="140" y="64" width="20" height="18" fill="#bbb"/><rect x="85" y="80" width="130" height="150" rx="20" fill="#fff" fill-opacity=".85"/><rect x="100" y="130" width="100" height="85" rx="12" fill="CC"/>',
    brush:[0,1,2,3,4].map(i=>`<g transform="rotate(${-24+i*12} 150 250)"><rect x="143" y="120" width="14" height="130" rx="6" fill="#2f3a4a"/><rect x="141" y="100" width="18" height="30" fill="#bbb"/><ellipse cx="150" cy="82" rx="${10+i*2}" ry="28" fill="#f3d1c2"/></g>`).join(''),
    roller:'<rect x="146" y="130" width="8" height="100" fill="#8a8f98"/><ellipse cx="150" cy="95" rx="55" ry="38" fill="#7fc8a4"/><ellipse cx="150" cy="95" rx="55" ry="38" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4"/>',
    rounds:[0,1,2].map(i=>`<ellipse cx="${130+i*18}" cy="${150-i*14}" rx="62" ry="62" fill="#fff" stroke="#ccc"/>`).join('')
  }[p.type].replaceAll('CC', p.c);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><defs><radialGradient id="g" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${p.c}"/></radialGradient></defs><rect width="300" height="300" fill="url(#g)"/><ellipse cx="150" cy="262" rx="85" ry="9" fill="#000" opacity=".1"/>${s}</svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

const pic=p=>`images/product-${p.id}.jpg`;

/* ---------- wishlist ---------- */
const getWish=()=>{try{return JSON.parse(localStorage.getItem('dm2_wish'))||[]}catch{return[]}};
function syncWish(){const w=getWish();document.querySelectorAll('[data-wish]').forEach(b=>{const on=w.includes(+b.dataset.wish);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Remove from wishlist':'Save to wishlist');b.textContent=b.classList.contains('heart')?(on?'♥':'♡'):(on?'♥ Saved to wishlist':'♡ Save to wishlist')});const e=document.getElementById('wbadge');if(e)e.textContent=w.length?'('+w.length+')':''}
function toggleWish(id){id=+id;let w=getWish();const had=w.includes(id);w=had?w.filter(x=>x!==id):[...w,id];localStorage.setItem('dm2_wish',JSON.stringify(w));toast(had?'Removed from wishlist':'Saved to wishlist ♥');if(had&&document.body.dataset.page==='wishlist')pages.wishlist();else syncWish()}

/* ---------- storage ---------- */
const store = {
  get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},
  set:(k,v)=>localStorage.setItem(k,JSON.stringify(v))
};
const getCart=()=>store.get('dm2_cart',{});
const setCart=c=>{store.set('dm2_cart',c);updateBadge()};
const findP=id=>P.find(p=>p.id==id);
const FREE=499,STD=49,EXP=99,GST=18;
const money=n=>'₹'+n.toLocaleString('en-IN',{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2});
const cartCount=()=>Object.values(getCart()).reduce((a,b)=>a+b,0);
const cartItems=()=>Object.entries(getCart()).map(([id,q])=>({p:findP(id),q})).filter(i=>i.p);
const subtotal=()=>cartItems().reduce((a,i)=>a+i.p.price*i.q,0);
function addToCart(id,q=1){const c=getCart();c[id]=Math.min(10,(c[id]||0)+q);setCart(c);toast('Added to cart ✓')}
function toast(m){let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),1800)}
function updateBadge(){const e=document.getElementById('badge');if(e)e.textContent=cartCount()}
const stars=r=>{const f=Math.round(r);return '<span class="stars">'+'★'.repeat(f)+'☆'.repeat(5-f)+'</span>'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const priceHtml=p=>`<div class="pw"><span class="price"><sup>₹</sup>${p.price.toLocaleString('en-IN')}</span>`+(p.old?`<span class="old">M.R.P.: ${money(p.old)}</span>`:'')+'<div class="ship">Inclusive of all taxes</div></div>';
const deliveryDate=(days)=>{const d=new Date();d.setDate(d.getDate()+days);return d.toLocaleDateString('en-IN',{weekday:'long',month:'short',day:'numeric'})};

/* ---------- shared layout ---------- */
function layout(){
  const q=new URLSearchParams(location.search),pg=document.body.dataset.page;
  const fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=DM+Sans:wght@400;500&display=swap';document.head.appendChild(fl);
  document.body.insertAdjacentHTML('afterbegin',`
  <header class="top">
    <a class="logo" href="index.html">Dewdrop<i>✦</i><small>BEAUTY MARKET · INDIA</small></a>
    <nav class="mainnav"><a href="index.html" class="${pg==='home'&&!q.get('cat')&&!q.get('deals')?'on':''}">The Market</a>${CATS.map(c=>`<a href="index.html?cat=${encodeURIComponent(c)}" class="${q.get('cat')===c?'on':''}">${c}</a>`).join('')}<a href="index.html?deals=1" class="${q.get('deals')?'on':''}">Offers</a></nav>
    <div class="swrap"><form class="search" action="index.html" role="search"><input name="q" placeholder="Search" autocomplete="off" aria-label="Search products" aria-autocomplete="list" aria-controls="sugg" value="${esc(q.get('q')||'')}"><button>GO</button></form><div class="sugg" id="sugg" role="listbox" hidden></div></div>
    <a class="hl" href="wishlist.html">Wishlist <span id="wbadge"></span></a>
    <a class="hl" href="orders.html">Orders</a>
    <a class="cartlink" href="cart.html">Cart <span class="n" id="badge">${cartCount()}</span></a>
    <button class="menubtn" aria-label="Menu" aria-expanded="false">☰</button>
  </header>`);
  const hd=document.querySelector("header.top"),mb=hd.querySelector(".menubtn");mb.onclick=()=>{const o=hd.classList.toggle("open");mb.setAttribute("aria-expanded",o);mb.textContent=o?"✕":"☰"};
  document.body.insertAdjacentHTML('beforeend',`<footer class="f"><div class="cols"><div><div class="logo" style="font-size:24px">Dewdrop<i>✦</i></div><p style="max-width:280px;margin-top:14px">A little luxury, all yours. Thoughtful beauty, delivered across India.</p></div>
    <div><h4>Shop</h4>${CATS.map(c=>`<a href="index.html?cat=${encodeURIComponent(c)}">${c}</a>`).join('')}</div>
    <div><h4>Account</h4><a href="wishlist.html">Wishlist</a><a href="orders.html">Your orders</a><a href="cart.html">Cart</a><a href="checkout.html">Checkout</a></div>
    <div><h4>Promise</h4><a>Free delivery above ₹499</a><a>Cash on Delivery</a><a>7-day easy returns</a></div></div>
    <div class="fine">© 2026 Dewdrop Beauty Market India – a sample store for demonstration. No real products are sold and no payments are processed.</div></footer>`);
}

/* ---------- search suggestions ---------- */
function initSuggest(){
  const wrap=document.querySelector('.swrap'),inp=wrap.querySelector('input'),box=wrap.querySelector('.sugg');
  let items=[],idx=-1;
  const reEsc=t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const mark=(t,tok)=>{const re=new RegExp('('+tok.map(reEsc).join('|')+')','gi');return t.split(re).map((p,i)=>i%2?'<mark>'+esc(p)+'</mark>':esc(p)).join('')};
  const hide=()=>{box.hidden=true;idx=-1};
  const setIdx=i=>{idx=i;[...box.children].forEach((a,j)=>a.classList.toggle('on',j===i));if(box.children[i])box.children[i].scrollIntoView({block:'nearest'})};
  function render(){
    const raw=inp.value.trim();if(!raw){hide();return}
    const tok=raw.toLowerCase().split(/\s+/);
    const hit=t=>tok.every(k=>t.toLowerCase().includes(k));
    const prods=P.filter(p=>hit(p.name+' '+p.cat)).sort((a,b)=>b.rv-a.rv).slice(0,6);
    const cats=CATS.filter(hit);
    const all={href:'index.html?q='+encodeURIComponent(raw)};
    items=[...cats.map(c=>({href:'index.html?cat='+encodeURIComponent(c),html:`<span class="sg-cat">Shop all <b>${mark(c,tok)}</b></span>`})),
      ...prods.map(p=>({href:'product.html?id='+p.id,html:`<img src="${pic(p)}" alt=""><span class="sg-t">${mark(p.name,tok)}<small>${p.cat}</small></span><b>${money(p.price)}</b>`})),
      {...all,html:prods.length||cats.length?`<span class="sg-all">See all results for “${esc(raw)}” ↗</span>`:`<span class="sg-all">No matches – search for “${esc(raw)}” anyway ↗</span>`}];
    box.innerHTML=items.map((it,i)=>`<a href="${it.href}" role="option" data-i="${i}">${it.html}</a>`).join('');
    box.hidden=false;idx=-1;
  }
  inp.addEventListener('input',render);
  inp.addEventListener('focus',render);
  inp.addEventListener('keydown',e=>{
    if(box.hidden)return;
    if(e.key==='ArrowDown'){e.preventDefault();setIdx((idx+1)%items.length)}
    else if(e.key==='ArrowUp'){e.preventDefault();setIdx((idx-1+items.length)%items.length)}
    else if(e.key==='Enter'&&idx>=0){e.preventDefault();location.href=items[idx].href}
    else if(e.key==='Escape')hide();
  });
  document.addEventListener('click',e=>{if(!wrap.contains(e.target))hide()});
}

/* ---------- pages ---------- */
const pages={
  home(){
    const q=new URLSearchParams(location.search);const cat=q.get('cat'),term=(q.get('q')||'').toLowerCase(),deals=q.get('deals');
    let list=P.filter(p=>(!cat||p.cat===cat)&&(!term||(p.name+p.cat+p.d).toLowerCase().includes(term))&&(!deals||p.old));
    const sort=q.get('sort')||'';
    if(sort==='lo')list.sort((a,b)=>a.price-b.price);else if(sort==='hi')list.sort((a,b)=>b.price-a.price);else if(sort==='rate')list.sort((a,b)=>b.r-a.r);
    const showHero=!cat&&!term&&!deals;
    const title=cat||(term?`Results for “${esc(term)}”`:deals?"Today's Deals":'Recommended for you');
    const app=document.getElementById('app');
    app.innerHTML=(showHero?`
      <section class="hero"><div><div class="eyebrow">A little luxury. All yours.</div><h1>Beautifully<br><em>yours.</em></h1>
        <p>Considered formulas rooted in Indian rituals – saffron, sandalwood, neem and rose. Expertly made, thoughtfully delivered. Free delivery above ₹499.</p>
        <div class="actions"><a class="btn" href="index.html?deals=1">Shop the offers</a><a class="ulink" href="index.html?cat=Skincare">Explore skincare ↗</a></div></div>
        <img class="heroimg" src="images/hero.jpg" alt="Woman with glowing skin in soft low light">
        </section>
      <section class="band paper"><div class="inner"><div class="eyebrow dark"><b>01</b>&nbsp; Shop by category</div>
        <div class="sechead"><h2>Your beauty, <em>your ritual.</em></h2><p>From everyday essentials to indulgent finishing touches.</p></div>
        <div class="cats">${CATS.map(c=>`<a href="index.html?cat=${encodeURIComponent(c)}">${c}<small>${P.filter(p=>p.cat===c).length} pieces</small></a>`).join('')}</div></div></section>
      <section class="band dark"><div class="inner feel"><div class="frame"><img src="images/feel.jpg" alt="Woman enjoying a skincare ritual in a bathrobe and towel" loading="lazy"></div><div><div class="eyebrow">The Dewdrop way</div><h2>More than beauty. <em>A feeling.</em></h2><p>Every product is dermatologist tested and made for Indian skin and climate – from humid monsoons to dry winters. Slow down, feel cared for, glow.</p><br><a class="ulink" href="index.html?cat=Hair%20Care">Discover hair rituals ↗</a></div></div></section>
      <section class="band"><div class="inner"><div class="eyebrow dark"><b>02</b>&nbsp; The market</div><div class="sechead"><h2>Our <em>favourites.</em></h2><p>Loved by thousands of customers across the country.</p></div>
      ${grid(P.slice().sort((a,b)=>b.rv-a.rv).slice(0,8))}</div></section>
      <section class="band paper"><div class="inner perks"><div><h3>Free delivery</h3><p>On every order above ₹499, anywhere in India.</p></div><div><h3>Cash on Delivery</h3><p>Pay when it arrives, or use UPI and cards.</p></div><div><h3>Easy returns</h3><p>7 days, no questions asked.</p></div><div><h3>GST invoice</h3><p>Prices are inclusive of all taxes.</p></div></div></section>`:'')
    +(showHero?'':`<div class="pagehead"><div class="eyebrow">${cat?'Collection':'Search'}</div><h1>${title}</h1></div><br>`)+`<div id="listing" ${showHero?'style="display:none"':''}>
      <div class="bar"><div>${list.length} pieces</div>
      <label>Sort by <select id="sort"><option value="">Featured</option><option value="lo">Price: Low to High</option><option value="hi">Price: High to Low</option><option value="rate">Avg. Customer Review</option></select></label></div>
      ${grid(list)}</div>`;
    if(showHero)document.querySelector('main').classList.add('wide');
    const s=document.getElementById('sort');s.value=sort;s.onchange=()=>{q.set('sort',s.value);location.search=q.toString()};
  },
  product(){
    const p=findP(new URLSearchParams(location.search).get('id'));
    if(!p){document.getElementById('app').innerHTML='<div class="panel empty">Product not found. <a href="index.html">Back to shop</a></div>';return}
    const off=p.old?Math.round((1-p.price/p.old)*100):0;
    document.getElementById('app').innerHTML=`
      <div class="crumb"><a href="index.html">Market</a> / <a href="index.html?cat=${encodeURIComponent(p.cat)}">${p.cat}</a></div>
      <div class="panel pd">
        <div><img class="pimg" src="${pic(p)}" onerror="this.onerror=null;this.src=art(findP(${p.id}))" alt="${esc(p.name)}"></div>
        <div><h1>${esc(p.name)}</h1>${stars(p.r)} <span class="rv">${p.r} · ${p.rv.toLocaleString()} ratings</span><hr>
          ${off?`<span class="deal">-${off}% deal</span><br>`:''}<div style="margin:8px 0">${priceHtml(p)}</div>
          <div class="ship">7-day easy returns · Cash on Delivery · ${p.price>=FREE?'<b>FREE delivery</b>':'Free delivery on orders over ₹499'}</div>
          <h3>About this piece</h3><ul><li>${esc(p.d)}</li><li>Dermatologist tested. Made for Indian skin and climate.</li><li>Category: ${p.cat}</li></ul></div>
        <div class="buybox">${priceHtml(p)}
          <div class="ship">FREE delivery <b>${deliveryDate(3)}</b></div>
          <div class="instock">In Stock</div>
          <label>Qty: <select id="q">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<option>${n}</option>`).join('')}</select></label>
          <button class="btn full" id="add">Add to Cart</button>
          <button class="btn o full" id="buy">Buy Now</button>
          <button class="btn w full nb wishbtn" data-wish="${p.id}">♡ Save to wishlist</button>
          <div class="ship">Sold by Dewdrop Market India · GST invoice available</div></div>
      </div>
      <div class="panel"><h2>You may also <em>love</em></h2><div class="grid">${P.filter(x=>x.cat===p.cat&&x.id!==p.id).concat(P.filter(x=>x.cat!==p.cat)).slice(0,4).map(card).join('')}</div></div>`;
    document.getElementById('add').onclick=()=>addToCart(p.id,+document.getElementById('q').value);
    document.getElementById('buy').onclick=()=>{addToCart(p.id,+document.getElementById('q').value);location.href='checkout.html'};
    bindAdd();
  },
  cart(){
    const items=cartItems(),sub=subtotal(),n=cartCount();
    const el=document.getElementById('app');
    if(!items.length){el.innerHTML='<div class="panel empty"><h2>Your Cart is empty</h2><p>Your shopping cart is waiting. Give it purpose – fill it with skincare, makeup and more.</p><a class="btn o" href="index.html">Continue shopping</a></div>';return}
    el.innerHTML=`<div class="two"><div class="panel"><h2>Your <em>cart</em></h2>
      ${items.map(({p,q})=>`<div class="row"><a href="product.html?id=${p.id}"><img src="${pic(p)}" onerror="this.onerror=null;this.src=art(findP(${p.id}))" alt=""></a><div class="info">
        <h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3><div class="instock" style="font-size:12px">In Stock</div><div class="ship">Eligible for FREE delivery</div><br>
        <span class="qty"><button data-d="-1" data-id="${p.id}">−</button><span>${q}</span><button data-d="1" data-id="${p.id}">+</button></span>
        <button class="linkbtn" data-rm="${p.id}">Delete</button><button class="linkbtn" data-later="${p.id}">Save for later</button></div>
        <div><b>${money(p.price*q)}</b></div></div>`).join('')}
      <div style="text-align:right;font-size:18px;padding-top:10px">Subtotal (${n} item${n>1?'s':''}): <b>${money(sub)}</b></div></div>
      <div class="panel">${sub>=FREE?'<div class="free">✔ Your order qualifies for FREE Delivery</div>':`<div class="ship">Add <b>${money(FREE-sub)}</b> more for FREE shipping</div>`}
        <div style="font-size:18px;margin:10px 0">Subtotal (${n} item${n>1?'s':''}): <b>${money(sub)}</b></div>
        <a class="btn o full" href="checkout.html">Proceed to checkout</a></div></div>`;
    el.onclick=e=>{const t=e.target,c=getCart();
      if(t.dataset.d){c[t.dataset.id]=Math.max(0,Math.min(10,c[t.dataset.id]+ +t.dataset.d));if(!c[t.dataset.id])delete c[t.dataset.id];setCart(c);pages.cart()}
      if(t.dataset.rm){delete c[t.dataset.rm];setCart(c);pages.cart()}
      if(t.dataset.later){delete c[t.dataset.later];setCart(c);toast('Saved for later');pages.cart()}};
  },
  checkout(){
    const items=cartItems(),el=document.getElementById('app');
    if(!items.length){el.innerHTML='<div class="panel empty"><h2>Nothing to check out</h2><a class="btn o" href="index.html">Continue shopping</a></div>';return}
    const sub=subtotal(),prof=store.get('dm2_addr',{});
    el.innerHTML=`<div class="pagehead"><div class="eyebrow">Secure checkout</div><h1>Checkout <em>(${cartCount()})</em></h1></div><br><form id="f" class="two form">
      <div>
        <div class="panel"><h2>1. Delivery address</h2><div class="fgrid">
          <div><label>Full name</label><input type="text" name="name" required value="${esc(prof.name||'')}"></div>
          <div><label>Mobile number</label><input type="tel" name="phone" required pattern="[6-9]\\d{9}" placeholder="10-digit mobile number" value="${esc(prof.phone||'')}"></div></div>
          <label>Flat, House no., Building, Area, Street</label><input type="text" name="street" required value="${esc(prof.street||'')}">
          <div class="fgrid"><div><label>Town/City</label><input type="text" name="city" required value="${esc(prof.city||'')}"></div>
          <div><label>State</label><select name="state" style="width:100%">${['Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Chandigarh', 'Puducherry', 'Jammu & Kashmir', 'Ladakh'].map(s=>`<option ${prof.state===s?'selected':''}>${s}</option>`).join('')}</select></div></div>
          <label>PIN code</label><input type="text" name="zip" required pattern="\\d{6}" placeholder="6-digit PIN code" value="${esc(prof.zip||'')}"></div>
        <div class="panel"><h2>2. Shipping speed</h2>
          <label class="opt"><input type="radio" name="ship" value="0" checked><div><b>${sub>=FREE?'FREE':money(STD)} – Standard</b><div class="ship">Arrives ${deliveryDate(5)}</div></div></label>
          <label class="opt"><input type="radio" name="ship" value="1"><div><b>${money(EXP)} – Express</b><div class="ship">Arrives ${deliveryDate(2)}</div></div></label></div>
        <div class="panel"><h2>3. Payment method</h2>
          <label class="opt"><input type="radio" name="pay" value="UPI (demo)" checked><div><b>UPI</b><div class="ship">Sample store – no real payment is made.</div></div></label>
          <label class="opt"><input type="radio" name="pay" value="Demo card (no real payment)"><div><b>Credit / Debit card</b><div class="ship">This is a sample store – no card details are collected or charged.</div></div></label>
          <label class="opt"><input type="radio" name="pay" value="Cash on Delivery"><div><b>Cash on Delivery</b></div></label></div>
        <div class="panel"><h2>4. Review items</h2>${items.map(({p,q})=>`<div class="row"><img src="${pic(p)}" onerror="this.onerror=null;this.src=art(findP(${p.id}))" alt="" style="width:70px;height:70px"><div class="info"><b>${esc(p.name)}</b><div class="ship">Qty ${q} · ${money(p.price*q)}</div></div></div>`).join('')}</div>
      </div>
      <div class="panel"><button class="btn o full" type="submit">Place your order</button>
        <p class="ship">By placing your order, you agree to this sample store's (non-existent) terms.</p><h3>Order Summary</h3><div id="sum"></div></div></form>`;
    const f=document.getElementById('f');
    const calc=()=>{const ship=f.ship.value==='1'?EXP:(sub>=FREE?0:STD),tax=+(sub*GST/(100+GST)).toFixed(2);return {ship,tax,total:sub+ship}};
    const draw=()=>{const c=calc();document.getElementById('sum').innerHTML=`<div class="sum"><span>Items:</span><span>${money(sub)}</span></div><div class="sum"><span>Shipping:</span><span>${c.ship?money(c.ship):'<span class="free">FREE</span>'}</span></div><div class="sum"><span>GST included (18%):</span><span>${money(c.tax)}</span></div><div class="sum t"><span>Order total:</span><span>${money(c.total)}</span></div>`};
    f.onchange=draw;draw();
    f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f)),c=calc();
      store.set('dm2_addr',{name:d.name,phone:d.phone,street:d.street,city:d.city,state:d.state,zip:d.zip});
      const id=`${100+Math.floor(Math.random()*900)}-${1000000+Math.floor(Math.random()*9000000)}-${1000000+Math.floor(Math.random()*9000000)}`;
      const o={id,date:Date.now(),items:items.map(({p,q})=>({id:p.id,q,price:p.price})),sub,ship:c.ship,tax:c.tax,total:c.total,
        addr:`${d.name}, ${d.street}, ${d.city}, ${d.state} – ${d.zip}`,name:d.name,pay:d.pay,eta:deliveryDate(d.ship==='1'?2:5),status:'Ordered'};
      const all=store.get('dm2_orders',[]);all.unshift(o);store.set('dm2_orders',all);setCart({});location.href='orders.html?new='+id};
  },
  wishlist(){
    const list=getWish().map(findP).filter(Boolean);
    document.getElementById('app').innerHTML=`<div class="pagehead"><div class="eyebrow">Saved for later</div><h1>Your <em>wishlist</em></h1></div><br>`+(list.length?`<div class="bar"><div>${list.length} piece${list.length>1?'s':''}</div><button class="btn sm nb" id="alladd">Add all to cart</button></div>${grid(list)}`:'<div class="panel empty"><h2>Your wishlist is empty</h2><p>Tap the ♡ on any product to save it here.</p><a class="btn o" href="index.html">Discover the market</a></div>');
    const b=document.getElementById('alladd');if(b)b.onclick=()=>{list.forEach(p=>{const c=getCart();c[p.id]=Math.min(10,(c[p.id]||0)+1);setCart(c)});toast('All items added to cart ✓')};
    bindAdd();syncWish();
  },
  orders(){
    const all=store.get('dm2_orders',[]),nw=new URLSearchParams(location.search).get('new'),el=document.getElementById('app');
    const fmt=t=>new Date(t).toLocaleDateString('en-IN',{month:'long',day:'numeric',year:'numeric'});
    const stage=o=>{if(o.status==='Cancelled')return -1;const h=(Date.now()-o.date)/36e5;return h>48?3:h>24?2:h>2?1:0};
    const labels=['Ordered','Shipped','Out for delivery','Delivered'];
    const o0=all.find(o=>o.id===nw);
    el.innerHTML=(o0?`<div class="banner"><h2>Order placed – thank you!</h2>Confirmation will be shown here. Order <b>#${o0.id}</b> · Arriving <b>${o0.eta}</b>.</div>`:'')+
      `<div class="pagehead"><div class="eyebrow">Account</div><h1>Your <em>orders</em></h1></div><br>`+(all.length?all.map(o=>{const s=stage(o);return `<div class="order">
        <div class="oh"><div>ORDER PLACED<b>${fmt(o.date)}</b></div><div>TOTAL<b>${money(o.total)}</b></div><div>SHIP TO<b>${esc(o.name)}</b></div><div style="margin-left:auto;text-align:right">ORDER # ${o.id}<b><a href="#" data-inv="${o.id}">View order details</a></b></div></div>
        <div class="status ${s<0?'c':s===3?'g':''}">${s<0?'Cancelled':s===3?'Delivered':(labels[s]+' – arriving '+o.eta)}</div>
        ${s>=0?`<div class="track">${labels.map((_,i)=>`<i class="${i<=s?'on':''}"></i>`).join('')}</div>`:''}
        <div class="ob">${o.items.map(i=>{const p=findP(i.id);return `<div class="row"><a href="product.html?id=${p.id}"><img src="${pic(p)}" onerror="this.onerror=null;this.src=art(findP(${p.id}))" alt=""></a><div class="info"><h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3><div class="ship">Qty ${i.q} · ${money(i.price)} each</div><br><button class="btn sm nb" data-again="${p.id}">Buy it again</button> <a class="btn sm w nb" href="product.html?id=${p.id}">View your item</a></div></div>`}).join('')}</div>
        <div class="det" id="d${o.id}" style="display:none;padding:0 18px 14px"><hr><div class="sum"><span>Items</span><span>${money(o.sub)}</span></div><div class="sum"><span>Delivery</span><span>${o.ship?money(o.ship):"FREE"}</span></div><div class="sum"><span>GST included (18%)</span><span>${money(o.tax)}</span></div><div class="sum t"><span>Total</span><span>${money(o.total)}</span></div><div class="ship">Ship to: ${esc(o.addr)}<br>Payment: ${esc(o.pay)}</div></div>
        ${s===0?`<div style="padding:0 18px 14px"><button class="btn sm w nb" data-cancel="${o.id}">Cancel order</button></div>`:''}</div>`}).join('')
      :'<div class="panel empty"><h2>You have not placed any orders yet</h2><a class="btn o" href="index.html">Start shopping</a></div>');
    el.onclick=e=>{const t=e.target;
      if(t.dataset.inv){e.preventDefault();const d=document.getElementById('d'+t.dataset.inv);d.style.display=d.style.display==='none'?'block':'none'}
      if(t.dataset.again){addToCart(t.dataset.again)}
      if(t.dataset.cancel&&confirm('Cancel this order?')){const a=store.get('dm2_orders',[]);a.find(o=>o.id===t.dataset.cancel).status='Cancelled';store.set('dm2_orders',a);pages.orders()}};
  }
};
function card(p){
  const off=p.old?Math.round((1-p.price/p.old)*100):0;
  return `<div class="card"><button class="heart" data-wish="${p.id}" aria-label="Save to wishlist" aria-pressed="false">♡</button><a class="imgw" href="product.html?id=${p.id}"><img src="${pic(p)}" onerror="this.onerror=null;this.src=art(findP(${p.id}))" alt="${esc(p.name)}" loading="lazy"></a>
    ${off?`<span class="deal">${off}% off</span>`:''}<h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
    <div>${stars(p.r)}<span class="rv">${p.rv.toLocaleString()}</span></div><div>${priceHtml(p)}</div>
    <div class="ship">FREE delivery <b>${deliveryDate(3)}</b></div><button class="btn" data-add="${p.id}">Add to Cart</button></div>`;
}
function grid(l){return `<div class="grid">${l.map(card).join('')||'<div class="panel empty">No products found.</div>'}</div>`}
function bindAdd(){document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>addToCart(b.dataset.add))}
document.addEventListener('DOMContentLoaded',()=>{layout();initSuggest();pages[document.body.dataset.page]();bindAdd();syncWish();document.body.addEventListener('click',e=>{const b=e.target.closest('[data-wish]');if(b){e.preventDefault();toggleWish(b.dataset.wish)}})});
