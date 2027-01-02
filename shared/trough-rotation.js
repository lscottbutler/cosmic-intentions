import feed from './carousel-feed.json' with { type: 'json' };
import { ENT_CARDS, ENT_MINDSET } from './ent-library-content.js';
/* Scott 13 Nov 2026: the quote band rotates — the page quote (Admin → PAGE QUOTE),
   the member's own Affirmations / Beliefs / Attitudes / Quotes (My Thoughts),
   and lines from the Entrepreneur Library cards. */
const MY_LABEL={affirmation:'MY AFFIRMATION',belief:'MY BELIEF',attitude:'MY ATTITUDE',quote:'MY QUOTE'};
let _lib=null;
function libraryLines(){
 if(_lib)return _lib;_lib=[];
 const name=t=>String(t||'').replace(/^I AM (A |AN )?|^I /,'');
 (ENT_CARDS||[]).forEach(c=>{const m=(ENT_MINDSET||{})[c.key]||{};const tag='ENTREPRENEUR LIBRARY · '+name(c.title);
  [...(c.affirmations||[]),...(c.beliefs||[]),...(m.stoic||[]),...(m.attitudes||[])].forEach(t=>t&&_lib.push({text:t,author:tag}));});
 return _lib;
}
function myLines(){
 try{const a=JSON.parse(globalThis.localStorage?.getItem('ci_notes')||'[]');
  return (Array.isArray(a)?a:[]).filter(n=>MY_LABEL[n?.cat]&&String(n.text||'').trim()).map(n=>({text:String(n.text).trim(),author:MY_LABEL[n.cat]}));}catch{return [];}
}
const _rot=new Map();
const any=a=>a[Math.floor(Math.random()*a.length)];
// Scott 13 Nov 2026: each page shows ONE quote from the Admin QUOTE LIBRARY that changes
// every 15 minutes, and no two pages show the same quote in the same hour.
const QUOTE_PAGES=['dashboard','setup','habits','myroadmap','vizlibrary','vizgoal','meditation','super-viz','dailyfocus','notes','mynotes','tasknotes','goalworkspace','gratitude','wins','cosmiclibrary','entcard','proof','runthroughs'];
function _pageOffset(pageId){
 const k=QUOTE_PAGES.indexOf(pageId);if(k>=0)return k*5;
 let h=0;for(const ch of String(pageId))h=(h*31+ch.charCodeAt(0))>>>0;return QUOTE_PAGES.length*5+(h%997);
}
let _perm=null,_permN=0;
function _permutation(n){ // fixed shuffle so the order isn't the list order
 if(_perm&&_permN===n)return _perm;
 const a=[...Array(n).keys()];let seed=20261113;
 for(let i=n-1;i>0;i--){seed=(seed*1103515245+12345)>>>0;const j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]];}
 _perm=a;_permN=n;return a;
}
// Scott 13 Nov 2026: each quote gets its own popular-font look (font, case, italic),
// fixed per quote so it doesn't flicker as the artwork changes.
const QUOTE_STYLES=[
 {f:"'Playfair Display',serif",w:700,i:'italic',t:'none',ls:'0',s:1},
 {f:"'Bebas Neue',sans-serif",w:400,i:'normal',t:'uppercase',ls:'.06em',s:1.45},
 {f:"'Montserrat',sans-serif",w:700,i:'normal',t:'uppercase',ls:'.04em',s:.88},
 {f:"'Lora',serif",w:500,i:'italic',t:'none',ls:'0',s:1.02},
 {f:"'Oswald',sans-serif",w:500,i:'normal',t:'uppercase',ls:'.03em',s:1.08},
 {f:"'Poppins',sans-serif",w:600,i:'normal',t:'capitalize',ls:'0',s:.95},
 {f:"'Merriweather',serif",w:400,i:'italic',t:'none',ls:'0',s:.95},
 {f:"'DM Serif Display',serif",w:400,i:'normal',t:'capitalize',ls:'0',s:1.12},
 {f:"'Raleway',sans-serif",w:800,i:'normal',t:'uppercase',ls:'.08em',s:.86},
 {f:"'Cormorant Garamond',serif",w:600,i:'italic',t:'none',ls:'0',s:1.2},
 {f:"'Abril Fatface',serif",w:400,i:'normal',t:'none',ls:'.01em',s:1.08},
 {f:"'Roboto Slab',serif",w:500,i:'normal',t:'capitalize',ls:'0',s:.96},
];
function _quoteStyle(text){let h=7;for(const ch of String(text))h=(h*33+ch.charCodeAt(0))>>>0;return QUOTE_STYLES[h%QUOTE_STYLES.length];}
function _ensureQuoteFonts(doc){
 if(!doc||doc.getElementById('ci-quote-fonts'))return;
 const l=doc.createElement('link');l.id='ci-quote-fonts';l.rel='stylesheet';
 l.href='https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Bebas+Neue&family=Cormorant+Garamond:ital,wght@1,600&family=DM+Serif+Display&family=Lora:ital,wght@1,500&family=Merriweather:ital@1&family=Montserrat:wght@700&family=Oswald:wght@500&family=Playfair+Display:ital,wght@1,700&family=Poppins:wght@600&family=Raleway:wght@800&family=Roboto+Slab:wght@500&display=swap';
 doc.head.appendChild(l);
}
function nextQuote(pageId){
 const admin=(globalThis.ciQuoteLibrary||[]).filter(q=>q&&q.quote);
 if(!admin.length)return '';
 const a=admin[_permutation(admin.length)[(_slot()+_pageOffset(pageId))%admin.length]];
 return a.author?a.quote+' — '+a.author:a.quote;
}

// Static, user-supplied artwork. Only artwork IDs are stored; no member content.
export function createTroughPicker(ids, storage, random = Math.random) {
  const key = 'ci-trough-assignments-v1';
  let assignments = {};
  try { const value = JSON.parse(storage?.getItem(key) || '{}'); if(value && typeof value==='object' && !Array.isArray(value)) assignments=value; } catch {}
  return function pick(pageId) {
    const previous=assignments[pageId];
    const used=new Set(Object.entries(assignments).filter(([page])=>page!==pageId).map(([,id])=>id));
    let choices=ids.filter(id=>id!==previous&&!used.has(id));
    if(!choices.length)choices=ids.filter(id=>id!==previous);
    if(!choices.length)choices=ids;
    const id=choices[Math.min(choices.length-1,Math.floor(random()*choices.length))];
    assignments[pageId]=id;
    try { storage?.setItem(key,JSON.stringify(assignments)); } catch {}
    return id;
  };
}

export const TROUGH_IDS=["2-cats", "address-book", "affirmation-trough-master-copy-1-copy-1", "blue-car", "buildings", "city-scape", "city-skyline", "death-valley", "digital-highway", "diver", "dog-star", "dots", "dragon-fly", "dragon-flys", "elephant", "everest", "fish-microphone", "fish", "fishes", "flowers", "green-fish", "hard-easy", "head-shoulders", "jumpers", "love-posters", "luers", "mountain-climber", "planets", "purple-mountains", "robots", "rocket", "sky-line-sun-rise", "sky-scrappers", "superman", "sushi-roll", "town", "tree-birds", "ufo"];

let storage;try{storage=globalThis.localStorage;}catch{}
export const CAROUSEL_ITEMS=feed.items;
const items=new Map(CAROUSEL_ITEMS.map(item=>[item.id,item]));
const pick=createTroughPicker(CAROUSEL_ITEMS.map(item=>item.id),storage);
const selections=new Map();let lastPage=null;
// Scott 13 Nov 2026: image and quote change TOGETHER every 15 minutes, different per page.
const SLOT_MS=15*60*1000;
const _slot=()=>Math.floor(Date.now()/SLOT_MS);
function slotPick(pageId){
 const ids=CAROUSEL_ITEMS.map(i=>i.id);if(!ids.length)return pick(pageId);
 const perm=_permutation(ids.length);
 return ids[perm[(_slot()*7+_pageOffset(pageId)*3)%ids.length]];
}
export function visitTroughPage(pageId, eligible=true){
 if(lastPage===pageId)return;
 lastPage=pageId;
 if(eligible)selections.set(pageId,slotPick(pageId));
}
export function attachTrough(shell,pageId){
 try{const doc=shell.ownerDocument,shellWin=(()=>{let w=globalThis;try{while(w.parent!==w&&!w.document.getElementById('review-menu'))w=w.parent;}catch{}return w;})(),mq=shellWin.matchMedia('(max-width:650px)');const set=()=>doc.documentElement.classList.toggle('ci-phone',mq.matches);set();if(!doc.ciPhoneWatch){doc.ciPhoneWatch=true;mq.addEventListener('change',set);}}catch{}
 if(shell.dataset.carouselPage!==pageId){
  shell.ciCarouselDispose?.();
  shell.dataset.carouselPage=pageId;
  delete shell.dataset.carouselReady;
 }
 selections.set(pageId,slotPick(pageId));
 shell.classList.add('ci-carousel');
 shell.setAttribute('aria-label','The Carousel');
 shell.setAttribute('role','region');
 const render=()=>{
  const request=shell.ciCarouselRequest=(shell.ciCarouselRequest||0)+1;
  const item=items.get(selections.get(pageId));
  if(!item)return;
  const card=document.createElement('div');card.className='ci-carousel-card';card.dataset.carouselId=item.id;
  card.dataset.contentType=item.type;
  if(item.image){
   const image=document.createElement('img');image.className='ci-admin-trough-art';
   image.alt=item.alt||'';image.width=1280;image.height=720;image.decoding='async';image.dataset.trough=item.id;
   image.src=item.image;
   if(item.smallImage){image.srcset=`${item.smallImage} 640w, ${item.image} 1280w`;image.sizes='(max-width: 700px) 100vw, 960px';}
   card.appendChild(image);
   // Phones: the caption baked into the art is cropped off and redrawn below it, 3x taller, text 2x (Scott, 3 Nov 2026).
   if(item.caption){card.style.setProperty('--ci-band',String((item.bandPx||88)/720));const cap=document.createElement('div');cap.className='ci-carousel-caption';cap.style.background=item.borderColor||'#0476a2';const fill=qtext=>{const i=qtext.lastIndexOf(' — '),qt=document.createElement('span'),au=document.createElement('span');qt.className='ci-q-text';au.className='ci-q-author';qt.textContent=i>0?qtext.slice(0,i):qtext;_ensureQuoteFonts(document);const st=_quoteStyle(qt.textContent);qt.style.cssText=`font-family:${st.f}!important;font-weight:${st.w}!important;font-style:${st.i}!important;text-transform:${st.t}!important;letter-spacing:${st.ls}!important;font-size:calc(1em * ${st.s})!important`;{let sc=st.s,n=0;const set=()=>{qt.style.setProperty('font-size','1.45cqw','important');};set();/* Scott 2 Jan 2027: quote text the same size as the author line */if(pageId==='dashboard')set();/* Scott 8 Dec 2026: Citadel quote text = to-do text size (15px) */const fitQ=()=>{if(!qt.isConnected){if(++n<40)setTimeout(fitQ,150);return;}let k=0;while(qt.scrollHeight>qt.clientHeight+1&&sc>.6&&k++<12){sc=+(sc-.06).toFixed(2);set();}if(++n<20)setTimeout(fitQ,250);};setTimeout(fitQ,50);document.fonts?.ready?.then(()=>setTimeout(fitQ,50));}au.textContent=i>0?qtext.slice(i+3):'';cap.replaceChildren(qt);if(au.textContent)cap.append(au);};cap.classList.add('ci-carousel-quote');card.classList.add('ci-has-quote');const qtext=nextQuote(pageId);if(qtext)fill(qtext);else{let n=0;const w=setInterval(()=>{const t=nextQuote(pageId);if(t){fill(t);clearInterval(w);}else if(++n>40)clearInterval(w);},300);}card.appendChild(cap);}
  }else{
   const text=document.createElement('p');text.className='ci-carousel-text';text.textContent=item.text||'';card.appendChild(text);
  }
  const previous=shell.firstElementChild;
  const reveal=()=>{
   if(request!==shell.ciCarouselRequest||(!shell.isConnected && previous))return;
   if(previous && previous.dataset.carouselId===item.id)return;
   shell.appendChild(card);
   globalThis.parent?.postMessage({type:'ci-carousel-border-color',color:item.borderColor,duration:previous?5000:0},globalThis.location?.origin);
   if(previous){
    // Scott 11 Nov 2026: during the 5s cross-fade, pull the previous card OUT of flow so
    // its caption (with the old borderColor) does not stack below the new one as a sliver.
    previous.style.position='absolute';previous.style.inset='0';previous.style.pointerEvents='none';
    card.animate([{opacity:0},{opacity:1}],{duration:5000,easing:'ease-in-out'});
    setTimeout(()=>previous.remove(),5000);
   }
  };
  const image=card.querySelector('img');
  if(image&&!image.complete){image.addEventListener('load',reveal,{once:true});image.addEventListener('error',()=>{}, {once:true});}else reveal();
 };
 if(shell.dataset.carouselReady){if(shell.firstElementChild?.dataset.carouselId!==selections.get(pageId))render();return;}
 shell.dataset.carouselReady='true';render();
 ciMomentsWire(shell);
 const timer=setInterval(()=>{
  if(!shell.isConnected){clearInterval(timer);return;}
  const page=shell.closest('.page');
  if(globalThis.ciHoldCarousel||document.hidden||(page&&!page.classList.contains('active')))return;
  const next=slotPick(pageId);if(next===selections.get(pageId))return;
  selections.set(pageId,next);render();
 },15000);
 shell.ciCarouselDispose=()=>clearInterval(timer);
}


/* ── MOMENTS (Scott 2 Jan 2027) ─────────────────────────────────────────────
   Tap a quote picture: the words hide so you just see the art (tap again to bring them back).
   Double-tap: the picture turns into a "moment" from your warm, compassionate life coach —
   one of your goals, one of your beliefs/affirmations, 10 slow breaths, or 1 minute of stillness.
   All positive, all love. Tap ✕ (or the picture) to return. */
const _pick = a => a[Math.floor(Math.random() * a.length)];
function _coach(kind, d) {
  const hi = d.name ? d.name + ', ' : '';
  if (kind === 'goal' && d.goals.length) {
    const g = _pick(d.goals);
    return { title: _pick(['Remember who you are becoming', 'Your goal is waiting for you', 'I see you']),
      body: _pick([`${hi}you are becoming the person who lives this: “${g}”. I believe in you completely.`,
        `${hi}“${g}” — you chose this because it matters to you. One small step today is more than enough.`,
        `${hi}picture it done: “${g}”. Feel how good that feels. You are closer than you think.`]) };
  }
  if (kind === 'belief' && d.lines.length) {
    const l = _pick(d.lines);
    return { title: _pick(['Something true about you', 'A gentle reminder', 'Hold this close']),
      body: _pick([`“${l}” Say it softly to yourself. Let it land. It's yours.`,
        `${hi}you wrote this, and it is true: “${l}”`,
        `Breathe in and read it slowly: “${l}” You are already living it.`]) };
  }
  if (kind === 'breath') return { title: 'Let’s take 10 slow breaths', body: `${hi}there's nowhere else you need to be. Breathe with the circle — in as it grows, out as it softens.`, breath: true };
  return { title: 'One minute, just for you', body: `${hi}close your eyes if you like. Let your shoulders drop. You're doing beautifully — I'll ring a soft bell when the minute is up.`, minute: true };
}
function _bell() { try { const C = new (globalThis.AudioContext || globalThis.webkitAudioContext)(); [528, 792].forEach((f, i) => { const o = C.createOscillator(), g = C.createGain(); o.frequency.value = f; o.type = 'sine'; g.gain.setValueAtTime(0.0001, C.currentTime); g.gain.exponentialRampToValueAtTime(0.18 / (i + 1), C.currentTime + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, C.currentTime + 3.5); o.connect(g).connect(C.destination); o.start(); o.stop(C.currentTime + 3.6); }); } catch (_) {} }
function ciMomentsWire(shell) {
  if (shell.dataset.momentsWired) return; shell.dataset.momentsWired = '1';
  const doc = shell.ownerDocument;
  if (!doc.getElementById('ci-moments-css')) {
    const st = doc.createElement('style'); st.id = 'ci-moments-css';
    st.textContent = `.ci-carousel{cursor:pointer;touch-action:manipulation;-webkit-user-select:none;user-select:none}
.ci-carousel.ci-words-off .ci-carousel-caption,.ci-carousel.ci-words-off .ci-carousel-text{visibility:hidden}
.ci-carousel.ci-words-off .ci-carousel-card{overflow:hidden}
.ci-carousel.ci-words-off .ci-admin-trough-art{transform:scale(calc(1 / (1 - var(--ci-band,.1222))));transform-origin:50% 0;transition:transform .35s ease}
.ci-carousel .ci-admin-trough-art{transition:transform .35s ease}
.ci-moment{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:6% 8%;box-sizing:border-box;text-align:center;color:#fff;background:radial-gradient(120% 90% at 50% 40%,rgba(120,70,140,.92),rgba(24,20,48,.95));animation:ciMomIn .5s ease both;cursor:default}
@keyframes ciMomIn{from{opacity:0;transform:scale(.98)}to{opacity:1;transform:none}}
.ci-moment h3{margin:0;font:700 clamp(16px,2.6vw,26px)/1.25 Georgia,'Times New Roman',serif;letter-spacing:.01em}
.ci-moment p{margin:0;max-width:40em;font:400 clamp(13px,1.9vw,19px)/1.5 Arial,sans-serif;opacity:.95}
.ci-moment-x{position:absolute;top:10px;right:12px;width:32px;height:32px;border-radius:50%;border:0;background:rgba(255,255,255,.18);color:#fff;font:700 16px/1 Arial;cursor:pointer}
.ci-moment-ring{width:clamp(70px,14vw,130px);height:clamp(70px,14vw,130px);border-radius:50%;background:radial-gradient(circle,rgba(255,236,200,.95),rgba(255,180,140,.55) 60%,rgba(255,180,140,0) 72%);transform:scale(.55);transition:transform 4s ease-in-out}
.ci-moment-count{font:800 clamp(14px,2vw,18px)/1 Arial,sans-serif;letter-spacing:.12em}
.ci-moment-go{border:0;border-radius:999px;background:#fff!important;color:#2a1f3d!important;-webkit-text-fill-color:#2a1f3d!important;padding:10px 18px;font:800 12px/1 Arial,sans-serif;letter-spacing:.1em;cursor:pointer}`;
    doc.head.appendChild(st);
  }
  let tmr = 0;
  const close = () => { shell.querySelectorAll('.ci-moment').forEach(m => { m.__stop?.(); m.remove(); }); globalThis.ciHoldCarousel = false; };
  const open = () => {
    close();
    const d = (globalThis.ciMomentData?.() || (() => { try { return globalThis.parent?.ciMomentData?.(); } catch (_) {} })() || { name: '', goals: [], lines: [] });
    const kinds = ['breath', 'minute']; if (d.goals.length) kinds.push('goal', 'goal'); if (d.lines.length) kinds.push('belief', 'belief');
    const kind = _pick(kinds), c = _coach(kind, d);
    const m = doc.createElement('div'); m.className = 'ci-moment'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', c.title);
    m.innerHTML = `<button type="button" class="ci-moment-x" aria-label="Back to the picture">✕</button><h3></h3><p></p>`;
    m.querySelector('h3').textContent = c.title; m.querySelector('p').textContent = c.body.charAt(0).toUpperCase() + c.body.slice(1);
    globalThis.ciHoldCarousel = true;
    if (c.breath || c.minute) {
      const ring = doc.createElement('div'); ring.className = 'ci-moment-ring';
      const cnt = doc.createElement('div'); cnt.className = 'ci-moment-count';
      const go = doc.createElement('button'); go.type = 'button'; go.className = 'ci-moment-go'; go.textContent = c.breath ? 'BEGIN' : 'START THE MINUTE';
      m.append(ring, cnt, go);
      let iv = 0; m.__stop = () => clearInterval(iv);
      go.onclick = e => {
        e.stopPropagation(); go.remove();
        if (c.breath) {
          let n = 0, inhale = true; const step = () => { inhale ? (n++, ring.style.transform = 'scale(1)', cnt.textContent = `BREATHE IN · ${n} of 10`) : (ring.style.transform = 'scale(.55)', cnt.textContent = `BREATHE OUT · ${n} of 10`);
            if (!inhale && n >= 10) { clearInterval(iv); setTimeout(() => { cnt.textContent = ''; m.querySelector('h3').textContent = 'Beautiful.'; m.querySelector('p').textContent = 'Ten breaths of calm — that was a gift to yourself. Carry this feeling with you.'; _bell(); }, 4000); }
            inhale = !inhale; };
          step(); iv = setInterval(step, 4000);
        } else {
          let left = 60; ring.style.transition = 'transform 6s ease-in-out'; let grow = true;
          const tick = () => { cnt.textContent = `${left}s`; if (left % 6 === 0) { ring.style.transform = grow ? 'scale(1)' : 'scale(.6)'; grow = !grow; }
            if (left-- <= 0) { clearInterval(iv); cnt.textContent = ''; m.querySelector('h3').textContent = 'Welcome back.'; m.querySelector('p').textContent = 'A whole minute of stillness. You showed up for yourself — I\u2019m proud of you.'; _bell(); } };
          tick(); iv = setInterval(tick, 1000);
        }
      };
    }
    m.addEventListener('click', e => e.stopPropagation());
    m.addEventListener('dblclick', e => e.stopPropagation());
    m.querySelector('.ci-moment-x').onclick = e => { e.stopPropagation(); close(); };
    shell.appendChild(m);
  };
  shell.addEventListener('click', e => {
    if (e.target.closest('.ci-moment,a,button')) return;
    clearTimeout(tmr); tmr = setTimeout(() => shell.classList.toggle('ci-words-off'), 280);
  });
  shell.addEventListener('dblclick', e => {
    if (e.target.closest('.ci-moment')) return;
    e.preventDefault(); clearTimeout(tmr); open();
  });
}
