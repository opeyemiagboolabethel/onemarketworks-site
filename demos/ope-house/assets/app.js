(function(){
const B='/demos/ope-house/',I=B+'img/';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const N=n=>'₦'+Math.round(n).toLocaleString('en-NG');
const S={get(k,d){try{const v=localStorage.getItem('ope_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('ope_'+k,JSON.stringify(v))}catch(e){}}};

/* ================= DATA ================= */
const MENU=[
 {id:'jollof',cat:'Signatures',n:'Party Jollof & Grilled Croaker',p:18500,img:'jollof-fish',d:'Smoky firewood jollof, whole croaker, suya spice, plantain.',t:['🔥 Spicy','⭐ Chef'],k:'jollof rice fish party smoky'},
 {id:'egusi',cat:'Signatures',n:'Egusi & Assorted, Pounded Yam',p:14500,img:'egusi',d:'Slow-cooked egusi with goat, shaki, ponmo and stockfish.',t:['⭐ Chef'],k:'egusi soup swallow pounded yam assorted'},
 {id:'suya-jollof',cat:'Signatures',n:'Suya Skewers on Jollof',p:12500,img:'bowl',d:'Beef suya skewers, peppers and onions over jollof.',t:['🔥 Spicy'],k:'suya beef skewers jollof spicy'},
 {id:'chicken',cat:'Signatures',n:'Peppered Chicken & Fried Rice',p:11000,img:'chicken-rice',d:'Half chicken in ata dindin, Nigerian fried rice.',t:['🔥 Spicy'],k:'chicken fried rice peppered'},
 {id:'catch',cat:'From the Grill',n:'Catch of the Day',p:21000,img:'fish-veg',d:'Salmon fillet, yaji butter, grilled greens.',t:['⭐ Chef'],k:'fish salmon grill healthy'},
 {id:'titus',cat:'From the Grill',n:'Charcoal Titus (x3)',p:9500,img:'fish-grill',d:'Whole mackerel over charcoal, pepper sauce.',t:['🔥 Spicy'],k:'fish titus mackerel grill'},
 {id:'suya-salmon',cat:'From the Grill',n:'Suya-Crusted Salmon Steak',p:19500,img:'meat-black',d:'Salmon steak crusted in yaji, rosemary oil.',t:[],k:'salmon suya fish'},
 {id:'lime-fish',cat:'From the Grill',n:'Peppered Fish Fillets',p:13500,img:'meat-lime',d:'Tilapia fillets, lime, scotch bonnet glaze.',t:['🔥 Spicy'],k:'fish tilapia spicy pepper'},
 {id:'seafood',cat:'From the Grill',n:'Lagos Seafood Platter',p:38000,img:'seafood',d:'Prawns, lobster tail, scallops, garlic butter. Serves 2.',t:['⭐ Chef','Sharing'],k:'seafood prawns lobster sharing couple'},
 {id:'octopus',cat:'From the Grill',n:'Bream & Octopus Duo',p:27500,img:'octopus',d:'Grilled bream, charred octopus, potatoes.',t:[],k:'fish octopus seafood'},
 {id:'platter',cat:'Sharing & Small Chops',n:'Small Chops Platter',p:16000,img:'platter',d:'Puff-puff, samosa, spring rolls, gizdodo, asun. Serves 3–4.',t:['Sharing'],k:'small chops puff puff samosa party sharing'},
 {id:'board',cat:'Sharing & Small Chops',n:'Chef’s Sharing Board',p:24000,img:'cooked',d:'Moi moi, asun, plantain, coleslaw, ofada. Serves 3.',t:['Sharing','⭐ Chef'],k:'sharing board group plantain'},
 {id:'ofada',cat:'Rice & Swallow',n:'Ofada Rice & Ayamase',p:9800,img:'plates2',d:'Local ofada rice, green pepper ayamase, boiled egg.',t:['🔥 Spicy'],k:'ofada rice ayamase designer stew'},
 {id:'native',cat:'Rice & Swallow',n:'Native Rice & Goat Meat',p:10500,img:'red-bowl',d:'Palm-oil rice with uziza, smoked fish, goat.',t:[],k:'native rice palm oil goat'},
 {id:'fried',cat:'Rice & Swallow',n:'Fried Rice, Chicken & Salad',p:8500,img:'rice-egg',d:'Classic party fried rice, grilled chicken, salad.',t:['🌱 Mild'],k:'fried rice chicken mild kids'},
 {id:'peppersoup',cat:'Rice & Swallow',n:'Goat Pepper Soup & Egg',p:7500,img:'soups',d:'Spiced broth, tender goat, boiled egg, agidi.',t:['🔥 Spicy'],k:'pepper soup goat spicy'},
 {id:'zobo',cat:'Drinks',n:'Zobo Hibiscus Spritz',p:4500,img:'pink',d:'Hibiscus, ginger, pineapple, sparkling water.',t:['🌱 Alcohol-free'],k:'zobo drink mocktail hibiscus'},
 {id:'chapman',cat:'Drinks',n:'Lagos Chapman',p:4000,img:'strain',d:'The classic: bitters, citrus, cucumber.',t:[],k:'chapman drink'},
 {id:'tiger',cat:'Drinks',n:'Smoked Tigernut Cooler',p:4800,img:'amber',d:'Tigernut milk, dates, smoked cinnamon ice.',t:['🌱 Alcohol-free'],k:'tigernut kunu drink'},
 {id:'flight',cat:'Drinks',n:'Mocktail Flight (x4)',p:12000,img:'pink',d:'Four house signatures to share.',t:['Sharing'],k:'mocktail drinks sharing'}
];
const DEFAULT_OV={soldout:{},price:{}};
const ov=()=>S.get('menuov',DEFAULT_OV);
const item=id=>{const m=MENU.find(x=>x.id===id);if(!m)return null;const o=ov();return {...m,p:o.price[id]||m.p,so:!!o.soldout[id]}};
const menu=()=>MENU.map(m=>item(m.id));
const ZONES=[['Victoria Island',1500],['Ikoyi',2000],['Lekki Phase 1',2000],['Ajah',3500],['Ikeja',4500],['Surulere / Yaba',4000]];
const EVENTS=[
 {id:'jazz',d:'Fri 8 Jan',n:'Highlife & Jazz Night',img:'band-trio',desc:'Live trio, three-course menu, candlelight. 7:30pm.',tiers:[['Standard',25000,'Seat + welcome drink'],['Dinner',45000,'Seat + 3-course dinner'],['VIP Table (4)',220000,'Front table, platter, host']],sold:.72},
 {id:'brunch',d:'Sun 10 Jan',n:'Owambe Sunday Brunch',img:'plate-food',desc:'Bottomless small chops, live DJ, kids corner. 12pm–4pm.',tiers:[['Adult',18000,'All-you-can-eat brunch'],['Kids (4–12)',8000,'Kids menu + games']],sold:.48},
 {id:'chef',d:'Sat 16 Jan',n:'Chef’s Table: 7 Courses',img:'chef-sauce',desc:'Only 12 seats. Chef Dayo cooks and tells the story of each plate.',tiers:[['Seat',65000,'7 courses + pairing mocktails']],sold:.83}
];
window.OPE={$,$$,N,S,MENU,item,menu,ZONES,EVENTS,B,I};

/* ================= CHROME ================= */
const page=document.body.dataset.page||'home';
const lagosHour=()=>{const d=new Date();return (d.getUTCHours()+1)%24+d.getUTCMinutes()/60};
const isOpen=()=>{const h=lagosHour();return h>=11&&h<23};
if(page!=='dash'){
const L=[['home','','Home'],['menu','menu/','Order online'],['reserve','reserve/','Reserve'],['events','events/','Events'],['rewards','rewards/','Rewards']];
const h=document.createElement('header');h.className='hdr'+(page==='home'?'':' solid');
h.innerHTML=`<div class="wrap in"><a class="logo" href="${B}"><i></i>Ọpẹ House</a><nav class="nav">${L.map(l=>`<a href="${B}${l[1]}" class="${l[0]===page?'on':''}">${l[2]}</a>`).join('')}</nav>
<div class="hact"><span class="status ${isOpen()?'':'closed'}">${isOpen()?'Kitchen open · 38 min delivery':'Closed · opens 11am'}</span><a class="btn btn-t" href="${B}reserve/" style="padding:12px 20px">Book a table</a><button class="cartbtn" aria-label="Cart"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6h15l-1.5 9h-12zM6 6 5 3H2"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg><b>0</b></button><button class="burger" aria-label="Menu">☰</button></div></div>`;
document.body.prepend(h);$('.burger',h).onclick=()=>$('.nav',h).classList.toggle('open');
if(page==='home'){const f=()=>h.classList.toggle('solid',scrollY>60);addEventListener('scroll',f,{passive:true});f()}
const ft=document.createElement('footer');
ft.innerHTML=`<div class="wrap g"><div><a class="logo" href="${B}"><i></i>Ọpẹ House</a><p style="margin-top:14px;max-width:300px;line-height:1.7">Modern Nigerian kitchen &amp; lounge. Two Lagos homes, one fire.</p></div>
<div><h4>Visit</h4><ul><li>Victoria Island · Adeola Odeku</li><li>Lekki · Admiralty Way</li><li>Daily 11am – 11pm</li></ul></div>
<div><h4>Explore</h4><ul>${L.map(l=>`<li><a href="${B}${l[1]}">${l[2]}</a></li>`).join('')}<li><a href="${B}track/">Track an order</a></li></ul></div>
<div><h4>Business</h4><ul><li><a href="${B}dashboard/">Manager dashboard</a></li><li>Private dining &amp; corporate</li><li>hello@opehouse.ng</li></ul></div></div>
<div class="wrap" style="margin-top:36px;font-size:12px;opacity:.55">© 2027 Ọpẹ House is a fictional brand created by ONE Market Works for demonstration.</div>`;
document.body.append(ft);
}
const bar=document.createElement('div');bar.className='demobar';
bar.innerHTML=`<span>Demo website by <b>ONE Market Works</b> · Premium package (₦600k – ₦900k)<span class="lng"> · nothing here is a real order or payment</span></span><a href="https://onemarketworks.com">onemarketworks.com</a>`;document.body.append(bar);
const toast=document.createElement('div');toast.className='toast';document.body.append(toast);
const T=m=>{toast.textContent=m;toast.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>toast.classList.remove('on'),2400)};OPE.toast=T;

/* reveal + split */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
OPE.reveal=()=>$$('.rv:not(.in)').forEach(el=>io.observe(el));OPE.reveal();
$$('.split').forEach(el=>{let i=0;el.innerHTML=el.innerHTML.replace(/(<[^>]+>)|([^\s<]+)/g,(m,t,w)=>t?t:`<span style="animation-delay:${.2+(i++)*.08}s">${w}</span>`)});
$$('[data-count]').forEach(el=>{const o=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;o.disconnect();const t=+el.dataset.count,s=performance.now();const f=n=>{const p=Math.min(1,(n-s)/1500);el.textContent=Math.round(t*(1-Math.pow(1-p,3))).toLocaleString()+(el.dataset.suf||'');p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)});o.observe(el)});

/* ================= CART ================= */
let cart=S.get('cart',[]);
const saveCart=()=>{S.set('cart',cart);const n=cart.reduce((a,c)=>a+c.q,0);$$('.cartbtn b').forEach(b=>{b.textContent=n;b.classList.toggle('on',n>0)});renderCart()};
OPE.add=(id,extras=[],note='')=>{const m=item(id);if(!m||m.so){T('Sorry, that’s sold out today');return}
 const key=id+'|'+extras.map(e=>e[0]).join(',');const ex=cart.find(c=>c.key===key);ex?ex.q++:cart.push({key,id,q:1,extras,note});saveCart();
 $$('.cartbtn').forEach(b=>{b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')});T(`Added: ${m.n}`)};
const unit=c=>item(c.id).p+c.extras.reduce((a,e)=>a+e[1],0);
const ovl=document.createElement('div');ovl.className='ov';const dr=document.createElement('aside');dr.className='drawer';
dr.innerHTML=`<div class="hd"><h3>Your order</h3><button class="x" aria-label="Close">×</button></div><div class="bd" id="cbody"></div><div class="ftr" id="cftr"></div>`;
document.body.append(ovl,dr);
const openCart=()=>{ovl.classList.add('on');dr.classList.add('on')},closeCart=()=>{ovl.classList.remove('on');dr.classList.remove('on')};OPE.openCart=openCart;
ovl.onclick=closeCart;$('.x',dr).onclick=closeCart;$$('.cartbtn').forEach(b=>b.onclick=openCart);
let mode=S.get('mode','delivery'),zone=S.get('zone',0),promo=S.get('promo','');
const totals=()=>{const sub=cart.reduce((a,c)=>a+unit(c)*c.q,0);const fee=mode==='delivery'&&sub?ZONES[zone][1]:0;const disc=promo==='OPE10'?Math.round(sub*.1):0;const svc=Math.round(sub*.05);return {sub,fee,disc,svc,tot:sub+fee+svc-disc,pts:Math.floor((sub-disc)/1000)}};
function renderCart(){const b=$('#cbody'),f=$('#cftr');if(!b)return;
 if(!cart.length){b.innerHTML=`<div class="empty"><div style="font-size:46px">🍲</div><p style="margin:12px 0 20px">Your order is empty.</p><a class="btn btn-t" href="${B}menu/">Browse the menu</a></div>`;f.innerHTML='';return}
 const t=totals();
 b.innerHTML=cart.map((c,i)=>{const m=item(c.id);return `<div class="ci"><img src="${I}${m.img}.jpg" alt=""><div><b>${m.n}</b><small>${c.extras.map(e=>e[0]).join(' · ')||'Standard'}${m.so?' · <span style="color:#ef8a57">sold out</span>':''}</small><small>${N(unit(c))}</small></div><div class="qty"><button data-i="${i}" data-d="-1">−</button><b>${c.q}</b><button data-i="${i}" data-d="1">+</button></div></div>`}).join('')+
 `<div class="seg2"><button data-m="delivery" class="${mode==='delivery'?'on':''}">🛵 Delivery</button><button data-m="pickup" class="${mode==='pickup'?'on':''}">🛍️ Pickup</button></div>
 ${mode==='delivery'?`<select class="f" id="zone">${ZONES.map((z,i)=>`<option value="${i}" ${i==zone?'selected':''}>${z[0]} · ${N(z[1])}</option>`).join('')}</select>`:`<select class="f"><option>Victoria Island · ready in 25 min</option><option>Lekki · ready in 25 min</option></select>`}
 <div style="display:flex;gap:8px"><input class="f" id="promo" placeholder="Promo code (try OPE10)" value="${promo}"><button class="btn btn-o" id="apply" style="padding:0 18px;height:47px">Apply</button></div>
 <div class="sumln"><span>Subtotal</span><span>${N(t.sub)}</span></div>${t.fee?`<div class="sumln"><span>Delivery</span><span>${N(t.fee)}</span></div>`:''}<div class="sumln"><span>Service (5%)</span><span>${N(t.svc)}</span></div>${t.disc?`<div class="sumln" style="color:#7fd3a3"><span>OPE10 discount</span><span>−${N(t.disc)}</span></div>`:''}
 <div class="sumln tot"><span>Total</span><span>${N(t.tot)}</span></div><p style="font-size:12.5px;color:#f2c14e;margin-top:8px">★ You’ll earn ${t.pts} Ọpẹ points on this order</p>`;
 f.innerHTML=`<button class="btn btn-t" id="checkout" style="width:100%">Checkout · ${N(t.tot)}</button>`;
 $$('.qty button',b).forEach(x=>x.onclick=()=>{const c=cart[x.dataset.i];c.q+=+x.dataset.d;if(c.q<1)cart.splice(x.dataset.i,1);saveCart()});
 $$('.seg2 button',b).forEach(x=>x.onclick=()=>{mode=x.dataset.m;S.set('mode',mode);renderCart()});
 $('#zone')&&($('#zone').onchange=e=>{zone=+e.target.value;S.set('zone',zone);renderCart()});
 $('#apply').onclick=()=>{const v=$('#promo').value.trim().toUpperCase();if(v==='OPE10'){promo=v;S.set('promo',v);T('10% off applied');}else{promo='';S.set('promo','');T('That code isn’t valid')}renderCart()};
 $('#checkout').onclick=()=>{if(cart.some(c=>item(c.id).so))return T('Remove sold-out items first');closeCart();checkout()};}
saveCart();

/* ================= PAYMENT (demo) ================= */
const pm=document.createElement('div');pm.className='mod';document.body.append(pm);
OPE.pay=({title,amount,fields=true,onDone})=>{
 pm.innerHTML=`<div class="pay"><div class="top"><b>Ọpẹ House · Secure checkout</b><button class="x" style="color:#fff;font-size:24px">×</button></div><div class="pb">
 ${fields?`<input id="pn" placeholder="Full name" value="${S.get('me',{}).n||''}"><input id="pp" placeholder="Phone (WhatsApp)" inputmode="tel" value="${S.get('me',{}).p||''}">`:''}
 <div style="font-size:12px;color:#777;margin-top:6px">${title}</div><div style="font-size:32px;font-weight:800">${N(amount)}</div>
 <div class="m"><button class="on" data-m="c">Card</button><button data-m="t">Transfer</button><button data-m="u">USSD</button></div>
 <div id="pmc"><input placeholder="Card number · demo, don’t enter real details" disabled><div style="display:flex;gap:8px"><input placeholder="MM/YY" disabled><input placeholder="CVV" disabled></div></div>
 <button class="go">Pay ${N(amount)}</button><div class="note">🔒 DEMO CHECKOUT · no money moves. Live site: Paystack / Flutterwave.</div></div></div>`;
 pm.classList.add('on');$('.x',pm).onclick=()=>pm.classList.remove('on');
 $$('.m button',pm).forEach(b=>b.onclick=()=>{$$('.m button',pm).forEach(x=>x.classList.toggle('on',x===b));$('#pmc').innerHTML=b.dataset.m==='c'?'<input placeholder="Card number · demo" disabled>':b.dataset.m==='t'?'<div style="background:#f4f4f4;padding:14px;border-radius:8px;margin-bottom:10px">A one-time account number appears here and confirms automatically.</div>':'<div style="background:#f4f4f4;padding:14px;border-radius:8px;margin-bottom:10px">Dial <b>*737*000*'+amount+'#</b> (demo)</div>'});
 $('.go',pm).onclick=()=>{let me={};if(fields){me={n:$('#pn').value.trim(),p:$('#pp').value.trim()};if(!me.n||me.p.replace(/\D/g,'').length<10)return T('Add your name and phone');S.set('me',me)}
  const g=$('.go',pm);g.disabled=true;g.innerHTML='<div class="spin"></div>';
  setTimeout(()=>{const ref='OPE-'+Math.random().toString(36).slice(2,7).toUpperCase();const html=onDone(ref,me);$('.pay .pb',pm).outerHTML=`<div class="okk">${html}<button class="go" style="margin-top:18px" id="okc">Done</button></div>`;$('#okc').onclick=()=>pm.classList.remove('on')},1700)}};
function checkout(){const t=totals();
 OPE.pay({title:`${cart.reduce((a,c)=>a+c.q,0)} items · ${mode==='delivery'?'Delivery to '+ZONES[zone][0]:'Pickup'}`,amount:t.tot,onDone:(ref,me)=>{
  const o={id:ref,at:Date.now(),items:cart.map(c=>({n:item(c.id).n,q:c.q,p:unit(c)})),tot:t.tot,mode,zone:ZONES[zone][0],name:me.n,phone:me.p,pts:t.pts};
  const os=S.get('orders',[]);os.unshift(o);S.set('orders',os);const l=S.get('loyalty',{});l[me.p]=(l[me.p]||0)+t.pts;S.set('loyalty',l);
  cart=[];promo='';S.set('promo','');saveCart();
  return `<div class="tick">✓</div><h3 style="font-family:var(--serif);font-size:30px;color:#111">Order placed!</h3><p style="color:#555;margin:8px 0">Ref <b>${ref}</b> · ${t.pts} points earned</p><p style="font-size:13px;color:#777">Receipt sent to WhatsApp</p><a class="go" style="display:block;margin-top:16px;text-decoration:none;background:#d4693a" href="${B}track/?id=${ref}">Track my order live →</a>`}})}

/* ================= ITEM MODAL ================= */
const im=document.createElement('div');im.className='mod';document.body.append(im);
OPE.openItem=id=>{const m=item(id);let spice='Medium';const ex=[['Extra plantain',1500],['Extra protein',3500],['Moi moi',1800],['Coleslaw',1000]];
 im.innerHTML=`<div class="box"><div class="im"><img src="${I}${m.img}.jpg" alt=""><button class="x" style="position:absolute;top:10px;right:14px;color:#fff;text-shadow:0 2px 8px #000">×</button></div><div class="bd"><h3 style="font-size:30px">${m.n}</h3><p style="color:var(--muted);margin:8px 0 6px;line-height:1.6">${m.d}</p>
 ${m.cat!=='Drinks'?`<span class="lbl">Spice level</span><div class="pills" id="sp">${['Mild','Medium','Hot','Ọpẹ Fire 🔥'].map(s=>`<button class="${s===spice?'on':''}">${s}</button>`).join('')}</div><span class="lbl">Add extras</span>${ex.map((e,i)=>`<label class="opt">${e[0]}<span>+${N(e[1])} <input type="checkbox" data-x="${i}"></span></label>`).join('')}`:''}
 <button class="btn btn-t" id="ia" style="width:100%;margin-top:20px" ${m.so?'disabled':''}>${m.so?'Sold out today':'Add to order · <span id="ip">'+N(m.p)+'</span>'}</button></div></div>`;
 im.classList.add('on');$('.x',im).onclick=()=>im.classList.remove('on');im.onclick=e=>{if(e.target===im)im.classList.remove('on')};
 const sel=()=>$$('[data-x]:checked',im).map(c=>ex[c.dataset.x]);
 $$('#sp button',im).forEach(b=>b.onclick=()=>{spice=b.textContent;$$('#sp button',im).forEach(x=>x.classList.toggle('on',x===b))});
 $$('[data-x]',im).forEach(c=>c.onchange=()=>$('#ip',im).textContent=N(m.p+sel().reduce((a,e)=>a+e[1],0)));
 $('#ia',im).onclick=()=>{OPE.add(id,m.cat!=='Drinks'?[[spice,0],...sel()]:[]);im.classList.remove('on')}};
OPE.card=m=>`<div class="dish rv"><div class="im"><img loading="lazy" src="${I}${m.img}.jpg" alt="${m.n}" data-open="${m.id}" style="cursor:pointer"><div class="tags">${m.t.map(t=>`<span>${t}</span>`).join('')}</div>${m.so?'<div class="so">SOLD OUT TODAY</div>':''}</div><div class="bd"><h3>${m.n}</h3><p>${m.d}</p><div class="ft"><span class="pr">${N(m.p)}</span><button class="add" data-add="${m.id}" ${m.so?'disabled':''} aria-label="Add">+</button></div></div></div>`;
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a){OPE.openItem(a.dataset.add);return}const o=e.target.closest('[data-open]');if(o)OPE.openItem(o.dataset.open)});

/* ================= AI CONCIERGE (demo, rule-based) ================= */
if(page!=='dash'){
const cb=document.createElement('button');cb.className='cbtn';cb.innerHTML='<i>✦</i><span>Ask Ọpẹ</span>';
const ch=document.createElement('div');ch.className='chat';
ch.innerHTML=`<div class="hd"><i>✦</i><div><b>Ọpẹ, your host</b><small>● AI concierge · replies instantly</small></div><button class="x" style="margin-left:auto">×</button></div><div class="msgs"></div><div class="sugg"></div><form class="cin"><input placeholder="Ask about the menu, a table, delivery…" aria-label="Message"><button aria-label="Send">➤</button></form>`;
document.body.append(cb,ch);
const box=$('.msgs',ch),sg=$('.sugg',ch);
const say=(html,who='b')=>{const d=document.createElement('div');d.className='msg '+who;d.innerHTML=html;box.append(d);box.scrollTop=1e6;return d};
const chips=a=>{sg.innerHTML=a.map(x=>`<button>${x}</button>`).join('');$$('button',sg).forEach(b=>b.onclick=()=>ask(b.textContent))};
const mini=m=>`<div class="mc"><img src="${I}${m.img}.jpg" alt=""><div><b style="font-size:13px">${m.n}</b><br><small>${N(m.p)}</small></div><button data-add="${m.id}">Add</button></div>`;
function reply(q){q=q.toLowerCase();const M=menu().filter(m=>!m.so);
 if(/hi|hello|hey|good (morning|afternoon|evening)/.test(q)&&q.length<25)return['Hello! I can recommend dishes, add them to your order, book a table or tell you about tonight’s events. What are you in the mood for?',['Recommend something','Book a table','Delivery to Lekki?']];
 if(/track|where.*order|my order|status/.test(q)){const o=S.get('orders',[])[0];return o?[`Your latest order <b>${o.id}</b> is on its way. <a href="${B}track/?id=${o.id}" style="color:var(--terra2)">See it live →</a>`,['Recommend something']]:['I can’t find an order on this phone yet. Want me to suggest something?',['Recommend something']]}
 if(/book|reserv|table/.test(q)){const n=(q.match(/\d+/)||[])[0];return[`Happy to. ${n?`A table for ${n}. `:''}Pick your branch, time and even the exact table on our floor plan: <a href="${B}reserve/${n?'?size='+n:''}" style="color:var(--terra2)">reserve here →</a> Tables of 6+ need a small deposit.`,['Any events this week?','Opening hours']]}
 if(/event|tonight|weekend|jazz|brunch|live/.test(q))return[`Coming up: <b>${EVENTS.map(e=>e.n+' ('+e.d+')').join('</b>, <b>')}</b>. Jazz night is ${Math.round(EVENTS[0].sold*100)}% sold. <a href="${B}events/" style="color:var(--terra2)">Get tickets →</a>`,['Book a table']];
 if(/hour|open|close|time/.test(q))return['We’re open daily, 11am to 11pm, at both branches. Kitchen takes last orders at 10:30pm.',['Where are you?','Book a table']];
 if(/where|location|address|branch|direction/.test(q))return['Victoria Island: Adeola Odeku St. Lekki: Admiralty Way, Phase 1. Both have parking and a valet on weekends.',['Book a table','Delivery areas']];
 if(/deliver|lekki|ajah|ikeja|ikoyi|yaba|surulere|zone|fee/.test(q)){const z=ZONES.find(z=>q.includes(z[0].toLowerCase().split(' ')[0]));return[z?`Yes, we deliver to ${z[0]} for ${N(z[1])}, usually 35–50 minutes.`:`We deliver across Lagos: ${ZONES.map(z=>z[0]+' '+N(z[1])).join(', ')}.`,['Recommend something','Show spicy dishes']]}
 if(/vegetarian|vegan|no meat|veg/.test(q))return['Honest answer: most of our menu has meat or fish. The kitchen will make the ofada with vegetable ayamase and egg, and our drinks are all alcohol-free options too.',['Show drinks']];
 if(/drink|mocktail|zobo|chapman/.test(q)){const d=M.filter(m=>m.cat==='Drinks');return['Our bar favourites:'+d.slice(0,3).map(mini).join(''),['Recommend a main']]}
 if(/spicy|hot|pepper/.test(q)){const d=M.filter(m=>m.t.includes('🔥 Spicy')).slice(0,3);return['If you like heat, these are the ones regulars swear by:'+d.map(mini).join(''),['Something milder','Book a table']]}
 if(/mild|kids|child|not spicy/.test(q)){const d=M.filter(m=>m.t.includes('🌱 Mild')||m.id==='catch').slice(0,2);return['Gentle on the pepper:'+d.map(mini).join('')+'<br>You can also set spice to “Mild” on any dish.',['Show drinks']]}
 if(/share|group|party|people|friends|family|office/.test(q)){const d=M.filter(m=>m.t.includes('Sharing')).slice(0,3);return['For a group, start with these and add mains:'+d.map(mini).join(''),['Book a table for 8']]}
 const b=(q.match(/(\d{1,3})[,\s]?(k|000)/)||[]);if(b.length){const lim=+b[1]*1000;const d=M.filter(m=>m.p<=lim&&m.cat!=='Drinks').sort((a,b)=>b.p-a.p).slice(0,3);return[d.length?`Best picks under ${N(lim)}:`+d.map(mini).join(''):'Everything on the mains list is above that, but our drinks start at ₦4,000.',['Show spicy dishes']]}
 const hit=M.find(m=>m.k.split(' ').some(w=>w.length>3&&q.includes(w)));if(hit)return[`Great choice. ${hit.d}`+mini(hit),['Recommend a drink','Book a table']];
 if(/recommend|suggest|best|popular|hungry|what should/.test(q)){const d=M.filter(m=>m.t.includes('⭐ Chef')).slice(0,3);return['Tonight the kitchen is proudest of these:'+d.map(mini).join(''),['Show spicy dishes','Under 12k']]}
 return['I didn’t quite catch that. I can help with the menu, delivery, tables, events and your order.',['Recommend something','Book a table','Track my order']]}
let started=false;const ask=q=>{say(q,'u');sg.innerHTML='';const t=say('<span class="typing"><span></span><span></span><span></span></span>');setTimeout(()=>{t.remove();const [a,c]=reply(q);say(a);chips(c||[])},700+Math.random()*500)};
cb.onclick=()=>{ch.classList.add('on');cb.style.display='none';if(!started){started=true;setTimeout(()=>{say(`${isOpen()?'Good to see you!':'We’re closed right now, but you can pre-order.'} I’m Ọpẹ, the house concierge. I can pick dishes for you, add them to your order and book your table.`);chips(['Recommend something','Something spicy','Book a table for 4','Under 15k','Delivery to Ajah?'])},300)}};
$('.x',ch).onclick=()=>{ch.classList.remove('on');cb.style.display=''};
$('.cin',ch).onsubmit=e=>{e.preventDefault();const i=$('input',ch);if(i.value.trim()){ask(i.value.trim());i.value=''}};
}

/* PWA */
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register(B+'sw.js',{scope:B}).catch(()=>{});
})();
