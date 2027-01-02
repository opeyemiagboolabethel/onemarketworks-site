(function(){
const B='/demos/imole-studio/';
const WA='';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const naira=n=>'₦'+Math.round(n).toLocaleString('en-NG');
const store={get(k,d){try{return JSON.parse(localStorage.getItem('imole_'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('imole_'+k,JSON.stringify(v))}catch(e){}}};
window.IMOLE={store,naira};

/* ---------- prices (owner can edit) ---------- */
const DEFAULT_PRICES={
 weddings:[{n:'Intimate',p:650000,f:['6 hours coverage','1 lead photographer','350+ edited images','Private online gallery','Highlight film (60s)']},
  {n:'Signature',p:1250000,best:1,f:['10 hours, traditional + white','2 photographers + 1 videographer','600+ edited images','Cinematic film (5 min)','Pre-wedding shoot','Premium album (30 pages)']},
  {n:'Royal',p:2400000,f:['Full weekend coverage','4-person crew + drone','Unlimited edited images','Documentary film (15 min)','Pre-wedding + destination day','Two heirloom albums']}],
 portraits:[{n:'Studio Session',p:85000,f:['45 minutes in studio','1 outfit, 1 backdrop','10 retouched images','Online gallery']},
  {n:'Editorial',p:180000,best:1,f:['2 hours, 3 looks','Makeup artist included','25 retouched images','Creative lighting set','Prints voucher']},
  {n:'Family Legacy',p:260000,f:['Up to 8 people','Studio or home location','35 retouched images','Framed 24×36 print']}],
 corporate:[{n:'Headshots',p:120000,f:['Up to 6 staff','On-site or studio','Retouched headshots','Same-week delivery']},
  {n:'Brand Story',p:450000,best:1,f:['Half-day shoot','Team, office and product','60 edited images','Social-ready crops']},
  {n:'Event Coverage',p:380000,f:['Up to 6 hours','Photo + 60s recap video','Same-day teaser images','Online gallery']}]
};
function prices(){return store.get('prices',DEFAULT_PRICES)}
window.IMOLE.prices=prices;window.IMOLE.DEFAULT_PRICES=DEFAULT_PRICES;

/* ---------- chrome ---------- */
const page=document.body.dataset.page||'home';
const links=[['home','','Home'],['portfolio','portfolio/','Portfolio'],['packages','packages/','Packages'],['journal','journal/','Journal'],['contact','contact/','Contact']];
const hdr=document.createElement('header');hdr.className='hdr'+(page==='home'?'':' solid');
hdr.innerHTML=`<div class="wrap in"><a class="logo" href="${B}">Imọlẹ<span> Studio</span></a>
<nav class="nav">${links.map(l=>`<a href="${B}${l[1]}" class="${l[0]===page?'on':''}">${l[2]}</a>`).join('')}</nav>
<a class="btn btn-gold" href="${B}book/">Book a session</a><button class="burger" aria-label="Menu">☰</button></div>`;
document.body.prepend(hdr);
$('.burger',hdr).onclick=()=>$('.nav',hdr).classList.toggle('open');
if(page==='home'){const f=()=>hdr.classList.toggle('solid',scrollY>80);addEventListener('scroll',f,{passive:true});f();}
const ft=document.createElement('footer');
ft.innerHTML=`<div class="wrap g"><div><a class="logo" href="${B}">Imọlẹ<span> Studio</span></a><p style="margin-top:16px;max-width:320px;line-height:1.7">Photography and film for weddings, portraits and brands. Lekki Phase 1, Lagos. Travelling across Nigeria and beyond.</p></div>
<div><h4>Explore</h4><ul>${links.map(l=>`<li><a href="${B}${l[1]}">${l[2]}</a></li>`).join('')}<li><a href="${B}book/">Book a session</a></li></ul></div>
<div><h4>Studio</h4><ul><li>14 Admiralty Way, Lekki</li><li>Tue – Sun · 9am – 7pm</li><li>hello@imolestudio.ng</li></ul></div>
<div><h4>Owner</h4><ul><li><a href="${B}owner/">Owner dashboard</a></li><li>Instagram · TikTok · YouTube</li></ul></div></div>
<div class="wrap" style="margin-top:40px;font-size:12px;opacity:.6">© 2027 Imọlẹ Studio. A fictional brand created by ONE Market Works for demonstration.</div>`;
document.body.append(ft);
const bar=document.createElement('div');bar.className='demobar';
bar.innerHTML=`<span>Demo website by <b>ONE Market Works</b> · Growth package (from ₦450,000)</span><a href="https://onemarketworks.com">onemarketworks.com</a>`;
document.body.append(bar);
const wa=document.createElement('a');wa.className='wa';wa.href=`https://wa.me/${WA}?text=${encodeURIComponent('Hello Imọlẹ Studio, I saw your website and I’d like to book a session.')}`;wa.target='_blank';wa.rel='noopener';
wa.innerHTML='<svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>';
document.body.append(wa);
const toast=document.createElement('div');toast.className='toast';document.body.append(toast);
window.IMOLE.toast=m=>{toast.textContent=m;toast.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>toast.classList.remove('on'),2600)};

/* ---------- scroll reveal ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.14});
$$('.rv').forEach(el=>io.observe(el));

/* ---------- word reveal ---------- */
$$('.reveal-words').forEach(el=>{const html=el.innerHTML;let i=0;el.innerHTML=html.replace(/(<[^>]+>)|([^\s<]+)/g,(m,tag,w)=>tag?tag:`<span style="animation-delay:${.15+(i++)*.09}s">${w}</span>`)});

/* ---------- hero slideshow ---------- */
const slides=$$('.hero .slide');
if(slides.length){let k=0;const dots=$('.dots'),cap=$('.slidecap');
 slides.forEach((s,i)=>{const b=document.createElement('button');b.onclick=()=>go(i);dots&&dots.append(b)});
 function go(i){slides[k].classList.remove('on');dots&&dots.children[k].classList.remove('on');k=i;slides[k].classList.add('on');dots&&dots.children[k].classList.add('on');cap&&(cap.textContent=slides[k].dataset.cap||'')}
 go(0);setInterval(()=>go((k+1)%slides.length),6000);}

/* ---------- counters ---------- */
$$('[data-count]').forEach(el=>{const o=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;o.disconnect();const t=+el.dataset.count,s=performance.now();const f=n=>{const p=Math.min(1,(n-s)/1600);el.textContent=Math.round(t*(1-Math.pow(1-p,3))).toLocaleString()+(el.dataset.suf||'');p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)});o.observe(el)});

/* ---------- reviews ---------- */
const revs=$$('.rev');if(revs.length){let r=0;revs[0].classList.add('on');setInterval(()=>{revs[r].classList.remove('on');r=(r+1)%revs.length;revs[r].classList.add('on')},5500)}

/* ---------- before/after ---------- */
$$('.ba').forEach(ba=>{const clip=$('.clip',ba),bar=$('.bar',ba);let drag=false;
 const set=x=>{const r=ba.getBoundingClientRect();let p=Math.max(0,Math.min(1,(x-r.left)/r.width))*100;clip.style.clipPath=`inset(0 ${100-p}% 0 0)`;bar.style.left=p+'%'};
 ba.addEventListener('pointerdown',e=>{drag=true;set(e.clientX)});addEventListener('pointerup',()=>drag=false);ba.addEventListener('pointermove',e=>{if(drag||e.pointerType==='mouse')set(e.clientX)})});

/* ---------- lightbox ---------- */
let lbList=[],lbI=0;const lb=document.createElement('div');lb.className='lb';lb.innerHTML='<button class="x" aria-label="Close">×</button><button class="p" aria-label="Previous">‹</button><img alt=""><button class="n" aria-label="Next">›</button><div class="cnt"></div>';document.body.append(lb);
const show=i=>{lbI=(i+lbList.length)%lbList.length;$('img',lb).src=lbList[lbI].src;$('.cnt',lb).textContent=(lbI+1)+' / '+lbList.length};
$('.x',lb).onclick=()=>lb.classList.remove('on');$('.p',lb).onclick=()=>show(lbI-1);$('.n',lb).onclick=()=>show(lbI+1);
lb.onclick=e=>{if(e.target===lb)lb.classList.remove('on')};
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowRight')show(lbI+1);if(e.key==='ArrowLeft')show(lbI-1)});
let tx=0;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX);lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(lbI+(d<0?1:-1))});
document.addEventListener('click',e=>{const img=e.target.closest('[data-lb] img');if(!img)return;const grp=img.closest('[data-lb]');lbList=$$('img',grp).filter(i=>!i.closest('.hide'));lb.classList.add('on');show(lbList.indexOf(img))});

/* ---------- portfolio filters ---------- */
$$('.chips .chip').forEach(c=>c.onclick=()=>{$$('.chips .chip').forEach(x=>x.classList.toggle('on',x===c));const f=c.dataset.f;$$('.masonry figure').forEach(fg=>fg.classList.toggle('hide',f!=='all'&&fg.dataset.cat!==f))});

/* ---------- packages ---------- */
const pk=$('#pk');
if(pk){const render=t=>{pk.innerHTML=prices()[t].map(x=>`<div class="pcard ${x.best?'best':''} rv in">${x.best?'<div class="tag">MOST BOOKED</div>':''}<h3>${x.n}</h3><div class="price">${naira(x.p)} <small>from</small></div><ul>${x.f.map(i=>`<li>${i}</li>`).join('')}</ul><a class="btn ${x.best?'btn-gold':'btn-ghost'}" href="${B}book/?pkg=${encodeURIComponent(t+':'+x.n)}">Reserve this date</a></div>`).join('')};
 $$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));render(b.dataset.t)});render('weddings');}

/* ---------- quote builder ---------- */
const qb=$('#builder');
if(qb){const st={type:'Wedding',hours:8,base:{Wedding:90000,Portrait:45000,Corporate:60000,Birthday:50000},add:{}};
 const ADD={second:['Second photographer',120000],video:['Cinematic film',350000],drone:['Drone footage',150000],album:['Heirloom album',180000],rush:['48-hour sneak peek',60000],mua:['Makeup artist',70000]};
 const calc=()=>{const base=st.base[st.type]*st.hours;let lines=[[`${st.type} coverage · ${st.hours} hrs`,base]];Object.keys(st.add).forEach(k=>st.add[k]&&lines.push(ADD[k]));const tot=lines.reduce((a,l)=>a+l[1],0);
  $('#lines').innerHTML=lines.map(l=>`<div class="ln"><span>${l[0]}</span><b>${naira(l[1])}</b></div>`).join('');$('#tot').textContent=naira(tot);$('#dep').textContent=naira(tot*.3);$('#hrsv').textContent=st.hours+' hours';
  $('#qwa').href=`https://wa.me/${WA}?text=${encodeURIComponent(`Hello Imọlẹ Studio, I built a quote on your website:\n${lines.map(l=>'• '+l[0]+': '+naira(l[1])).join('\n')}\nTotal: ${naira(tot)}\nCan we talk about my date?`)}`;};
 $$('#type button').forEach(b=>b.onclick=()=>{$$('#type button').forEach(x=>x.classList.toggle('on',x===b));st.type=b.dataset.v;calc()});
 $('#hrs').oninput=e=>{st.hours=+e.target.value;calc()};
 $$('[data-add]').forEach(c=>c.onchange=()=>{st.add[c.dataset.add]=c.checked;calc()});calc();}

/* ---------- booking ---------- */
const cal=$('#cal');
if(cal){const today=new Date();today.setHours(0,0,0,0);let view=new Date(today.getFullYear(),today.getMonth(),1);let sel=null,slot=null;
 const seed=d=>((d.getDate()*7+d.getMonth()*13)%10);
 const status=d=>{if(d<today)return'past';const s=seed(d);if(d.getDay()===1)return'bk';if(s<2)return'bk';if(s<4)return'few';return'av'};
 const stored=store.get('bookings',[]);
 const draw=()=>{$('#mon').textContent=view.toLocaleString('en-GB',{month:'long',year:'numeric'});let h=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>`<div class="dw">${d}</div>`).join('');const first=view.getDay(),days=new Date(view.getFullYear(),view.getMonth()+1,0).getDate();h+='<div></div>'.repeat(first);
  for(let i=1;i<=days;i++){const d=new Date(view.getFullYear(),view.getMonth(),i);const s=status(d);h+=`<div class="d ${s} ${sel&&+sel===+d?'sel':''}" data-d="${+d}">${i}</div>`}cal.innerHTML=h;
  $$('.d.av,.d.few',cal).forEach(c=>c.onclick=()=>{sel=new Date(+c.dataset.d);slot=null;draw();slots()})};
 const slots=()=>{const box=$('#slots');if(!sel){box.innerHTML='<p style="color:var(--muted);font-size:14px;grid-column:1/-1">Pick a date to see open times.</p>';return}
  const all=['9:00','11:00','13:00','15:00','17:00','19:00'];const s=seed(sel);box.innerHTML=all.map((t,i)=>`<button ${((i+s)%4===0)?'disabled':''} class="${slot===t?'on':''}">${t}</button>`).join('');
  $$('button:not([disabled])',box).forEach(b=>b.onclick=()=>{slot=b.textContent;slots();summ()});summ()};
 const pkgParam=new URLSearchParams(location.search).get('pkg');
 const pkgSel=$('#pkg');Object.entries(prices()).forEach(([t,arr])=>arr.forEach(x=>{const o=document.createElement('option');o.value=t+':'+x.n;o.textContent=`${x.n} (${t}) · from ${naira(x.p)}`;o.dataset.p=x.p;pkgSel.append(o)}));if(pkgParam)pkgSel.value=pkgParam;
 const price=()=>+(pkgSel.selectedOptions[0]?.dataset.p||0);
 const summ=()=>{$('#sum').innerHTML=`<div class="ln"><span>Session</span><b>${pkgSel.selectedOptions[0]?.textContent.split(' · ')[0]||'-'}</b></div><div class="ln"><span>Date</span><b>${sel?sel.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}):'-'}</b></div><div class="ln"><span>Time</span><b>${slot||'-'}</b></div><div class="ln"><span>Package price</span><b>${naira(price())}</b></div><div class="ln"><span>Deposit today (30%)</span><b style="color:var(--gold2)">${naira(price()*.3)}</b></div>`};
 pkgSel.onchange=summ;
 $('#prev').onclick=()=>{view.setMonth(view.getMonth()-1);if(view<new Date(today.getFullYear(),today.getMonth(),1))view.setMonth(view.getMonth()+1);draw()};$('#next').onclick=()=>{view.setMonth(view.getMonth()+1);draw()};
 draw();slots();
 $('#payBtn').onclick=e=>{e.preventDefault();const name=$('#nm').value.trim(),ph=$('#ph').value.trim(),em=$('#em').value.trim();
  if(!sel||!slot)return IMOLE.toast('Pick a date and time first');if(!name||ph.length<10||!/@/.test(em))return IMOLE.toast('Add your name, phone and email');
  const amt=price()*.3;const m=$('#mod');m.classList.add('on');$('#payAmt').textContent=naira(amt);$('#payEm').textContent=em;$('#payBody').style.display='';$('#payDone').style.display='none';
  $('#payGo').onclick=()=>{$('#payGo').disabled=true;$('#payGo').innerHTML='<div class="spin" style="width:20px;height:20px;margin:0 auto;border-width:3px"></div>';
   setTimeout(()=>{const ref='IML-'+Math.random().toString(36).slice(2,7).toUpperCase();const b={ref,name,ph,em,pkg:pkgSel.value,date:+sel,slot,dep:amt,total:price(),at:Date.now()};const list=store.get('bookings',[]);list.unshift(b);store.set('bookings',list);
    $('#payBody').style.display='none';$('#payDone').style.display='';$('#okRef').textContent=ref;$('#okWhen').textContent=sel.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})+' at '+slot;$('#payGo').disabled=false;$('#payGo').textContent='Pay '+naira(amt)},1800)};};
 $$('.pay .m button').forEach(b=>b.onclick=()=>{$$('.pay .m button').forEach(x=>x.classList.toggle('on',x===b));$('#cardF').style.display=b.dataset.m==='card'?'':'none';$('#trfF').style.display=b.dataset.m==='trf'?'':'none'});
 $$('.closeMod').forEach(b=>b.onclick=()=>$('#mod').classList.remove('on'));}

/* ---------- contact form ---------- */
const cf=$('#cform');if(cf)cf.onsubmit=e=>{e.preventDefault();const inq=store.get('enquiries',[]);inq.unshift({n:$('#cn',cf).value,e:$('#ce',cf).value,t:$('#ct',cf).value,m:$('#cm',cf).value,at:Date.now()});store.set('enquiries',inq);cf.reset();IMOLE.toast('Thank you. We reply within 2 hours, 9am to 7pm.')};
})();
