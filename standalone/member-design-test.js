/* Review-only overlay. Canonical app/player files are never rewritten.
   No service calls, account writes, analytics or invented save/progress states.
   Session storage contains only the last public feature identifier. */
/* Scott 24 Nov 2026: card headings use the same letter tiles as the CITADEL title (dark grey / black per letter). */
/* Scott 1 Jan 2027: alternative title style — plain white title on a narrow red blob (MY OPTIONS → BLOB TITLES). */
window.ciBlobBg="url('data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 670 455" preserveAspectRatio="none"><path fill="#BE1504" d="M150 8 C240 -4 330 10 420 4 C520 -2 600 6 640 60 C675 110 672 200 668 270 C664 340 650 390 560 412 C470 432 360 460 230 452 C120 446 40 420 14 340 C-6 270 -2 150 26 90 C52 36 90 16 150 8 Z"/></svg>')+"')";
window.ciTiles=function(t,px){px=px||20;let i=0;let blob=false;try{localStorage.removeItem('ci_opt_blobtitles');}catch(_){}
 if(blob)return '<span data-ci-tiles="'+String(t).replace(/"/g,'')+'" data-ci-blob style="display:inline-block;padding:10px 26px 11px;background:'+window.ciBlobBg+' center/100% 100% no-repeat;color:#fff;font:800 '+Math.round(px*.85)+'px/1.15 Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;white-space:normal">'+String(t).replace(/[&<>]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[x]))+'</span>';
 return '<span data-ci-tiles="'+String(t).replace(/"/g,'')+'" style="display:inline-flex;flex-wrap:wrap;gap:'+Math.round(px*.4)+'px;align-items:center;font:600 '+px+'px/1.2 \'Arial Narrow\',Arial,sans-serif;text-transform:uppercase">'+String(t).split(' ').map(w=>w==='/'?'<span aria-hidden="true" style="display:inline-block;width:'+Math.round(px*.55)+'px"></span>'/* Scott 2 Jan 2027: "/" in a title = an empty gap, no tile */:'<span style="display:inline-flex;gap:2px">'+[...w].map(c=>'<span style="display:inline-flex;align-items:center;justify-content:center;background:'+(i++%2?'#171717':'#4a4a4a')+';color:#fff;border-radius:2px;padding:0 3px;line-height:1.2">'+c.replace(/[&<>]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[x]))+'</span>').join('')+'</span>').join('')+'</span>';};
/* Scott 8 Dec 2026: the big five card titles use the same round icons as "WHAT DO YOU WANT TO DO?" (copied from #quick-nav). */
window.ciShape=function(k,px){px=px||40;const key={MEDITATION:'meditation',HABITS:'daily-habits',GOALS:'goals',GRATITUDE:'new-gratitude'}[k];let inner='',ring='#1e5fae';
 if(key){const b=document.querySelector('#quick-nav [data-quick-nav="'+key+'"]');const sv=b&&b.querySelector('svg');if(!sv)return '';inner=sv.innerHTML;ring=(b.getAttribute('style')||'').replace(/.*--ring:\s*([^;]+).*/,'$1')||ring;}
 else if(k==='JOURNAL'){inner='<path d="M7 4h13v20H7zM7 4v20M10 9h7M10 13h7M10 17h4"/>';}else return '';
 return '<svg viewBox="0 0 28 28" width="'+px+'" height="'+px+'" aria-hidden="true" style="vertical-align:middle;margin-right:'+(px<40?0:12)+'px;flex:none;padding:'+Math.round(px*.22)+'px;box-sizing:border-box;border-radius:50%;background:'+ring+';color:#fff;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round">'+inner+'</svg>';};

 /* Scott 27 Nov 2026: MY DAILY RUNTHROUGH — the Perfect Day (all five steps today) + streak and to-dos. */
 /* Scott 27 Nov 2026: Runthrough steps are links — on the Citadel they jump to that card, elsewhere they open the page. */
 window.ciRunthroughGo=k=>{if(k==='goals'){/* Scott 20 Dec 2026: Goals opens the Goals page (?feature=goals), not the Citadel card */if(window.__ciOpenFeature)window.__ciOpenFeature('goals');else location.href='/standalone/member-design-test.html?feature=goals';return;}const card={meditation:'[data-card-med]',habits:'[data-card-habits]',goals:'[data-card-goals]',journal:'[data-card-journal]',gratitude:'[data-card-grat]'}[k];const feat={meditation:'meditation',habits:'habits',goals:'action-plan',journal:'journal',gratitude:'gratitude'}[k];
  try{const f=document.getElementById('ci-review-frame');const c=f&&f.contentDocument&&f.contentDocument.querySelector('#ci-my-focus '+card);if(c&&c.getClientRects().length){window.scrollTo({top:window.scrollY+f.getBoundingClientRect().top+c.getBoundingClientRect().top-12,behavior:'smooth'});return;}}catch(_){}
  if(feat&&window.__ciOpenFeature)window.__ciOpenFeature(feat);};
 /* Scott 8 Dec 2026: THE PERFECT DAY text is editable on Admin → EDIT EACH PAGE → CITADEL (content_blocks 'citadel-perfect-day'). */
 fetch('https://wbqzwbubbeorcknevips.supabase.co/rest/v1/content_blocks?select=body&slug=eq.citadel-perfect-day',{headers:{apikey:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndicXp3YnViYmVvcmNrbmV2aXBzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU0NTM3NzMsImV4cCI6MjA5MTAyOTc3M30.mF_YGj1E2ib0mEx07lkZyjgBzdGDT7saK8wofEjcqNc'}}).then(r=>r.json()).then(a=>{const t=a&&a[0]&&String(a[0].body||'').trim();if(t)window.__ciPDText=t.replace(/^<p>|<\/p>$/g,'');}).catch(()=>{});
 window.ciJournalStamp=(dd)=>{const d=dd?new Date(dd+'T12:00:00'):new Date(),M=['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'][d.getMonth()],W=['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'][d.getDay()];return '<div aria-hidden="true" style="position:absolute;right:26px;top:16px;z-index:2;pointer-events:none;text-align:right;color:#34456b;opacity:.88;text-shadow:0 0 .6px rgba(52,69,107,.6)"><div style="font:900 32px/1 \'Courier New\',Courier,monospace;letter-spacing:.06em">'+W+'</div><div style="margin-top:5px;font:700 12px/1 \'Courier New\',Courier,monospace;letter-spacing:.22em">'+M+' &bull; '+d.getDate()+' &bull; '+d.getFullYear()+'</div></div>';};/* Scott 8 Dec 2026: date stamp, upper-left of the journal page */
 window.ciRunthroughHTML=st=>{const S=st.steps||{};const L=[['meditation','Meditate','clear your head first thing'],['habits','Habits','see what needs doing today'],['goals','Goals','pick the actions that move you forward'],['journal','Journal','where you are, where you are going'],['gratitude','Gratitude','finish empowered']];
  const n=L.filter(x=>S[x[0]]).length,perfect=n===5;
  const row=([k,t,d],i)=>`<li onclick="top.ciRunthroughGo&&top.ciRunthroughGo('${k}')" role="link" style="cursor:pointer;display:flex;align-items:center;gap:12px;padding:8px 0;${i<4?'border-bottom:1px solid #eee;':''}">${S[k]?'<span style="flex:0 0 28px;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font:800 14px/1 Arial,sans-serif;background:#2e7d32;color:#fff">✓</span>':window.ciShape(k.toUpperCase(),28)}<span style="font:400 15px/1.35 Arial,sans-serif;color:#171717"><b style="text-decoration:underline;text-underline-offset:3px">${t}</b> — ${d}</span><span aria-hidden="true" style="margin-left:auto;font:700 18px/1 Arial,sans-serif;color:#999">›</span></li>`;
  const tile=(v,l)=>`<div style="flex:1 1 120px;background:#f4f1ec;border-radius:10px;padding:12px;text-align:center"><div style="font:800 16px/1.3 Arial,sans-serif;color:#000">${v}</div><div style="font:700 11px/1.3 Arial,sans-serif;letter-spacing:.08em;color:#555;margin-top:4px">${l}</div></div>`;
  return `<p data-pd-text style="margin:29px 0 50px;max-width:560px;font:400 15px/1.55 Arial,sans-serif;color:#171717">${window.__ciPDText||`<b>THE PERFECT DAY</b> is all five, done today. It’s scary how empowered you become when you pull it off. The first time I did it, it scared me to death. I could feel my inner voice pushing back as I started to change. I knew I was onto something when I felt the inner resistance. <i>— Scott, Founder</i>`}</p>`
   +`<div data-pd-badge style="display:flex;align-items:center;justify-content:space-between;margin:0 0 4px"><span></span><span style="font:800 13px/1.2 Arial,sans-serif;letter-spacing:.06em;padding:6px 10px;border-radius:999px;${perfect?'background:#2e7d32;color:#fff':'background:#000;color:#fff'}">${perfect?'PERFECT DAY ✓':n+' OF 5 DONE'}</span></div>`
   +`<ol style="list-style:none;margin:0 0 14px;padding:0">${L.map(row).join('')}</ol>`
   ;};/* Scott 8 Dec 2026: Day Streak / To-dos Done tiles + tagline removed (now in MY STATS) */
(() => {
 const frame=document.getElementById('ci-review-frame');
 const status=document.getElementById('review-status');
 const title=document.getElementById('feature-title');
 // Phones: title gets its own full-width row above To Do / Goals; reserve its height.
 try{new ResizeObserver(()=>title.closest('.orientation')?.style.setProperty('--title-h',title.offsetHeight+'px')).observe(title);}catch{}
 const purpose=document.getElementById('feature-purpose');
 const next=document.getElementById('feature-next');
 purpose.remove();next.remove();title.parentElement.querySelector('.eyebrow')?.remove();
 const addNote=document.getElementById('add-note');
 let pendingDashboard=false,dashboardLoadTimer=0;
 const menu=document.getElementById('review-menu');
 const menuTrigger=document.getElementById('review-menu-trigger');
 menuTrigger.addEventListener('click',()=>menu.showModal());
 const features={
  home:['Citadel','Start with a goal, or choose a practice from your existing menu.','Open a goal to choose Visualization or Roadmap.'],
  goals:['Goals','Keep your direction visible, in your own words.',''],
  'daily-habits':['Habits','Work through your existing daily routine.',''],
  'action-plan':['My Roadmap','Bring your next actions and Roadmap together.','Switch My Actions / Roadmap, or use the plus tab for both. The pencil opens an action note.'],
  visualization:['Visualization','Choose the goal you want to rehearse.','Open a goal for its existing visualization choices. Playback uses your Master Player.'],
  'super-viz':['Visualize','Rehearse the next step toward your goal.','Choose relaxation, Guided or Unguided, and your practice time. Visualization guidance is a temporary draft.'],
  meditation:['Meditation','Make space for your chosen meditation practice.','Choose Unguided, Lightly Guided or Guided, then select 1 to 60 minutes. Press Play to begin.'],
  'new-gratitude':['GRATITUDE','Make space for your chosen gratitude practice.','Press Play to begin. Open GRATITUDE MENU to choose your session.'],
  favorites:['My Favorites Reel','Keep your saved practices together.','Review your reel, then press Play My Reel.'],
  thoughts:['My Thoughts','Keep the words and ideas that matter to you.','ADD A THOUGHT opens your existing entry categories.'],
  journal:['My Journal','Reflect in your own words.',''],
  gratitude:['Gratitude','Choose from your existing gratitude practices.','Use the current page choices to select a practice.'],
  wins:['My Wins','Record the progress you notice.','Add a win using the existing form; your entries remain yours.'],
  'task-notes':['Notes','Find your goal and action notes in one place.','Open TO DO to see the connected notes and journal entries.'],
  'goal-workspace':['TO DO','Keep a goal’s notes, actions and journal entries together.',''],
  'cosmic-library':['Cosmic Library','Explore your existing collection of ideas and lessons.','Search by topic, or clear your filters to return to the full collection.'],
  'entrepreneur-library':['Entrepreneur Library','Explore your existing entrepreneur skills.','Choose a skill card to open its individual experience.'],
  'ent-card':['Entrepreneur Cards','Work with the selected skill.',''],
  admin:['Admin','Your existing administrator workspace.','Owner access is required. Member presentation changes do not apply here.']
 };


 const headerSticker=document.createElement('button');headerSticker.id='header-encouragement';headerSticker.type='button';
 headerSticker.setAttribute('aria-label','Tap for encouragement');headerSticker.title='Tap to hear a little encouragement';
 const headerStickerImage=document.createElement('img');headerStickerImage.alt='';headerStickerImage.draggable=false;headerSticker.append(headerStickerImage);
 document.querySelector('.orientation').append(headerSticker);
 const headerStickerFiles=['rocket','baloon','doll','paint-brush','hand-bird','lungs','tiger','flowers','record-player','panda','messenger','dino','respect','dog','bullhorn','ship','travel','hand-puppet','batter'];
 headerSticker.addEventListener('click',()=>{
  const docs=[...searchDocuments(),...searchDocuments(document.getElementById('header-admin-note-frame')?.contentDocument)];
  const voice=docs.map(doc=>doc.defaultView).find(win=>typeof win?.playEncouragement==='function');
  if(voice){voice.playEncouragement();headerSticker.title='Tap to hear a little encouragement';}
  else headerSticker.title='Voice-over is still loading. Please try again.';
 });

const headerCalendar=document.createElement('div');headerCalendar.id='header-calendar';
 const calendarDate=document.createElement('time'),calendarDay=document.createElement('strong');headerCalendar.append(calendarDate,calendarDay);
 document.querySelector('.orientation').append(headerCalendar);
 // Meditation onboarding is separate from the locked Meditation player engine.
 const instructionsTrigger=document.createElement('button');
 instructionsTrigger.id='meditation-instructions-trigger';
 instructionsTrigger.type='button';
 instructionsTrigger.textContent='Instructions';
 instructionsTrigger.hidden=true;
 instructionsTrigger.setAttribute('aria-haspopup','dialog');
 instructionsTrigger.setAttribute('aria-controls','meditation-instructions-tour');
 document.querySelector('.orientation').append(instructionsTrigger);
 // Habits usage stats (text placeholders; styling to be designed later).
 const habitStats=document.createElement('div');habitStats.id='habit-stats';habitStats.hidden=true;
 // Scott 13 Nov 2026: the "Great effort today…" message is removed (REVIEW box replaces it).
 habitStats.innerHTML='<p class="hs-message" id="hs-message" aria-live="polite" hidden></p><div class="hs-circle" role="img" aria-label="Day streak" title="Day streak: days in a row with at least one habit checked off"><b id="hs-streak">0</b></div>';
 document.querySelector('.orientation').append(habitStats);
 function updateHabitStats(){
  if(habitStats.hidden)return;
  const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch{return null;}};
  const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const counts={};
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);const m=/^ci_habits_(\d{4}-\d{2}-\d{2})$/.exec(k||'');if(!m)continue;const v=read(k);const n=v?Object.values(v).filter(Boolean).length:0;if(n)counts[m[1]]=n;}
  const now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  const list=read('ci_habit_list');const total=Array.isArray(list)?list.length:0;
  const doneToday=Array.isArray(list)?list.filter(h=>(read('ci_habits_'+key(today))||{})[h.id]).length:0;
  let streak=0;const d=new Date(today);if(!counts[key(d)])d.setDate(d.getDate()-1);
  while(counts[key(d)]){streak++;d.setDate(d.getDate()-1);}
  const weekStart=new Date(today);weekStart.setDate(today.getDate()-((today.getDay()+6)%7));
  let week=0,month=0,year=0;
  for(const [k,n] of Object.entries(counts)){const [y,mo,da]=k.split('-').map(Number);const day=new Date(y,mo-1,da);if(day>today)continue;
   if(y===today.getFullYear()){year+=n;if(mo-1===today.getMonth())month+=n;}if(day>=weekStart)week+=n;}
  let last='none yet';const ts=Number(read('ci_habit_last_done'))||0;
  if(ts){const h=Math.floor((Date.now()-ts)/3600000);last=h<1?'under 1 hour ago':h+(h===1?' hour ago':' hours ago');}
  else{const days=Object.keys(counts).sort();const lastDay=days[days.length-1];if(lastDay){const [y,mo,da]=lastDay.split('-').map(Number);const ago=Math.round((today-new Date(y,mo-1,da))/86400000);last=ago<=0?'today':ago===1?'yesterday':ago+' days ago';}}
  // Morning script. {name} = first word of YOUR NAME (My Thoughts page); {lastHabit} = last habit checked off yesterday.
  const HABIT_SCRIPTS={morning:['Great effort today{name}.',"Let's knock out our first habit and get the day started on a positive note.","Let's build on {lastHabit} from yesterday."]};
  const firstName=String((read('ci_pegboard')||{})['pb-name']||'').trim().split(/\s+/)[0];
  const yesterday=new Date(today);yesterday.setDate(today.getDate()-1);
  const yDone=read('ci_habits_'+key(yesterday))||{},habits=Array.isArray(list)?list:[];
  let lastHabit=habits.find(h=>h.id===read('ci_habit_last_id_'+key(yesterday))&&yDone[h.id]);
  if(!lastHabit)lastHabit=habits.filter(h=>yDone[h.id]).pop();
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  document.getElementById('hs-message').innerHTML=HABIT_SCRIPTS.morning
   .filter(line=>!line.includes('{lastHabit}')||lastHabit)
   .map(line=>esc(line).replace('{name}',firstName?', <strong>'+esc(firstName)+'</strong>':'').replace('{lastHabit}','<strong>'+esc(lastHabit?.name||'')+'</strong>'))
   .join(' ');
  document.getElementById('hs-streak').textContent=streak;
 }
 addEventListener('storage',e=>{if(!e.key||/^ci_habit/.test(e.key))updateHabitStats();});
 setInterval(updateHabitStats,60000);addEventListener('focus',updateHabitStats);
 const instructionTour=document.createElement('dialog');
 instructionTour.id='meditation-instructions-tour';
 instructionTour.setAttribute('aria-labelledby','meditation-tour-title');
 instructionTour.innerHTML=`<div class="ci-tour-panel">
   <div class="ci-tour-top"><h2 id="meditation-tour-title">How Meditation Works</h2><button id="ci-tour-close" type="button" aria-label="Close instructions">✕</button></div>
   <div class="ci-tour-stage"><video class="ci-tour-video" src="/standalone/media/meditation-walkthrough.webm?v=20261027" muted playsinline preload="none" aria-label="Recording of the real Meditation player being used"></video><div class="ci-tour-caption" aria-live="polite"><span class="ci-tour-step-number"></span><h3 class="ci-tour-heading"></h3><p class="ci-tour-description"></p></div></div>
   <div class="ci-tour-progress" aria-hidden="true"><span></span></div>
   <div class="ci-tour-actions"><button id="ci-tour-prev" type="button">Previous</button><button id="ci-tour-play" type="button">Pause demo</button><button id="ci-tour-next" type="button">Next</button></div>
   <button id="ci-tour-try" type="button">Go to the real Meditation player</button>
 </div>`;
 document.body.append(instructionTour);
 // Real screen recordings of the actual pages in use (standalone/media/*-walkthrough.webm).
 // Each step starts at the second where that action happens in its recording.
 const TOURS={
  meditation:{name:'Meditation',heading:'How Meditation Works',video:'/standalone/media/meditation-walkthrough.webm?v=20261027',steps:[
  {at:0,title:'Open your settings',detail:'Click CURRENTLY PLAYING to open the session settings.'},
  {at:5.3,title:'Relaxation',detail:'Open Relaxation and choose how long to settle in before the meditation, or leave it Off.'},
  {at:14.3,title:'Meditation Guidance',detail:'Choose Unguided (bells only), Lightly Guided, or Guided.'},
  {at:23.1,title:'Meditation Time',detail:'Pick your session length, from 1 to 60 minutes. Click CURRENTLY PLAYING again to close the settings.'},
  {at:36.5,title:'Press Play',detail:'Press Play. The opening invites you to close your eyes, then your session begins.'},
  {at:46.9,title:'Pause and resume',detail:'Press the center button to pause. Press it again to resume where you left off.'},
  {at:58.2,title:'Session complete',detail:'The session runs to its end (sped up here). A bell marks the finish and Session complete appears.'}
 ]},
  gratitude:{name:'Gratitude',heading:'How Gratitude Works',video:'/standalone/media/gratitude-walkthrough.webm?v=20261027',steps:[
   {at:0,title:'Open your settings',detail:'Click CURRENTLY PLAYING to open the session settings.'},
   {at:6.5,title:'Gratitude Module',detail:'Choose a module, or Random to let the player pick one for you.'},
   {at:21.1,title:'Gratitude Time',detail:'Choose how long your quiet gratitude time lasts after the images. Click CURRENTLY PLAYING again to close the settings.'},
   {at:38.2,title:'Press Play',detail:'Press Play. The session opens with things others in the Cosmic Community are grateful for.'},
   {at:55.4,title:'Pause and resume',detail:'Press the center button to pause. Press it again to resume where you left off.'},
   {at:67.8,title:'The images',detail:'Each image shows something to be grateful for (sped up here).'},
   {at:86.5,title:'Your quiet time',detail:'Then comes your quiet time to reflect on what you are grateful for (sped up here).'},
   {at:99.5,title:'Session complete',detail:'When your time is up, the player returns to its start, ready for your next session.'}
  ]},
  'daily-habits':{name:'Habits',heading:'How Habits Work',video:'/standalone/media/habits-walkthrough.webm?v=20261027',steps:[
   {at:0,title:'Your day, in four parts',detail:'Your habits are grouped into Morning, Day, Evening and Before Sleep. Your checklist starts fresh each day.'},
   {at:10.4,title:'Tick off a habit',detail:'Click the circle next to a habit when you complete it. The count on each section shows how many are done.'},
   {at:19.9,title:'Choose a time of day',detail:'Click Morning, Day, Evening or Before Sleep to focus on that part of your day.'},
   {at:26.8,title:'Edit habits',detail:'Click EDIT HABITS to add, rename, reorder or remove habits. Type a new habit, choose its time of day, then click + Add.'},
   {at:48.6,title:'Back to your checklist',detail:'Click BACK TO DAILY CHECKLIST. Your new habit is ready to tick off. Changes save automatically.'}
  ]},
  goals:{name:'Goals',heading:'How Goals Work',video:'/standalone/media/goals-walkthrough.webm?v=20261027',steps:[
   {at:0,title:'Your goals',detail:'Each goal is written as an I AM statement and has its own letter: A, B, C.'},
   {at:9.6,title:'Open a goal',detail:'Click a goal to open it. VISUALIZATION rehearses it; ROADMAP turns it into next steps.'},
   {at:18.9,title:'Add a goal',detail:'Click ADD A GOAL and write your goal as an I AM statement.'},
   {at:29.2,title:'Dates and category',detail:'Optionally add a start date, a target date and a category.'},
   {at:36.5,title:'Save',detail:'Click Save. Your new goal joins your list with its own letter.'}
  ]}
 };
 TOURS['new-gratitude']=TOURS.gratitude;// both menu entries open the same Gratitude player
 let tourKey='meditation',tourSteps=TOURS.meditation.steps;
 const tourVideo=instructionTour.querySelector('.ci-tour-video');
 let tourIndex=-1;
 const stepAt=time=>{let i=0;tourSteps.forEach((step,k)=>{if(time>=step.at-0.05)i=k;});return i;};
 const showTourStep=index=>{
  if(index===tourIndex)return;tourIndex=index;const step=tourSteps[index];
  instructionTour.querySelector('.ci-tour-step-number').textContent='STEP '+(index+1)+' OF '+tourSteps.length;
  instructionTour.querySelector('.ci-tour-heading').textContent=step.title;
  instructionTour.querySelector('.ci-tour-description').textContent=step.detail;
  instructionTour.querySelector('#ci-tour-prev').disabled=index===0;
  instructionTour.querySelector('#ci-tour-next').disabled=index===tourSteps.length-1;
 };
 const updateTourButton=()=>{instructionTour.querySelector('#ci-tour-play').textContent=tourVideo.paused?(tourVideo.ended?'Replay':'Play demo'):'Pause demo';};
 const seekTour=index=>{tourVideo.currentTime=tourSteps[index].at+0.01;showTourStep(index);};
 tourVideo.addEventListener('timeupdate',()=>{showTourStep(stepAt(tourVideo.currentTime));if(tourVideo.duration)instructionTour.querySelector('.ci-tour-progress span').style.width=(tourVideo.currentTime/tourVideo.duration*100)+'%';});
 ['play','pause','ended'].forEach(type=>tourVideo.addEventListener(type,updateTourButton));
 const stopTour=()=>tourVideo.pause();
 instructionsTrigger.addEventListener('click',()=>{
  tourKey=TOURS[current]?current:'meditation';const tour=TOURS[tourKey];tourSteps=tour.steps;
  instructionTour.querySelector('#meditation-tour-title').textContent=tour.heading;
  instructionTour.querySelector('#ci-tour-try').textContent='Go to the real '+tour.name+' page';
  tourVideo.setAttribute('aria-label','Recording of the real '+tour.name+' page being used');
  if(tourVideo.getAttribute('src')!==tour.video)tourVideo.setAttribute('src',tour.video);
  tourIndex=-1;tourVideo.preload="auto";instructionTour.showModal();
  const begin=()=>{seekTour(0);tourVideo.play().catch(updateTourButton);};
  if(tourVideo.readyState>=1)begin();else tourVideo.addEventListener('loadedmetadata',begin,{once:true});
 });
 instructionTour.querySelector('#ci-tour-close').addEventListener('click',()=>instructionTour.close());
 instructionTour.addEventListener('close',stopTour);
 instructionTour.addEventListener('click',event=>{if(event.target===instructionTour)instructionTour.close();});
 instructionTour.querySelector('#ci-tour-play').addEventListener('click',()=>{if(tourVideo.ended)seekTour(0);tourVideo.paused?tourVideo.play().catch(updateTourButton):tourVideo.pause();});
 instructionTour.querySelector('#ci-tour-prev').addEventListener('click',()=>seekTour(Math.max(0,stepAt(tourVideo.currentTime)-1)));
 instructionTour.querySelector('#ci-tour-next').addEventListener('click',()=>seekTour(Math.min(tourSteps.length-1,stepAt(tourVideo.currentTime)+1)));
 instructionTour.querySelector('#ci-tour-try').addEventListener('click',()=>{instructionTour.close();openFeature(tourKey);document.querySelector('.member-player-columns')?.scrollIntoView({behavior:'smooth',block:'start'});});

 function updateHeaderCalendar(){
  const now=new Date(),year=now.getFullYear(),month=now.getMonth(),day=now.getDate();
  const ordinal=Math.floor((Date.UTC(year,month,day)-Date.UTC(year,0,0))/86400000);
  const days=(Date.UTC(year+1,0,1)-Date.UTC(year,0,1))/86400000;
  calendarDate.dateTime=year+'-'+String(month+1).padStart(2,'0')+'-'+String(day).padStart(2,'0');
  calendarDate.textContent=new Intl.DateTimeFormat('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now);
  calendarDay.textContent='DAY '+ordinal+' OF '+days;
 }
 updateHeaderCalendar();setInterval(updateHeaderCalendar,60000);
 window.addEventListener('focus',updateHeaderCalendar);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateHeaderCalendar();});
 const searchForm=document.getElementById('player-search');
 const searchInput=document.getElementById('player-search-input');
 const searchDialog=document.getElementById('player-search-results');
 const searchStatus=document.getElementById('player-search-status');
 const searchList=document.getElementById('player-search-list');
 let catalogPromise,searchVersion=0;
 const normalizeSearch=value=>String(value).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 document.getElementById('player-search-close').addEventListener('click',()=>searchDialog.close());
 searchDialog.addEventListener('close',()=>{searchVersion++;searchInput.focus();});
 function searchDocuments(doc=frame.contentDocument){
  if(!doc)return [];
  const result=[doc];
  for(const child of doc.querySelectorAll('iframe')){try{result.push(...searchDocuments(child.contentDocument));}catch(_){/* Only same-origin content can be searched. */}}
  return result;
 }
 async function openSearchResult(item){
  searchStatus.textContent='Opening '+item.title+'...';
  if(item.key){
   if(newGratitude){newGratitude=false;frame.src='/players/master-player.html?preview=1&start=ent-card&ent='+encodeURIComponent(item.key);}
   else frame.contentWindow.postMessage({type:'ci-lfm-select',action:'ent-card',entKey:item.key},location.origin);
   renderFeature('ent-card');searchDialog.close();return;
  }
  const previousDocs=searchDocuments();
  const changingPage=current!==item.action;
  if(changingPage)openFeature(item.action);
  if(!item.target&&!item.want){searchDialog.close();return;}
  const version=searchVersion;
  for(let attempt=0;attempt<60;attempt++){
   if(version!==searchVersion)return;
   const docs=searchDocuments();
   const target=docs.map(doc=>item.target?doc.getElementById(item.target):[...doc.querySelectorAll('.cl-card--cap')].find(el=>el.getAttribute('title')===item.want)).find(Boolean);
   if(target&&(!changingPage||!previousDocs.includes(target.ownerDocument))){
    const doc=target.ownerDocument;
    const filter=doc.getElementById('cosmicConceptSearch'),theme=doc.getElementById('cosmicConceptTheme');
    if(filter&&item.target){filter.value='';if(theme)theme.value='';filter.dispatchEvent(new doc.defaultView.Event('input',{bubbles:true}));}
    for(let parent=target.parentElement;parent;parent=parent.parentElement){if(parent.tagName==='DETAILS')parent.open=true;}
    const body=doc.getElementById('cosmicConceptBody');
    if(item.target&&body?.hidden)doc.querySelector('.cl-concepts-toggle')?.click();
    searchDialog.close();
    // Let the existing iframe height observer catch up before revealing the result.
    setTimeout(()=>{target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'center'});},350);
    return;
   }
   await new Promise(resolve=>setTimeout(resolve,150));
  }
  searchStatus.textContent='The page is open, but the item could not be located. Try searching again after it finishes loading.';
 }
 searchForm.addEventListener('submit',async event=>{
  event.preventDefault();const query=searchInput.value.trim();if(!query){searchInput.focus();return;}
  const version=++searchVersion;searchList.replaceChildren();searchStatus.textContent='Searching pages and library...';searchDialog.showModal();
  try{
   if(!catalogPromise)catalogPromise=fetch('/player-search-index.json').then(response=>{if(!response.ok)throw Error('Search unavailable');return response.json();}).catch(error=>{catalogPromise=null;throw error;});
   const catalog=await catalogPromise;if(version!==searchVersion)return;
   const pages=Object.entries(features).filter(([action])=>action!=='admin').map(([action,[title,text]])=>({action,title,text,group:'CI page'}));
   const terms=normalizeSearch(query).split(/\s+/);
   const matches=[...pages,...catalog].filter(item=>terms.every(term=>normalizeSearch(item.title+' '+item.text+' '+item.group).includes(term)));
   searchStatus.textContent=matches.length?matches.length+' result'+(matches.length===1?'':'s')+' for "'+query+'"':'No results. Try another word or a page name.';
   for(const item of matches){const button=document.createElement('button');button.type='button';const title=document.createElement('strong'),detail=document.createElement('span');title.textContent=item.title;detail.textContent=item.group+' - '+item.text;button.append(title,detail);button.addEventListener('click',()=>openSearchResult(item));searchList.append(button);}
  }catch(_){if(version===searchVersion)searchStatus.textContent='Search could not load. Check your connection and try again.';}
 });
 const inlinePages={setup:'goals',habits:'daily-habits',myroadmap:'action-plan',vizlibrary:'visualization',dailyfocus:'favorites',notes:'thoughts',mynotes:'journal',gratitude:'gratitude',wins:'wins',tasknotes:'task-notes',goalworkspace:'goal-workspace',cosmiclibrary:'cosmic-library',entrepreneurlibrary:'entrepreneur-library',entcard:'ent-card',admin:'admin'};
 let enabled=true,current='home',last=null,scheduled=false,playerAction='home';
 let newGratitude=false,gratitudeModule=0,gratitudeV2=false;
 const docs=new WeakSet(),frames=new WeakSet();
 try{const saved=sessionStorage.getItem('ci-review-last-feature');if(features[saved]&&saved!=='home'&&saved!=='admin')last=saved;}catch(_){/* Comparison remains usable without storage. */}
 function renderFeature(action){
  if(newGratitude&&action==='meditation')action='new-gratitude';
  if(!features[action])return;
  if(dashboard.open)return;
  document.body.classList.toggle('gratitude-two-column',action==='gratitude'||action==='new-gratitude');
  document.body.classList.toggle('meditation-two-column',['meditation','super-viz'].includes(action));
  const sideColumn=document.querySelector('.member-player-side-column');if(sideColumn)sideColumn.hidden=!(action==='gratitude'||action==='new-gratitude'||['meditation','super-viz'].includes(action));
  current=action;document.body.classList.toggle('habits-header',action==='daily-habits');document.body.classList.toggle('todo-page',action==='goal-workspace');try{document.getElementById('header-admin-note-frame').contentDocument.documentElement.classList.toggle('ci-header-note-todo',action==='goal-workspace');}catch(_){}instructionsTrigger.hidden=!TOURS[action];habitStats.hidden=true;/* Scott 2 Jan 2027: big orange streak circle removed on Habits */updateHabitStats();const quickNav=document.getElementById('quick-nav');if(quickNav)quickNav.hidden=action==='home';const copy=features[action];
  if(action==='gratitude'||action==='new-gratitude')
   updateHeaderNote('/?masterInline=citadel-note&notePage=gratitude&preview=1');
  headerSticker.hidden=action==='admin';
  headerStickerImage.src='/images/home-row/home-'+headerStickerFiles[Object.keys(features).indexOf(action)%headerStickerFiles.length]+'.webp';
  document.body.classList.toggle('master-control-panel',action!=='admin');
  // Scott 11 Nov 2026: admin page keeps only the hamburger menu — hide the other icons.
  document.body.classList.toggle('ci-admin-feature',action==='admin');
  // Scott 12 Nov 2026: Personal E move retry on TO DO navigation.
  if (action === 'goal-workspace') {
    let tries = 0;
    const t = setInterval(() => { const moved = movePersonalEToTodo(); if (moved || ++tries > 80) clearInterval(t); }, 150);
  }
  const headerSearch=document.getElementById('player-search');
  const searchParent=action!=='admin'?document.querySelector('.shortcuts'):document.querySelector('.orientation');
  if(headerSearch.parentElement!==searchParent)searchParent.append(headerSearch);
  const headerOrientation=document.querySelector('.orientation'),headerCopy=headerOrientation.querySelector('div:first-child'),headerShortcuts=document.querySelector('.shortcuts');
  const adminBox=document.getElementById('header-admin-note'),menuButton=document.getElementById('review-menu-trigger');
  if(action!=='admin'){
   if(adminBox.parentElement!==headerCopy)headerCopy.append(adminBox);
   if(menuButton.parentElement!==headerShortcuts)headerShortcuts.append(menuButton,headerSticker,headerCalendar);
   // Habits: Instructions sits under the date card (right column); streak circle takes its old spot.
   if(action!=='home'&&action!=='citadel'){if(instructionsTrigger.parentElement!==headerShortcuts)headerShortcuts.append(instructionsTrigger);}   /* Scott 20 Dec 2026: every page — Instructions sits right under ← CITADEL */
   else if(instructionsTrigger.parentElement!==headerOrientation)headerOrientation.append(instructionsTrigger);
  }else{
   if(adminBox.parentElement!==headerOrientation)headerOrientation.append(adminBox,menuButton,headerSticker,headerCalendar);
  }
  if(title.dataset.lettermark!==copy[0]){
   title.dataset.lettermark=copy[0];title.setAttribute('aria-label',copy[0]);title.replaceChildren();
   // Approved letterbox palette: named practices use their menu-ring color;
   // all other player titles use the established charcoal/grey pair.
   const titleAccents={
     home:'#1e90ff',citadel:'#1e90ff',
     meditation:'#ec1c23',
     'daily-habits':'#f26420',
     goals:'#f1c40f',   // Scott 5 Nov 2026: Goals title yellow matches the Add-a-Goal + ring
     visualization:'#0076a3','super-viz':'#0076a3',
     'action-plan':'#187a2f',
     'cosmic-library':'#747474','entrepreneur-library':'#747474',
     library:'#747474'
   };
   const accent=titleAccents[action]||'#747474';
   // Page accent for the Instructions button and Habits streak circle (dark text on yellow for legibility).
   document.documentElement.style.setProperty('--page-accent',accent);document.documentElement.style.setProperty('--page-accent-text',(accent==='#fef200'||accent==='#f1c40f')?'#292929':'#fff');
   const neutral=accent==='#747474'?'#303030':'#202020';
   let letterIndex=0;
   // Scott 2026-11-01: never split a word across lines. Each word's tiles sit in a no-wrap group;
   // lines may only break at the spaces between words.
   let word=null;
   for(const char of copy[0]){
     const tile=document.createElement('span');
     tile.textContent=char;tile.setAttribute('aria-hidden','true');
     if(char===' '){
      tile.style.cssText='width:.35em;flex:0 0 .35em';title.append(tile);word=null;continue;
     }
     // Scott 13 Nov 2026: all titles alternate dark grey / black per letter.
     const color=letterIndex++%2?'#171717':'#4a4a4a';
     tile.className='ci-title-tile';
     tile.style.cssText='display:inline-flex;align-items:center;justify-content:center;background:'+color+';color:#fff;border-radius:2px;padding:0 3px;line-height:1.2';
     if(!word){word=document.createElement('span');word.className='ci-title-word';word.setAttribute('aria-hidden','true');word.style.cssText='display:inline-flex;flex-wrap:nowrap;gap:3px';title.append(word);}
     word.append(tile);
   }
   title.style.cssText="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:3px;font-family:'Arial Narrow',Arial,sans-serif;font-size:clamp(22px,3vw,36px);font-weight:600;text-transform:uppercase;max-width:100%";
   const titleRoom=title.clientWidth||title.parentElement.clientWidth;// the title's own box (on phones it stops short of the ☰ button)
   const fitFor=n=>(titleRoom-(n-1)*3-n*6)/(n*.75);
   const longestWord=Math.max(...copy[0].split(' ').map(w=>w.length));
   const fitAll=fitFor(copy[0].length);
   // One line when it fits at a readable size; otherwise wrap between words, sized so the longest word fits.
   title.style.fontSize=Math.max(12,Math.min(36,fitAll>=16?fitAll:Math.min(24,fitFor(longestWord))))+'px';
   // Safety net: shrink until no word is wider than the title area.
   for(let size=parseFloat(title.style.fontSize),guard=0;guard<30&&size>10&&[...title.querySelectorAll('.ci-title-word')].some(w=>w.getBoundingClientRect().width>titleRoom);guard++){size-=1;title.style.fontSize=size+'px';}
   // Scott 6 Nov 2026: the TO DO title is 40% smaller.
   if(action==='goal-workspace')title.style.fontSize=Math.round(parseFloat(title.style.fontSize)*0.6)+'px';
   if(action==='goals'){
    title.querySelectorAll('.ci-title-tile').forEach(tile=>{
     const glyph=document.createElement('span');glyph.textContent=tile.textContent;
     glyph.style.display='inline-block';tile.replaceChildren(glyph);
     const bounds=glyph.getBoundingClientRect();
     if(bounds.width>2&&bounds.height>0)glyph.style.transform='scale('+((bounds.width-2)/bounds.width)+','+((bounds.height+4)/bounds.height)+')';
    });
   }
  }
  if(action!=='home'&&action!=='admin'){last=action;try{sessionStorage.setItem('ci-review-last-feature',action);}catch(_){}}

 }
 // Only the lower content card changes opacity. The shared header stays mounted.
 const contentCard=document.querySelector('.member-player-columns');
 let navigationVersion=0,contentFade,pageNavigationPending=false;
 async function fadeContent(opacity,duration){
  const from=getComputedStyle(contentCard).opacity;
  contentFade?.cancel();
  contentCard.style.opacity=opacity;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  contentFade=contentCard.animate([{opacity:from},{opacity}],{duration,easing:'ease-in-out'});
  try{await contentFade.finished;}catch(_){/* A newer navigation owns the fade. */}
 }
 document.querySelectorAll('#quick-nav [data-quick-nav]').forEach(button=>button.addEventListener('click',()=>{if(button.dataset.quickNav==='menu'){document.getElementById('review-menu-trigger').click();return;}openFeature(button.dataset.quickNav);}));
 // Full screen (Scott 2026-10-29): header button where the browser allows it (not iPhone Safari,
 // not the home-screen app, which is already full frame); a corner ✕ and Esc leave full screen.
 (()=>{const root=document.documentElement,trigger=document.getElementById('review-menu-trigger');
  const can=!!(root.requestFullscreen||root.webkitRequestFullscreen)&&(document.fullscreenEnabled||document.webkitFullscreenEnabled);
  const standalone=matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches||navigator.standalone;
  if(!can||standalone||!trigger)return;
  const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
  const enter=()=>{(root.requestFullscreen||root.webkitRequestFullscreen).call(root).catch?.(()=>{});};
  const leave=()=>{if(fsEl())(document.exitFullscreen||document.webkitExitFullscreen).call(document);};
  const btn=document.createElement('button');btn.type='button';btn.id='fullscreen-trigger';btn.setAttribute('aria-label','Full screen');btn.title='Full screen';
  btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  btn.addEventListener('click',()=>fsEl()?leave():enter());
  window.ciToggleFullscreen=()=>fsEl()?leave():enter();
  btn.style.setProperty('display','none','important');   // Scott 25 Nov 2026: Full screen now lives at the top of the ☰ menu
  const exitBtn=document.createElement('button');exitBtn.type='button';exitBtn.id='fullscreen-exit';exitBtn.setAttribute('aria-label','Exit full screen');exitBtn.title='Exit full screen';exitBtn.hidden=true;
  exitBtn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  exitBtn.addEventListener('click',leave);document.body.append(exitBtn);
  const sync=()=>{const on=!!fsEl();exitBtn.hidden=!on;btn.setAttribute('aria-pressed',String(on));document.body.classList.toggle('ci-fullscreen',on);};
  document.addEventListener('fullscreenchange',sync);document.addEventListener('webkitfullscreenchange',sync);
  const mount=()=>{const five=document.getElementById('big-five-trigger')||trigger;if(five.parentElement&&btn.nextElementSibling!==five)five.before(btn);};
  mount();new MutationObserver(mount).observe(document.querySelector('.orientation'),{childList:true,subtree:true});
  // Scott 24 Nov 2026: on phones, full screen sits just below the ☰ button. Style-only (never moves the button in the page),
  // so it can't fight the other buttons.
  const place=()=>{try{const narrow=innerWidth<700;
   if(!narrow){['position','left','top','transform','margin','z-index'].forEach(k=>btn.style.removeProperty(k));return;}
   btn.style.setProperty('position','absolute','important');btn.style.setProperty('transform','none','important');btn.style.setProperty('margin','0','important');btn.style.setProperty('z-index','5','important');
   const op=btn.offsetParent;if(!op)return;const t=trigger.getBoundingClientRect(),o=op.getBoundingClientRect(),w=btn.offsetWidth||t.width;
   const L=Math.round(t.left-o.left+op.scrollLeft+(t.width-w)/2)+'px',T=Math.round(t.bottom-o.top+op.scrollTop+8)+'px';
   if(btn.style.left!==L)btn.style.setProperty('left',L,'important');if(btn.style.top!==T)btn.style.setProperty('top',T,'important');}catch(_){}};
  addEventListener('resize',place);setInterval(place,800);place();
 })();
 // THE BIG FIVE menu (Scott 2026-10-29): "5" button from The_Five PSD beside the ☰ menu; opens Meditate, Habits, Goals, Visualize, Action Plan.
 (()=>{const keys=['action-plan','goals','daily-habits','meditation','super-viz'];const trigger=document.getElementById('review-menu-trigger');if(!trigger)return;
  const btn=document.createElement('button');btn.type='button';btn.id='big-five-trigger';btn.setAttribute('aria-label','The Big Five');btn.title='The Big Five';btn.setAttribute('aria-haspopup','menu');btn.setAttribute('aria-expanded','false');
  // Scott 2026-10-30: a different "5" each page visit (grey 5 -> dice -> orange shield, in turn).
  const fives=['/images/icons/big-five.png','/images/icons/big-five-dice.png','/images/icons/big-five-shield.png'];
  let fiveIdx=0;try{fiveIdx=(Number(localStorage.getItem('ci-big-five-look'))+1||0)%fives.length;localStorage.setItem('ci-big-five-look',String(fiveIdx));}catch(_){fiveIdx=Math.floor(Math.random()*fives.length);}
  btn.innerHTML='<img src="'+fives[fiveIdx]+'" alt="" width="44" height="44" loading="lazy" decoding="async" draggable="false" style="object-fit:contain">';
  const pop=document.createElement('div');pop.id='big-five-menu';pop.setAttribute('role','menu');pop.hidden=true;
  pop.innerHTML='<img class="bf-logo" src="/images/logo/ci-logo-astronaut-200.jpg" alt="Cosmic Intentions" width="100" height="100" loading="lazy" decoding="async"><h2>THE BIG FIVE</h2><div class="bf-list">'+keys.map(k=>{const q=document.querySelector('#quick-nav [data-quick-nav="'+k+'"]');return q?'<button type="button" role="menuitem" data-big-five="'+k+'" style="'+(q.getAttribute('style')||'')+'">'+q.innerHTML+'</button>':'';}).join('')+'</div>';
  document.body.append(pop);
  const place=()=>{const r=btn.getBoundingClientRect(),w=Math.min(196,innerWidth-24);pop.style.width=w+'px';pop.style.top=(r.bottom+8+scrollY)+'px';pop.style.left=Math.max(12,Math.min(r.right-w,innerWidth-w-12))+scrollX+'px';};
  const close=()=>{pop.hidden=true;btn.setAttribute('aria-expanded','false');};
  btn.addEventListener('click',e=>{e.stopPropagation();if(pop.hidden){place();pop.hidden=false;btn.setAttribute('aria-expanded','true');pop.querySelector('button')?.focus();}else close();});
  pop.addEventListener('click',e=>{const b=e.target.closest('[data-big-five]');if(!b)return;close();openFeature(b.dataset.bigFive);});
  document.addEventListener('click',e=>{if(!pop.hidden&&!pop.contains(e.target)&&e.target!==btn)close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pop.hidden){close();btn.focus();}});
  addEventListener('resize',()=>{if(!pop.hidden)place();});
  const mount=()=>{if(trigger.parentElement&&btn.nextElementSibling!==trigger)trigger.before(btn);};mount();new MutationObserver(mount).observe(document.querySelector('.orientation'),{childList:true,subtree:true});
 })();
 // Scott 2026-11-01: picking from the bar, the 5 or the ☰ menu keeps the page in place. The top card
 // and content fade out, the new page fades in, and the "What do you want to do?" bar glides to its
 // new spot. The address tracks the current page so reload and bookmarks land there.
 const orientationCard=document.querySelector('.orientation');
 let headerFade;
 function fadeHeader(opacity,duration){
  if(!orientationCard)return Promise.resolve();
  const from=getComputedStyle(orientationCard).opacity;headerFade?.cancel();orientationCard.style.opacity=opacity;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return Promise.resolve();
  headerFade=orientationCard.animate([{opacity:from},{opacity}],{duration,easing:'ease-in-out'});
  return headerFade.finished.catch(()=>{});
 }
 function barTop(){
  const q=document.getElementById('quick-nav');
  if(q&&!q.hidden&&q.offsetParent)return q.getBoundingClientRect().top;
  try{const deck=frame.contentDocument.querySelector('.shell.home-mode .deck');if(deck&&deck.offsetParent)return frame.getBoundingClientRect().top+deck.getBoundingClientRect().top;}catch(_){}
  return null;
 }
 function glideBar(fromTop){
  const q=document.getElementById('quick-nav');
  if(fromTop==null||!q||q.hidden||!q.offsetParent||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const shift=fromTop-q.getBoundingClientRect().top;
  if(Math.abs(shift)<2)return;
  q.animate([{transform:'translateY('+shift+'px)'},{transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.8,.2,1)'});
 }
 // Scott 2026-11-01: page citations. Content frames send their sources here; they're listed at the
 // very bottom of the page, and cleared whenever the page changes.
 // Quick buttons inside pages (e.g. Roadmap: To Do / Notes / My Journal) open a feature here (Scott, 4 Nov 2026).
 window.addEventListener('message',event=>{if(event.origin===location.origin&&event.data?.type==='ci-open-feature'&&['goal-workspace','task-notes','journal','goals','action-plan'].includes(event.data.action))openFeature(event.data.action);});
 window.addEventListener('message',event=>{
  if(event.origin!==location.origin)return;
  const type=event.data?.type;
  if(type!=='ci-page-citations'&&type!=='ci-page-citations-jump')return;
  let box=document.getElementById('ci-page-citations');
  if(type==='ci-page-citations-jump'){box?.scrollIntoView({behavior:'smooth',block:'end'});return;}
  const html=String(event.data.html||'');
  if(!html){box?.remove();return;}
  if(!box){box=document.createElement('aside');box.id='ci-page-citations';box.setAttribute('aria-label','Sources');
   box.style.cssText='max-width:900px;margin:24px auto 40px;padding:14px 18px;border-top:1px solid #dfe1e6;font:400 13px/1.6 Arial,sans-serif;color:#6b6f78';
   (document.querySelector('main')||document.body).append(box);}
  box.innerHTML=html;box.querySelectorAll('a').forEach(a=>{a.style.color='#6b6f78';a.target='_blank';a.rel='noopener';});
 });
 window.addEventListener('popstate',event=>{const a=event.state?.ciFeature||new URLSearchParams(location.search).get('feature')||'home';if(features[a])openFeature(a,{fromHistory:true});});
 // Scott 24 Nov 2026 (smooth loading): keep the page faded until its layout stops changing
 // (late cards, carousel, usage board, players) — then show it all at once, top to bottom.
 async function waitStable(maxMs=4500){
  const sample=()=>{const v=[document.documentElement.scrollHeight,frame.style.height,headerNoteFrame?.style.height];
   try{const d=frame.contentDocument;v.push(d?.documentElement.scrollHeight);const e=d?.getElementById('experienceFrame')?.contentDocument;v.push(e?.documentElement.scrollHeight);}catch(_){}
   return v.join('|');};
  // An embedded app page (Roadmap, Goals, Notes…) must have finished loading its data first.
  const appReady=()=>{try{if(current==='home'){const fb=frame.contentDocument?.getElementById('ci-my-focus');if(!fb||fb.style.opacity!=='1')return false;}const ew=frame.contentDocument?.getElementById('experienceFrame')?.contentWindow;if(!ew||!ew.location||ew.location.href==='about:blank')return true;if(!/masterInline=/.test(ew.location.search))return true;return !!ew.__ciAppReady;}catch(_){return true;}};
  const t0=performance.now();let last=sample(),same=0;
  while(performance.now()-t0<maxMs){await new Promise(r=>setTimeout(r,80));const now=sample();if(now===last&&appReady()){if(++same>=(current==='home'?10:6))return;}else{same=0;last=now;}}
 }
 window.__ciOpenFeature=(...a)=>openFeature(...a);
 window.ciOpenHabitEditor=async()=>{await openFeature('daily-habits');for(let i=0;i<40;i++){try{const w=document.getElementById('ci-review-frame').contentDocument.getElementById('experienceFrame')?.contentWindow;if(w&&w.showHabitView&&w.document.getElementById('page-habits')?.classList.contains('active')){w.showHabitView('editor');setTimeout(()=>{try{w.showHabitView('editor');}catch(_){}},900);return;}}catch(_){}await new Promise(r=>setTimeout(r,300));}};
 const CI_MERGE_GOALS=true;   /* Scott 8 Dec 2026: Goals + Roadmap merged — Roadmap/Action Plan/TO DO open GOALS. TO UNDO: false here AND in app.js ciMergeGoalsRoadmap. */
 async function openFeature(action,options={}){if(action==='goal-workspace')action='action-plan';if(CI_MERGE_GOALS&&action==='action-plan')action='goals';   /* Scott 27 Nov 2026: TO DO page retired — the Roadmap shows the same to-dos */
  if(!features[action])return;
  const version=++navigationVersion;
  pageNavigationPending=true;
  if(!options.fromHistory){try{const url=new URL(location.href);if(url.searchParams.get('feature')!==action){url.searchParams.set('feature',action);history.replaceState({ciFeature:action},'',url);}}catch(_){}}
  const startBarTop=barTop();
  document.getElementById('ci-page-citations')?.remove();
  if(headerNoteFrame?.contentWindow)headerNoteFrame.contentWindow.ciHoldCarousel=true;
  contentCard.setAttribute('aria-busy','true');contentCard.inert=true;
  await Promise.all([fadeContent(0,180),fadeHeader(0,180)]);
  if(version!==navigationVersion)return;
  navigateFeature(action);
  // Wait for the selected page, including a newly loaded player iframe.
  const ready=()=>{
   try{
    const doc=frame.contentDocument;
    if(!doc||doc.readyState==='loading')return false;
    if(['gratitude','new-gratitude'].includes(action))return !!doc.getElementById('gratitude-master-play');
    if(action==='super-viz')return !!doc.getElementById('stage')&&new URL(doc.URL).pathname==='/players/super-viz-player.html';
    if(new URL(doc.URL).pathname!=='/players/master-player.html')return false;
    const inner=doc.getElementById('experienceFrame')?.contentDocument;
    if(action==='home')return doc.querySelector('#homeView')?.hidden===false;
    if(action==='meditation')return !!inner?.querySelector('.meditation-start-control');
    const pageId=Object.keys(inlinePages).find(key=>inlinePages[key]===action);
    return !!inner?.querySelector('#page-'+pageId+'.active');
   }catch(_){return false;}
  };
  const started=performance.now();
  while(version===navigationVersion&&!ready()&&performance.now()-started<15000)await new Promise(resolve=>setTimeout(resolve,50));
  if(version!==navigationVersion)return;
  await waitStable(7000);
  if(version!==navigationVersion)return;
  pageNavigationPending=false;
  if(headerNoteFrame.dataset.noteSource)queueHeaderChange(headerNoteFrame.dataset.noteSource);
  contentCard.inert=false;contentCard.removeAttribute('aria-busy');
  glideBar(startBarTop);
  document.documentElement.classList.remove('ci-loading');
  await Promise.all([fadeContent(1,300),fadeHeader(1,300)]);
 }
 function navigateFeature(action){
  if(action==='super-viz'){playerAction=action;frame.src='/players/super-viz-player.html?preview=1&start=super-viz';renderFeature(action);return;}
  if(action==='gratitude'||action==='new-gratitude'){
   playerAction='gratitude';gratitudeV2=true;newGratitude=false;
   frame.src='/standalone/gratitude-v2/index.html?module=gratitude-v2';
   if(headerNote)updateHeaderNote('/?masterInline=citadel-note&notePage=gratitude&preview=1');
   renderFeature('gratitude');return;
  }
  if(gratitudeV2||new URL(frame.src,location.origin).pathname==='/players/super-viz-player.html'){
   gratitudeV2=false;playerAction=action;
   frame.src='/players/master-player.html?preview=1&start='+encodeURIComponent(action);
   renderFeature(action);return;
  }
  playerAction=action;
  if(action==='new-gratitude'){
   newGratitude=true;gratitudeModule=1;frame.src='/players/master-player.html?start=meditation&preview=1&reviewPage=new-gratitude';renderFeature(action);return;
  }
  if(newGratitude){newGratitude=false;frame.src='/players/master-player.html?preview=1&start='+encodeURIComponent(action);renderFeature(action);return;}
  frame.contentWindow?.postMessage({type:'ci-lfm-select',action},location.origin);renderFeature(action);
 }
 const menuLabels={'welcome-images':'Home',home:'Citadel',goals:'Goals','daily-habits':'Habits',favorites:'My Favorites Reel',thoughts:'My Thoughts',journal:'My Journal','action-plan':'Roadmap',visualization:'Visualization Library',meditation:'Meditation','super-viz':'Visualize','new-gratitude':'GRATITUDE',gratitude:'Gratitude','cosmic-library':'Cosmic Library','entrepreneur-library':'Entrepreneur Library','ent-card':'Entrepreneur Cards',wins:'My Wins','task-notes':'Notes','goal-workspace':'TO DO',admin:'Admin'};
 const usageLink=document.createElement('a');usageLink.href='/usage-board.html';usageLink.textContent='My Usage';usageLink.style.cssText='display:block;padding:16px;color:inherit;font:inherit';const menuItems=document.getElementById('review-menu-items');
 const archLink=document.createElement('button');archLink.type='button';archLink.className='review-menu-item';archLink.textContent='Archive';archLink.style.cssText=usageLink.style.cssText;archLink.addEventListener('click',async()=>{try{document.getElementById('review-menu')?.close();}catch(_){}await openFeature('goals');for(let i=0;i<60;i++){try{const d=document.getElementById('ci-review-frame').contentDocument.getElementById('experienceFrame')?.contentDocument;const el=d?.querySelector('#page-setup.active #ciArchive');d?.querySelector('#page-setup #thoughtGoalSection')?.classList.add('is-open');if(el){let y=el.getBoundingClientRect().top,win=d.defaultView;while(win&&win!==window){y+=win.frameElement.getBoundingClientRect().top;win=win.frameElement.ownerDocument.defaultView;}window.scrollBy({top:y-100});return;}}catch(_){}await new Promise(r=>setTimeout(r,250));}});menuItems.append(archLink);
 const instrLink=document.createElement('button');instrLink.type='button';instrLink.className='review-menu-item';instrLink.textContent='Instructions';instrLink.style.cssText=usageLink.style.cssText;instrLink.addEventListener('click',()=>location.assign('/standalone/instructions.html'));menuItems.append(instrLink);// My Usage now lives at the bottom of Citadel (Scott 17 Nov 2026) — not in the menu.
 const studyLink=document.createElement('button');studyLink.type='button';studyLink.className='review-menu-item';studyLink.textContent='My Study';studyLink.style.cssText=usageLink.style.cssText;studyLink.addEventListener('click',()=>{try{document.getElementById('review-menu')?.close();}catch(_){}window.ciOpenStudy();});menuItems.append(studyLink);
 const paletteLink=document.createElement('a');paletteLink.href='/standalone/palettes.html';paletteLink.textContent='Design Library';paletteLink.style.cssText=usageLink.style.cssText;menuItems.append(paletteLink);
 // Scott 6 Nov 2026: iPhone/iPad only — "Get the App" shows how to add CI to the Home Screen (Share → Add to Home Screen).
 // Android and PC browsers offer their own Install option, so this item is hidden there; also hidden once opened as the app.
 const isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const asApp=navigator.standalone||matchMedia('(display-mode: standalone)').matches;
 if(isIOS&&!asApp){
  const appBtn=document.createElement('button');appBtn.type='button';appBtn.textContent='Get the App';appBtn.dataset.ciMenuAction='get-app';
  const dlg=document.createElement('dialog');dlg.id='ci-get-app';dlg.setAttribute('aria-labelledby','ci-get-app-title');
  const share='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style="vertical-align:-5px" fill="none" stroke="#0a84ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M6 11H5v10h14V11h-1"/></svg>';
  dlg.innerHTML='<h2 id="ci-get-app-title">Get the Cosmic Intentions app</h2><p>Add CI to your Home Screen. It opens full screen, like an app.</p><ol><li>Tap the <b>Share</b> button '+share+' (Safari: bottom bar. Chrome or Firefox: tap <b>⋯</b> or the menu first, then <b>Share</b>).</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>. Open CI from the new icon on your Home Screen.</li></ol><button type="button" class="ci-get-app-close">Got it</button>';
  dlg.querySelector('.ci-get-app-close').addEventListener('click',()=>dlg.close());
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
  document.body.append(dlg);
  appBtn.addEventListener('click',()=>{menu.close();dlg.showModal();});
  menuItems.append(appBtn);
 }
 delete menuLabels.gratitude;
 // Scott 6 Nov 2026: the Big Five (Action Plan, Goals, Habits, Meditate, Visualize) leave the ☰ menu; they live on the 5 and the bottom bar.
 // Scott 23 Nov 2026: back in the ☰ menu (the Big Five '5' button was replaced by ← CITADEL).
 // Scott 16 Nov 2026: Entrepreneur Cards is reached from the Entrepreneur Library (or search), not the menu.
 delete menuLabels['ent-card'];
 // Scott 18 Nov 2026: Entrepreneur Library is already a section inside the Cosmic Library, so it leaves the menu.
 delete menuLabels['entrepreneur-library'];
 // Scott 18 Nov 2026: MY JOURNAL = one page with 3 tabs (JOURNAL | TO DO | NOTES); TO DO and Notes leave the menu.
 delete menuLabels['goal-workspace'];delete menuLabels['task-notes'];
 features.gratitude=['GRATITUDE','Make space for your chosen gratitude practice.','Press Play to begin. Choose your module and quiet practice time.'];
 for(const [action,label] of Object.entries(menuLabels).sort((a,b)=>a[1].localeCompare(b[1],'en',{sensitivity:'base'}))){const button=document.createElement('button');button.type='button';button.textContent=label;button.dataset.ciMenuAction=action;button.addEventListener('click',()=>{menu.close();if(action==='welcome-images'){location.assign('/?home=1#homeLoggedIn');return;}if(action==='site-home'){location.assign('/');return;}openFeature(action);});document.getElementById('review-menu-items').append(button);}
 // Site menu stays A–Z, including My Usage and any item added later (Scott, 3 Nov 2026).
 // Scott 17 Nov 2026: admin-only items (Admin, Design Library) go at the BOTTOM, dodger blue, owner only.
 const isAdminItem=el=>el===paletteLink||el.dataset?.ciMenuAction==='admin';
 const ownerNow=()=>{for(const f of [document.getElementById('header-admin-note-frame'),frame]){try{if(f?.contentWindow?.ciOwnerAccess)return true;}catch(_){}}return false;};
 // Frames reload on every page change and briefly report 'not owner' — once owner is seen, keep it for this visit.
 const styleAdmin=()=>{let own=ownerNow();try{if(own)sessionStorage.setItem('ci_owner_seen','1');else own=sessionStorage.getItem('ci_owner_seen')==='1';}catch(_){}[...menuItems.children].filter(isAdminItem).forEach(el=>{el.style.setProperty('background','#1e90ff','important');el.style.setProperty('color','#fff','important');el.style.display='';/* Scott 18 Nov 2026: site is private (Netlify-locked) — always show, no owner check. */});};
 setInterval(styleAdmin,1000);
 const sortMenu=()=>{styleAdmin();const items=[...menuItems.children],sorted=[...items].sort((a,b)=>(isAdminItem(a)-isAdminItem(b))||a.textContent.trim().localeCompare(b.textContent.trim(),'en',{sensitivity:'base'}));if(sorted.some((el,i)=>el!==items[i]))menuItems.append(...sorted);};
 sortMenu();new MutationObserver(sortMenu).observe(menuItems,{childList:true});
 // Scott 25 Nov 2026: FULL SCREEN at the top of the menu; the 3 colour schemes at the bottom.
 {const fs=document.createElement('button');fs.type='button';fs.className='review-menu-item';fs.textContent='⛶ Full screen';fs.style.cssText=usageLink.style.cssText;
  fs.addEventListener('click',()=>{try{menu.close();}catch(_){}window.ciToggleFullscreen?.();});menuItems.before(fs);
  const row=document.createElement('div');row.style.cssText='display:flex;gap:8px;margin:14px 0 4px';
  const apply=t=>{try{localStorage.setItem('ci_theme',t);}catch(_){}const walk=w=>{try{w.document.documentElement.setAttribute('data-theme',t);}catch(_){return}for(let i=0;i<w.frames.length;i++)walk(w.frames[i]);};walk(window);paint();};
  const cur=()=>{try{return localStorage.getItem('ci_theme')||'dark';}catch(_){return 'dark';}};
  const opts=[['dark','☾','Night'],['light','☀','Day'],['kids','★','Kids']];
  const paint=()=>row.querySelectorAll('button').forEach(b=>{const on=b.dataset.t===cur();b.style.background=on?'#000':'#fff';b.style.color=on?'#fff':'#000';});
  opts.forEach(([t,ic,l])=>{const b=document.createElement('button');b.type='button';b.dataset.t=t;b.title=l+' colours';b.innerHTML=ic+' '+l.toUpperCase();b.style.cssText='flex:1;border:2px solid #000;border-radius:8px;padding:10px 6px;font:800 12px/1 Arial,sans-serif;letter-spacing:.06em;cursor:pointer';b.addEventListener('click',()=>apply(t));row.append(b);});
  menuItems.after(row);paint();}

 document.getElementById('close-menu').addEventListener('click',()=>menu.close());
 menu.addEventListener('close',()=>{if(enabled)menuTrigger.focus();else frame.contentDocument?.getElementById('siteMenuButton')?.focus();});
 const overlayCss=`
 html.ci-review-test .page:not(#page-admin) .ci-review-guidance{font:13px/1.55 Arial,sans-serif;padding:12px 16px;margin:12px 0 18px;background:#f2ede7;color:#292929;border-left:3px solid #747474;text-transform:none;letter-spacing:0;overflow-wrap:anywhere}
 html:not(.ci-review-test) .ci-review-guidance{display:none!important}
 html.ci-review-test .page:not(#page-admin) button:focus-visible,html.ci-review-test .page:not(#page-admin) a:focus-visible,html.ci-review-test .page:not(#page-admin) input:focus-visible,html.ci-review-test .page:not(#page-admin) textarea:focus-visible,html.ci-review-test .page:not(#page-admin) select:focus-visible{outline:3px solid #292929!important;outline-offset:3px!important}
 html.ci-review-test .page:not(#page-admin) input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]),html.ci-review-test .page:not(#page-admin) textarea,html.ci-review-test .page:not(#page-admin) select{font-size:max(16px,1em);max-width:100%;box-sizing:border-box}
 html.ci-review-test .page:not(#page-admin) .goal-workspace-add-task,html.ci-review-test .page:not(#page-admin) .task-note-actions{gap:10px;flex-wrap:wrap}
 html.ci-review-test .page:not(#page-admin) .ci-review-key-action{box-shadow:0 0 0 2px #292929;outline-offset:3px}
 @media(pointer:coarse){html.ci-review-test .page:not(#page-admin) .ci-review-key-action{min-height:44px}}
 @media(prefers-reduced-motion:reduce){html.ci-review-test .page:not(#page-admin) .ci-review-guidance{animation:none}}
 `;
 function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;inspect();});}
 const headerNote=document.getElementById('header-admin-note');
 const headerNoteFrame=document.getElementById('header-admin-note-frame');
 let headerChangeTimer=0,headerChangeVersion=0;
 function queueHeaderChange(src){
  const version=++headerChangeVersion;
  clearTimeout(headerChangeTimer);
  const win=headerNoteFrame.contentWindow;
  if(win)win.ciHoldCarousel=true;
  const waitForPage=()=>{
   if(version!==headerChangeVersion)return;
   if(pageNavigationPending){headerChangeTimer=setTimeout(waitForPage,50);return;}
   headerChangeTimer=setTimeout(()=>{
    if(version!==headerChangeVersion)return;
    if(pageNavigationPending){waitForPage();return;}
    if(win)win.ciHoldCarousel=false;
    if(headerNoteFrame.dataset.appliedNoteSource===src)return;
    const pageId=new URL(src,location.origin).searchParams.get('notePage')||'dashboard';
    if(typeof win?.ciSetCitadelNotePage==='function'){
     headerNoteFrame.dataset.appliedNoteSource=src;
     win.ciSetCitadelNotePage(pageId);
    }else headerNoteFrame.src=src;
   },0);
  };
  waitForPage();
 }
 function updateHeaderNote(src){
  // Reveal before measuring; retain the existing card until the next page settles.
  headerNote.hidden=current==='admin';
  if(headerNoteFrame.dataset.noteSource===src)return;
  headerNoteFrame.dataset.noteSource=src;
  if(headerNoteFrame.dataset.appliedNoteSource){queueHeaderChange(src);return;}
  headerNoteFrame.dataset.appliedNoteSource=src;
  headerNoteFrame.src=src;
 }
 headerNoteFrame.addEventListener('load',()=>{try{headerNoteFrame.contentDocument.documentElement.classList.toggle('ci-header-note-todo',document.body.classList.contains('todo-page'));}catch(_){}
  const src=headerNoteFrame.dataset.noteSource;
  if(src&&headerNoteFrame.getAttribute('src')!==src){
   queueHeaderChange(src);
  }
 });
 // Scott 12 Nov 2026: Personal E (user's own message) moves into the TO DO slot
 // which lives inside the nested experienceFrame inside ci-review-frame.
 // Scott 13 Nov 2026 (all pages): Personal E stays in the top header card under the
 // quote image; the admin WELCOME box moves out of the header to the top of the page
 // content below (TO DO uses its own slot). Empty welcome boxes are not shown.
 // Scott 19 Nov 2026 (evening): on EVERY page the admin message sits right under the page title (top of the top card).
 const HEADER_WELCOME={has:p=>p!=='admin'};
 function movePersonalEToTodo(){
  if(current==='admin')return false;
  let doc;try{doc=headerNoteFrame.contentDocument;}catch(_){return false;}
  const live=doc?.querySelector('.ci-page-welcome:not([data-ci-page])');
  // Only capture after the header has finished filling the welcome (Personal E renders after it).
  if(live&&doc.querySelector('.ci-player-personal-e-box')){
   const empty=live.classList.contains('is-empty')||!live.querySelector('.ci-admin-page-box-content')?.textContent.trim()||live.style.display==='none';
   // Owner (Scott) always sees the admin box on every page so he knows where it is; members only when it has text.
   let html=empty?'':live.outerHTML;
   if(empty&&doc.defaultView?.ciOwnerAccess){const c=live.cloneNode(true);c.style.display='';c.classList.remove('is-empty');const b=c.querySelector('.ci-admin-page-box-content');if(b){b.style.display='';b.innerHTML='<p style="color:#8a8a8a;font-style:italic;margin:0">ADMIN BOX — empty. Add text on the Admin page (WELCOME MESSAGE for this page). Members do not see this until it has text.</p>';}html=c.outerHTML;}
   window.__ciWelcome={page:current,html};live.remove();
  }
  const w=window.__ciWelcome;
  if(!w||w.page!==current)return false;
  const reviewFrame=document.getElementById('ci-review-frame');
  let reviewDoc;try{reviewDoc=reviewFrame?.contentDocument;}catch(_){return false;}
  if(!reviewDoc?.body)return false;
  const docs=[reviewDoc];
  let mainFrame=null,mainH=0;
  for(const inner of reviewDoc.querySelectorAll('iframe')){if(inner.closest('#ci-my-usage'))continue;try{const d=inner.contentDocument;if(!d?.body)continue;docs.push(d);const h=inner.getBoundingClientRect().height;if(h>mainH){mainH=h;mainFrame=inner;}}catch(_){}}
  docs.forEach(d=>d.querySelectorAll('[data-ci-welcome-slot] .ci-page-welcome,[data-todo-personal-e-slot] .ci-page-welcome').forEach(el=>{if(el.dataset.ciPage!==current)el.remove();}));
  doc.querySelectorAll('[data-ci-welcome-hd]').forEach(el=>{if(el.dataset.ciPage!==current||!HEADER_WELCOME.has(current))el.remove();});
  if(!w.html)return true;
  // Scott 19 Nov 2026: on these pages the admin message sits in the top card, right under REVIEW.
  if(HEADER_WELCOME.has(current)){
   const mount=doc.body?.firstElementChild;if(!mount)return false;
   const ex=doc.querySelector('[data-ci-welcome-hd]');
   if(ex){if(mount.firstElementChild!==ex)mount.prepend(ex);}
   else{const slot=doc.createElement('div');slot.setAttribute('data-ci-welcome-hd','');slot.dataset.ciPage=current;slot.style.cssText='margin:0 0 14px';
    slot.innerHTML=w.html;const box=slot.firstElementChild;if(box)box.dataset.ciPage=current;mount.prepend(slot);}
   // never twice: drop any copy in the page content
   docs.forEach(d=>d.querySelectorAll('[data-ci-welcome-slot],[data-todo-personal-e-slot] .ci-page-welcome').forEach(el=>el.remove()));
   return true;
  }
  // Scott 19 Nov 2026: on every page the admin message is the first thing inside the page's content card.
  if(current!=='home'){try{const ed=reviewDoc.getElementById('experienceFrame')?.contentDocument;const pg=ed?.querySelector('.page.active');
   if(pg&&!pg.querySelector('[data-todo-personal-e-slot]')){const sl=ed.createElement('div');sl.setAttribute('data-todo-personal-e-slot','');sl.style.cssText='padding:0 0 4px';pg.prepend(sl);}}catch(_){}}
  let slot=null,targetDoc=null;
  for(const d of docs){const f=d.querySelector('.page.active [data-todo-personal-e-slot]')||d.querySelector('[data-todo-personal-e-slot]');if(f){slot=f;targetDoc=d;break;}}
  if(slot)docs.forEach(d=>d.querySelectorAll('[data-ci-welcome-slot]').forEach(el=>el.remove()));   // never show it twice
  if(!slot){
   // Place the slot ABOVE the page's content frame, never inside it (locked players stay untouched).
   targetDoc=reviewDoc;
   slot=reviewDoc.querySelector('[data-ci-welcome-slot]');
   if(!slot){slot=reviewDoc.createElement('div');slot.setAttribute('data-ci-welcome-slot','');slot.style.cssText='padding:16px 16px 0;box-sizing:border-box';
    if(mainFrame)mainFrame.before(slot);else (reviewDoc.querySelector(".shell")||reviewDoc.body).prepend(slot);} /* inside .shell so the frame height counts it */
  }
  if(slot.querySelector('.ci-page-welcome'))return true;
  while(slot.firstChild)slot.removeChild(slot.firstChild);
  if(!targetDoc.getElementById('ci-moved-welcome-style')){
   const css=[];
   for(const sh of doc.styleSheets){let rules;try{rules=sh.cssRules;}catch(_){continue;}
    for(const r of rules){if(r.selectorText&&/ci-page-welcome/.test(r.selectorText))css.push(r.cssText.replace(/html\.ci-header-note\s+/g,''));}}
   const st=targetDoc.createElement('style');st.id='ci-moved-welcome-style';st.textContent=css.join('\n')+'\nhtml body .ci-admin-page-box.ci-page-welcome.ci-page-welcome{margin:0 0 14px!important;border:2px solid #303030!important;border-radius:12px!important;padding:18px 22px!important;background:#fff!important;box-shadow:0 6px 18px rgba(0,0,0,.08)!important;box-sizing:border-box!important}\nhtml.ci-on-citadel body .ci-admin-page-box.ci-page-welcome.ci-page-welcome{border:0!important;box-shadow:none!important}';
   targetDoc.head.appendChild(st);
  }
  const tmp=targetDoc.createElement('div');tmp.innerHTML=w.html;const box=tmp.firstElementChild;box.dataset.ciPage=current;slot.appendChild(box);
  return true;
 }
 // Scott 13 Nov 2026: REVIEW box — a stand-alone progress paragraph above the admin box.
 // Habits first; other trackable pages (goals, to do, viz, meditate, gratitude) to follow.
 function habitsReviewText(){
  const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch{return null;}};
  const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const list=Array.isArray(read('ci_habit_list'))?read('ci_habit_list'):[];const total=list.length;
  const done=d=>{const v=read('ci_habits_'+key(d))||{};return list.filter(h=>v[h.id]).length;};
  const today=new Date();today.setHours(0,0,0,0);
  let streak=0;const d=new Date(today);if(!done(d))d.setDate(d.getDate()-1);
  while(done(d)&&streak<730){streak++;d.setDate(d.getDate()-1);}
  let sum=0,days=0;
  // Today plus the previous 6 days, starting from the first day with a check-off.
  for(let i=6;i>=0;i--){const x=new Date(today);x.setDate(today.getDate()-i);const n=done(x);if(n||days)days++;sum+=n;}
  if(!days){days=1;sum=0;}
  const pct=total?Math.round(100*sum/(days*total)):0;
  const name=String((read('ci_pegboard')||{})['pb-name']||'').trim().split(/\s+/)[0];
  const lead=name?'<strong>'+esc(name)+'</strong>, y':'Y';
  if(!total)return (name?'<strong>'+esc(name)+'</strong>, add':'Add')+' your first daily habit below and your progress will show here.';
  const doneToday=done(today);
  const parts=[`${lead}ou've successfully completed <strong>${doneToday} of your ${total}</strong> daily habits so far today.`];
  if(streak>1)parts.push(`Today marks <strong>${streak} days in a row</strong> that you've shown up and taken care of business.`);
  else if(streak===1)parts.push(`You showed up and took care of business today — that's day one of a new streak.`);
  else parts.push(`Check off a habit today to start a new streak.`);
  parts.push(`On average, you're completing <strong>${pct}%</strong> of your habits each day.`);
  parts.push('Remember, every check-off moves you one step closer to becoming who you want to be.');
  return parts.join(' ');
 }
 function ensureReview(){
  // Scott 13 Nov 2026: REVIEW sits in the top card, between the page title and the quote image.
  let hd;try{hd=headerNoteFrame.contentDocument;}catch(_){return;}
  try{document.getElementById('ci-review-frame')?.contentDocument?.querySelector('[data-ci-review-box]')?.remove();}catch(_){}
  if(!hd?.body)return;
  /* Scott 2 Jan 2027: top-card boxes in colour — ADMIN MESSAGE dark orange, REVIEW dark red, white text (member pages). */
  /* Scott 2 Jan 2027: admin welcome box = no background, black text (was orange); review box 6px corners */{let st=hd.getElementById('ci-topbox-colors');if(!st){st=hd.createElement('style');st.id='ci-topbox-colors';st.textContent='html:not(.ci-admin-view) .ci-admin-page-box:not(.ci-carousel){background:transparent!important;border-color:transparent!important;color:#171717!important;border-radius:6px!important}html:not(.ci-admin-view) .ci-admin-page-box:not(.ci-carousel) *{color:#171717!important;-webkit-text-fill-color:#171717!important}html:not(.ci-admin-view) [data-ci-review-box]{background:#8b1a1a!important;border-color:#8b1a1a!important;color:#fff!important;border-radius:6px!important}html:not(.ci-admin-view) [data-ci-review-box] *{color:#fff!important;-webkit-text-fill-color:#fff!important}';hd.head.appendChild(st);}
   hd.documentElement.classList.toggle('ci-admin-view',current==='admin');}
  const old=hd.querySelector('[data-ci-review-box]');
  // Which page the header is showing (sent by the header with ci-personal-e-ready).
  const REVIEW_PAGES={habits:'habits',goalworkspace:'goalworkspace',setup:'setup',meditation:'meditation','super-viz':'super-viz',vizlibrary:'vizlibrary',vizgoal:'vizgoal',gratitude:'gratitude'};
  const reviewPage=current==='admin'?null:REVIEW_PAGES[window.__ciHeaderPage];
  if(!reviewPage){old?.remove();return;}
  const anchor=hd.querySelector('.ci-carousel')||hd.querySelector('.ci-player-personal-e-box');
  if(!anchor)return;
  let box=old;
  if(!box||(box.nextElementSibling?.matches?.('[data-ci-welcome-hd]')?box.nextElementSibling.nextElementSibling:box.nextElementSibling)!==anchor){old?.remove();box=hd.createElement('section');box.setAttribute('data-ci-review-box','');
   box.style.cssText='background:#fff;border:2px solid #303030;border-radius:12px;padding:16px 20px;margin:0 0 16px;font:400 16px/1.55 Arial,sans-serif;color:#171717;box-sizing:border-box';
   box.innerHTML='<div style="font:700 13px/1.4 Arial,sans-serif;letter-spacing:.12em;margin:0 0 8px">REVIEW</div><p data-ci-review-text style="margin:0"></p>';
   anchor.before(box);}
  const p=box.querySelector('[data-ci-review-text]');
  if(reviewPage==='habits'){const t=habitsReviewText();if(p.innerHTML!==t)p.innerHTML=t;return;}
  // Other pages: text comes from the app (shared/recap.js); refresh every 10s.
  const now=Date.now();if(box.dataset.page===reviewPage&&now-(+box.dataset.at||0)<10000)return;
  box.dataset.page=reviewPage;box.dataset.at=now;
  // Use the page's own app frame (it has the member's goals loaded); fall back to the header frame.
  let src=hd.defaultView;try{const ef=document.getElementById('ci-review-frame')?.contentDocument?.getElementById('experienceFrame')?.contentWindow;if(ef?.ciPageReview)src=ef;}catch(_){}
  Promise.resolve(src.ciPageReview?.(reviewPage)).then(t=>{if(!t){box.hidden=true;return;}box.hidden=false;if(p.innerHTML!==t)p.innerHTML=t;}).catch(()=>{});
 }
 // Scott 13 Nov 2026: the page's "how it works" text (player instruction) sits at the very top
 // of the top card, directly under the page title — above REVIEW and the quote image. All pages.
 function ensureInstructionsTop(){
  let hd;try{hd=headerNoteFrame.contentDocument;}catch(_){return;}
  const ins=hd?.querySelector('.ci-player-owner-instructions');if(!ins)return;
  const target=hd.querySelector('[data-ci-review-box]')||hd.querySelector('.ci-carousel');if(!target||target===ins)return;
  if(ins.nextElementSibling!==target)target.before(ins);
  // Scott 13 Nov 2026: the black HIDE OVERVIEW button now lives in the right-hand button column (#ci-info-trigger).
  ins.querySelector('[data-ci-hide-overview]')?.parentElement?.remove();
 }
 // Scott 16 Nov 2026: MY FOCUS TODAY — on Citadel, one box showing what the member is
 // working on right now: today's habits, next 3 actions from their goals, their practice.
 let _focusAt=0,_focusBusy=false;
 function focusEditor(box){
  const pf=box.__pf;if(!pf||pf.signedIn===false)return;box.dataset.editing='1';
  const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const p=pf.pins,ck=(n,v,l,on)=>`<label style="display:block;font-size:14px;margin:3px 0"><input type="checkbox" name="${n}" value="${esc(v)}"${on?' checked':''}> ${esc(l)}</label>`;
  const h=t=>`<div style="font:700 12px/1.4 Arial,sans-serif;letter-spacing:.1em;color:#555;margin:12px 0 4px">${t}</div>`;
  const words=[0,1,2,3,4].map(i=>`<input name="w" maxlength="160" value="${esc(p.words[i]||'')}" placeholder="Word or phrase ${i+1}" style="display:block;width:100%;box-sizing:border-box;margin:4px 0;padding:7px;border:1px solid #bbb;border-radius:6px;font:14px Arial,sans-serif">`).join('');
  const b=(a,l)=>`<button type="button" ${a} style="background:#000;color:#fff;border:0;border-radius:6px;padding:8px 14px;font:700 11px/1 Arial,sans-serif;letter-spacing:.08em;cursor:pointer;margin-right:8px">${l}</button>`;
  box.querySelector('[data-focus-body]').outerHTML=`<div data-focus-body><div data-focus-editor style="color:#171717">${h('GOALS (UP TO 10)')}${pf.options.goals.map(g=>ck('g',g,g,p.goals.includes(g))).join('')||'No goals yet.'}<div hidden data-focus-legacy><!-- Scott 8 Dec 2026: SKILLS / MY WORDS removed from the pin editor (kept hidden so saving keeps existing values) -->${h('SKILLS (UP TO 3)')}<div style="max-height:220px;overflow:auto;border:1px solid #e3e3e3;border-radius:6px;padding:4px 8px">${pf.options.skills.map(x=>ck('s',x.key,x.title,p.skills.includes(x.key))).join('')}</div>${h('MY WORDS (UP TO 5)')}${words}</div><div style="margin-top:12px">${b('data-focus-save','SAVE')}${b('data-focus-cancel','CANCEL')}<span data-focus-status style="color:#777;font-size:13px"></span></div></div></div>`;
 }
 // MY USAGE at the bottom of Citadel (Scott 17 Nov 2026): the usage board, embedded.
 function ensureUsage(){
  let rd;try{rd=document.getElementById('ci-review-frame')?.contentDocument;}catch(_){return;}
  if(!rd?.body)return;
  let box=rd.getElementById('ci-my-usage');
  if(current!=='home'){box?.remove();return;}
  const shell=rd.querySelector('.shell');if(!shell)return;
  if(!box){box=rd.createElement('section');box.id='ci-my-usage';
   box.style.cssText='margin:16px;background:#fff;border:0;border-radius:12px;overflow:hidden;box-sizing:border-box';
   box.innerHTML='<div style="padding:18px 20px 0;font:800 15px/1.3 Arial,sans-serif;letter-spacing:.1em;color:#171717">PROGRESS REPORT</div><iframe data-lazy-src="/usage-board.html?embed=1" title="Progress Report" style="display:block;width:100%;height:900px;border:0"></iframe>';
   shell.append(box);}
  else if(box!==shell.lastElementChild)shell.append(box);
  /* Scott 2 Jan 2027 (speed): the Progress Report (a whole second app + 530 KB script) loads only when you scroll near it. */
  {const f=box.querySelector('iframe[data-lazy-src]');if(f){const fr=document.getElementById('ci-review-frame');const top=fr.getBoundingClientRect().top+box.getBoundingClientRect().top;
   if(top<window.innerHeight+800){f.src=f.dataset.lazySrc;f.removeAttribute('data-lazy-src');}
   else if(!window.__ciUsageLazy){window.__ciUsageLazy=1;window.addEventListener('scroll',()=>{try{ensureUsage();}catch(_){}},{passive:true});}}}
  try{const f=box.querySelector('iframe'),h=f.contentDocument?.documentElement?.scrollHeight;if(h&&Math.abs(f.offsetHeight-h)>4)f.style.height=h+'px';}catch(_){}
 }
 // MY JOURNAL tabs (Scott 18 Nov 2026): Journal, TO DO and Notes share one page via tabs.
 const JOURNAL_TABS=[['journal','JOURNAL'],['task-notes','NOTES']];   /* TO DO tab retired 27 Nov 2026 */
 // Scott 19 Nov 2026: inside the journal/notes/to-do card the order is admin message → 3 tabs → content.
 const JOURNAL_PAGES={journal:'page-mynotes','task-notes':'page-tasknotes','goal-workspace':'page-goalworkspace'};
 function ensureJournalTabs(){
  document.getElementById('ci-journal-tabs')?.remove();   // old bar above the card
  if(!JOURNAL_TABS.some(t=>t[0]===current))return;
  let d;try{d=document.getElementById('ci-review-frame').contentDocument.getElementById('experienceFrame')?.contentDocument;}catch(_){return;}
  const page=d?.getElementById(JOURNAL_PAGES[current]);if(!page||!page.classList.contains('active'))return;
  // Admin message slot at the top of the card (TO DO already has its own slot in its list).
  let slot=page.querySelector('[data-todo-personal-e-slot]');
  if(!slot&&current!=='goal-workspace'){slot=d.createElement('div');slot.setAttribute('data-todo-personal-e-slot','');slot.style.cssText='padding:0 0 4px';page.prepend(slot);}
  let bar=page.querySelector('[data-ci-journal-tabs]');
  if(!bar){
   bar=d.createElement('nav');bar.setAttribute('data-ci-journal-tabs','');bar.setAttribute('aria-label','My Journal sections');
   bar.style.cssText='display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:6px auto 16px';
   JOURNAL_TABS.forEach(([k,l])=>{const b=d.createElement('button');b.type='button';b.dataset.tab=k;b.textContent=l;
    b.style.cssText='border:2px solid #000;border-radius:8px;padding:10px 22px;font:700 13px/1 Arial,sans-serif;letter-spacing:.1em;cursor:pointer';
    b.addEventListener('click',()=>{if(current!==k)openFeature(k);});bar.append(b);});
  }
  if(slot){if(slot.nextElementSibling!==bar)slot.after(bar);}else if(page.firstElementChild!==bar)page.prepend(bar);
  bar.querySelectorAll('button').forEach(b=>{const a=b.dataset.tab===current;b.style.background=a?'#000':'#fff';b.style.color=a?'#fff':'#000';b.setAttribute('aria-current',a?'page':'false');});
 }
 // Open a page, then run fn(win) inside the page's app frame once it's ready (goal links from MY FOCUS).
 window.ciGoalAction=(...a)=>goalAction(...a);   // frames (My Thoughts) open the Goal Page through this
 async function goalAction(act,title,goals){
  const idx=Math.max(0,goals.indexOf(title));
  // EDIT: the goal-wording editors live on My Thoughts (#thoughtGoalEditors).
  // Scott 22 Nov 2026: a goal's TO DO opens its Goal Page (to-dos with notes + journal shown).
  const feature={edit:'thoughts',viz:'visualization',todo:'goal-workspace',open:'action-plan',recap:'action-plan'}[act];if(!feature)return;
  // Scroll the outer page to an element that sits inside nested frames.
  const outerScroll=el=>{try{let y=el.getBoundingClientRect().top,win=el.ownerDocument.defaultView;while(win&&win!==window){const fe=win.frameElement;if(!fe)break;y+=fe.getBoundingClientRect().top;win=fe.ownerDocument.defaultView;}window.scrollBy({top:y-120,behavior:'auto'});}catch(_){}};
  // The shell resets scroll while a page settles, so repeat the jump a few times.
  const outerScrollTwice=el=>{outerScroll(el);[700,1500,2600].forEach(t=>setTimeout(()=>outerScroll(el),t));};
  await openFeature(feature);
  const exp=()=>{try{return document.getElementById('ci-review-frame').contentDocument.getElementById('experienceFrame')?.contentWindow;}catch(_){return null;}};
  for(let i=0;i<60;i++){
   const w=exp();const pg=w?.document?.querySelector('.page.active')?.id;
   try{
    // Match by the goal's words, not its position: lists in different frames can be ordered differently.
    const norm=t=>String(t||'').toLowerCase().replace(/\s+/g,' ').trim(),want=norm(title);
    if((act==='open'||act==='recap')&&pg==='page-myroadmap'&&typeof w.ciOpenGoalPage==='function'&&w.document.querySelector('#page-myroadmap .wgoal')){await new Promise(r=>setTimeout(r,400));const hit=[...w.document.querySelectorAll('#page-myroadmap .wgoal[data-goal-idx]')].find(g=>norm(g.querySelector('summary')?.textContent).includes(want.slice(0,60)));const gi=hit?+hit.dataset.goalIdx:idx;w.ciOpenGoalPage(gi);const bar=w.document.getElementById('ciGoalPageBar');if(bar)outerScrollTwice(bar);if(act==='recap'&&typeof w.ciWeeklyRecap==='function')setTimeout(()=>w.ciWeeklyRecap(gi),600);return;}
    if(act==='edit'&&pg==='page-notes'){const ta=[...w.document.querySelectorAll('[id^="thought-goal-"]')].find(x=>norm(x.value)===want)||w.document.getElementById('thought-goal-'+idx);if(ta){await new Promise(r=>setTimeout(r,400));outerScrollTwice(ta);ta.focus({preventScroll:true});const box=ta.parentElement;box.style.outline='4px solid #1e90ff';setTimeout(()=>box.style.outline='',3000);return;}}
    if(act==='viz'&&pg==='page-vizlibrary'&&typeof w.vizLibToggle==='function'&&w.document.querySelector('[id^="vizLibPanel-"]')){await new Promise(r=>setTimeout(r,400));const pp=[...w.document.querySelectorAll('[id^="vizLibPanel-"]')].find(x=>norm(x.previousElementSibling?.textContent).includes(want.slice(0,60)));const vi=pp?+pp.id.replace('vizLibPanel-',''):idx;const p=w.document.getElementById('vizLibPanel-'+vi);if(p.style.display==='none')w.vizLibToggle(vi);outerScrollTwice(p.previousElementSibling||p);return;}
    if(act==='todo'&&pg==='page-goalworkspace'){const key=title.slice(0,40).toLowerCase();const g=[...w.document.querySelectorAll('#page-goalworkspace section[data-workspace-goal]')].find(d=>(d.querySelector(':scope > h3')?.textContent||'').toLowerCase().includes(key));if(g){await new Promise(r=>setTimeout(r,400));const ch=g.querySelector('.todo-goal-chevron');if(ch&&ch.getAttribute('aria-expanded')!=='true')ch.click();outerScrollTwice(g);return;}}
   }catch(_){}
   // TO DO only lists goals that already have to-dos: say so instead of doing nothing.
   if(act==='todo'&&pg==='page-goalworkspace'&&i>=16){const key2=title.slice(0,30).toLowerCase();let opened=false;
    const go=()=>{try{const x=exp();const id=x?.document?.querySelector('.page.active')?.id;
     if(id==='page-goalworkspace'&&typeof x.pbOpenGoalBranch==='function')x.pbOpenGoalBranch(idx,'action-plan');
     else if(id==='page-myroadmap'&&!opened){const sm=[...x.document.querySelectorAll('#page-myroadmap details > summary')].find(z=>z.textContent.toLowerCase().includes(key2));if(sm){opened=true;sm.parentElement.open=true;[0,700,1500,2600,4000,6000].forEach(t=>setTimeout(()=>outerScroll(sm),t));}}}catch(_){}};
    [0,1500,3500,5500,7500].forEach(t=>setTimeout(go,t));const n=document.createElement('div');n.setAttribute('role','status');n.textContent='No to-dos yet for this goal, so here is its Roadmap. Add the first step there and it will show on TO DO.';n.style.cssText='position:fixed;left:50%;top:20px;transform:translateX(-50%);z-index:9999;max-width:520px;background:#171717;color:#fff;padding:14px 18px;border-radius:10px;font:600 15px/1.4 Arial,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.3)';document.body.append(n);setTimeout(()=>n.remove(),6000);return;}
   await new Promise(r=>setTimeout(r,250));
  }
 }
 // ← CITADEL on every page (Scott 19 Nov 2026): one click home from anywhere.
 /* Scott 2 Jan 2027: HABITS page mini stats under ← CITADEL — TOTAL HABITS, DONE TODAY, PERCENTAGE COMPLETED (today), each in a circle. */
 function ensureHabitMini(){
  let m=document.getElementById('ci-habit-mini');
  const isHab=current!=='admin'&&current!=='home'&&(current==='daily-habits'||window.__ciHeaderPage==='habits');
  const back=document.getElementById('ci-back-citadel');
  if(!isHab||!back){if(m)m.style.display='none';return;}
  const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch{return null;}};
  const d=new Date();const key=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const list=Array.isArray(read('ci_habit_list'))?read('ci_habit_list'):[];const v=read('ci_habits_'+key)||{};
  const total=list.length,done=list.filter(h=>v[h.id]).length,pct=total?Math.round(100*done/total):0;
  if(!m){m=document.createElement('div');m.id='ci-habit-mini';m.style.cssText='display:flex;flex-direction:column;align-items:center;gap:6px;margin:18px auto 6px;text-align:center;order:5';}
  /* Instructions stays right under ← CITADEL; stats go under Instructions */
  const anc=(instructionsTrigger&&instructionsTrigger.parentElement===back.parentElement)?instructionsTrigger:back;if(anc.nextElementSibling!==m)anc.after(m);m.style.display='flex';
  const k=total+'|'+done+'|'+pct;if(m.__k===k)return;m.__k=k;
  const blk=(lab,val,col)=>'<div style="font:900 11px/1.2 Arial,sans-serif;letter-spacing:.14em;color:#171717;margin-top:8px">'+lab+'</div><div style="width:64px;height:64px;border-radius:50%;background:'+col+';color:#fff;display:flex;align-items:center;justify-content:center;font:900 22px/1 Arial,sans-serif">'+val+'</div>';
  m.innerHTML=blk('TOTAL HABITS',total,'#000')+blk('DONE TODAY',done,'#2e7d32')+blk('PERCENTAGE COMPLETED',pct+'%',pct>=100?'#2e7d32':'#f26522');
 }
 function ensureCitadelBack(){
  const f5=document.getElementById('big-five-trigger');if(f5&&f5.style.display!=='none')f5.style.display='none';
  let b=document.getElementById('ci-back-citadel');
  if(current==='home'){b?.remove();return;}
  if(b){const m=document.getElementById('review-menu-trigger');if(m&&m.nextElementSibling!==b)m.after(b);if(current!=='admin'&&b.nextElementSibling!==instructionsTrigger)b.after(instructionsTrigger);return;}
  b=document.createElement('button');b.type='button';b.id='ci-back-citadel';b.textContent='← CITADEL';
  [['display','block'],['margin','6px auto'],['background','#000'],['color','#fff'],['border','0'],['border-radius','8px'],['padding','9px 12px'],['font','700 12px/1 Arial,sans-serif'],['letter-spacing','.08em'],['cursor','pointer'],['white-space','nowrap'],['min-height','0'],['width','auto'],['order','-2']].forEach(([k,v])=>b.style.setProperty(k,v,'important'));
  b.addEventListener('click',()=>openFeature('home'));
  // Scott 19 Nov 2026: sits in the right column where the Big Five "5" was (the 5 is retired).
  const five=document.getElementById('big-five-trigger'),menu=document.getElementById('review-menu-trigger');
  if(five)five.style.display='none';
  if(menu)menu.after(b);else document.querySelector('main')?.prepend(b);
 }
 // Goals page (Scott 19 Nov 2026): every goal card in MY GOALS gets EDIT / VISUALIZE / TO DO.
 function ensureGoalButtons(){
  if(current!=='goals')return;
  let w;try{w=document.getElementById('ci-review-frame').contentDocument.getElementById('experienceFrame')?.contentWindow;}catch(_){return;}
  const d=w?.document;if(!d)return;
  // Scott 21 Nov 2026: + ADD A GOAL at the far right of the MY GOALS heading.
  const head=d.getElementById('pbIntentionList')?.parentElement?.previousElementSibling;
  /* Scott 2 Jan 2027: the black My Goals bar is exactly as wide as the grey box of goals under it. */
  try{if(head&&head.tagName==='BUTTON'){const hb=head.getBoundingClientRect().bottom;let box=head.__ciBox&&head.__ciBox.isConnected?head.__ciBox:null;
   if(!box){const scope=head.parentElement&&head.parentElement.parentElement||d.body;box=[...scope.querySelectorAll('div')].find(el=>{if(el.offsetWidth<200)return false;const t=el.getBoundingClientRect().top;if(t<hb-1||t>hb+120)return false;return d.defaultView.getComputedStyle(el).backgroundColor==='rgb(236, 236, 236)';})||null;if(box)head.__ciBox=box;}
   if(box){const hr=head.getBoundingClientRect(),br=box.getBoundingClientRect(),cs=d.defaultView.getComputedStyle(head);
    const ml=Math.round(br.left-hr.left+parseFloat(cs.marginLeft||0));
    if(Math.abs(br.left-hr.left)>1||Math.abs(hr.right-br.right)>1){head.style.setProperty('margin-left',ml+'px','important');head.style.setProperty('margin-right','0px','important');head.style.setProperty('width',Math.round(br.width)+'px','important');head.style.setProperty('max-width','none','important');head.style.setProperty('box-sizing','border-box','important');}
    /* narrow bar (phones): smaller buttons so they don't cover "My Goals" */
    const g=head.querySelector('[data-goals-bar-btns]');if(g){const narrow=head.getBoundingClientRect().width<440;g.style.right=narrow?'8px':'14px';g.style.gap=narrow?'5px':'8px';g.querySelectorAll('[role=button]').forEach(x=>{x.style.padding=narrow?'6px 7px':'8px 12px';x.style.fontSize=narrow?'9.5px':'11px';x.style.letterSpacing=narrow?'.04em':'.08em';});}}}}catch(_){}
  if(head&&head.tagName==='BUTTON'&&!head.querySelector('[data-add-goal-plus]')){
   head.style.position='relative';
   const plus=d.createElement('span');plus.setAttribute('data-add-goal-plus','');plus.setAttribute('role','button');plus.setAttribute('aria-label','Add a goal');plus.title='Add a goal';plus.textContent='+';
   plus.style.cssText='position:absolute;right:14px;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;border:4px solid #f2c200;background:#fff;color:#171717;display:grid;place-items:center;font:400 30px/1 Arial,sans-serif;cursor:pointer;box-sizing:border-box';
   plus.style.setProperty('color','#171717','important');plus.style.setProperty('-webkit-text-fill-color','#171717','important');   /* Scott 15 Dec 2026: page CSS forced the + white (invisible on the white circle) */
   plus.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();d.querySelector('#page-setup .ci-goals-add-toggle')?.click();const row=d.getElementById('pbAddIntentionRow');if(row){let y=row.getBoundingClientRect().top,win=w;while(win&&win!==window){const fe=win.frameElement;if(!fe)break;y+=fe.getBoundingClientRect().top;win=fe.ownerDocument.defaultView;}window.scrollBy({top:y-140});row.querySelector('input,textarea')?.focus({preventScroll:true});}});
   plus.hidden=true;plus.style.setProperty('display','none','important');head.append(plus);   /* Scott 16 Dec 2026: yellow + removed — redundant with + QUICK ADD (kept hidden as the 'already set up' marker) */
   // Scott 1 Dec 2026: + QUICK ADD and EDIT & REORDER in the MY GOALS bar (like the Habits sections).
   const grp=d.createElement('span');grp.setAttribute('data-goals-bar-btns','');grp.style.cssText='position:absolute;right:14px;top:50%;transform:translateY(-50%);display:flex;gap:8px';
   const mk=(t,fn)=>{const b=d.createElement('span');b.setAttribute('role','button');b.textContent=t;b.style.cssText='background:#3a3a3a;color:#fff;border-radius:6px;padding:8px 12px;font:700 11px/1 Arial,sans-serif;letter-spacing:.08em;cursor:pointer;white-space:nowrap';b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();fn();});return b;};
   grp.append(mk('+ QUICK ADD',()=>plus.click()),mk('EDIT & REORDER',()=>{const sec=d.querySelector('#page-setup #thoughtGoalSection');if(!sec)return;sec.classList.add('is-open');sec.querySelector('h2')?.setAttribute('aria-expanded','true');let y=sec.getBoundingClientRect().top,win=w;while(win&&win!==window){const fe=win.frameElement;if(!fe)break;y+=fe.getBoundingClientRect().top;win=fe.ownerDocument.defaultView;}window.scrollBy({top:y-20,behavior:'smooth'});}));
   head.append(grp);
  }
  /* Scott 2 Jan 2027: MY GOALS, EDIT MY GOALS and ARCHIVE are three matching black banners, each with a chevron on the left. */
  try{
   const chev=()=>'<span data-ci-bchev aria-hidden="true" style="flex:0 0 26px;width:26px;height:26px;border-radius:50%;background:#fff;display:inline-grid;place-items:center;transition:transform .2s"><svg viewBox="0 0 12 12" width="12" height="12" style="display:block"><path d="M4 2 L8 6 L4 10" fill="none" stroke="#000" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:#000!important"/></svg></span>';
   if(!d.getElementById('ci-goal-banners-css2')){d.getElementById('ci-goal-banners-css')?.remove();const st=d.createElement('style');st.id='ci-goal-banners-css2';st.textContent=`
html[class*="master-inline-"] #page-setup #thoughtGoalSection:not(.is-open){display:block!important}
#page-setup #thoughtGoalSection{background:transparent!important;border:0!important;padding:0!important;margin:22px 0 14px!important}
#page-setup #thoughtGoalSection.is-open{background:#ececec!important;border-radius:12px!important;padding:0 20px 18px!important}
#page-setup #thoughtGoalSection > h2,#ciArchive > [data-ci-arch-head]{background:#1f1f1f!important;color:#fff!important;-webkit-text-fill-color:#fff!important;border-radius:10px!important;padding:15px 18px!important;margin:0!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:10px!important;font:600 21px/1.2 'DM Sans',Arial,sans-serif!important;letter-spacing:1px!important;cursor:pointer;min-height:58px;box-sizing:border-box}
#page-setup #thoughtGoalSection.is-open > h2{margin:0 -20px 14px!important}
#page-setup #thoughtGoalSection .tg-chev{display:none!important}
#page-setup #thoughtGoalSection.is-open > h2 [data-ci-bchev],#ciArchive.ci-open [data-ci-bchev]{transform:rotate(90deg)}
#ciArchive{background:transparent!important;padding:0!important;margin:0 0 14px!important}
#ciArchive:not(.ci-open) > #archiveList{display:none!important}
#ciArchive.ci-open > #archiveList{background:#fff;border-radius:0 0 12px 12px;padding:14px 18px}
#pbsec2-body[style*="display: none"] + #ci-merged-roadmap-slot,#pbsec2-body[style*="display:none"] + #ci-merged-roadmap-slot{display:none!important}`;d.head.append(st);}
   /* MY GOALS */
   if(head&&head.tagName==='BUTTON'){const sp=head.querySelector(':scope > span');if(sp&&!sp.querySelector('[data-ci-bchev]'))sp.insertAdjacentHTML('afterbegin',chev());
    const body=d.getElementById('pbsec2-body'),cv=head.querySelector('[data-ci-bchev]');if(cv&&body)cv.style.transform=body.style.display==='none'?'':'rotate(90deg)';}
   /* EDIT MY GOALS */
   const sec=d.querySelector('#page-setup #thoughtGoalSection'),h2=sec&&sec.querySelector(':scope > h2');
   if(h2&&!h2.querySelector('[data-ci-bchev]')){h2.insertAdjacentHTML('afterbegin',chev());[...h2.childNodes].forEach(n=>{if(n.nodeType===3&&/EDIT MY GOALS/i.test(n.nodeValue))n.nodeValue='Edit My Goals';});}
   /* ARCHIVE — its own banner under EDIT MY GOALS */
   const ar=d.getElementById('ciArchive');
   if(ar&&sec){if(sec.nextElementSibling!==ar)sec.after(ar);
    /* same left edge and width as the My Goals bar */
    if(head&&head.offsetWidth){const hr=head.getBoundingClientRect();[sec,ar].forEach(el=>{const pr=el.parentElement.getBoundingClientRect(),pl=parseFloat(d.defaultView.getComputedStyle(el.parentElement).paddingLeft)||0,ml=Math.round(hr.left-pr.left-pl)+'px',wd=Math.round(hr.width)+'px';if(el.style.getPropertyValue('width')!==wd||el.style.getPropertyValue('margin-left')!==ml){el.style.setProperty('margin-left',ml,'important');el.style.setProperty('width',wd,'important');el.style.setProperty('box-sizing','border-box','important');}});}
    if(!ar.querySelector('[data-ci-arch-head]')){const old=ar.firstElementChild;if(old&&old.id!=='archiveList')old.remove();const hh=d.createElement('div');hh.setAttribute('data-ci-arch-head','');hh.setAttribute('role','button');hh.tabIndex=0;hh.innerHTML=chev()+'<span>Archive</span>';hh.addEventListener('click',()=>ar.classList.toggle('ci-open'));ar.prepend(hh);}}
  }catch(_){}
  const cards=[...d.querySelectorAll('#page-setup details[id^="pb-goal-"]')];if(!cards.length)return;
  const goals=[];cards.forEach(c=>{const n=+c.id.replace('pb-goal-','');goals[n]=(c.querySelector('.pb-goal-title')?.textContent||'').trim();});
  cards.forEach(c=>{
   const sum=c.querySelector('summary');if(!sum||sum.querySelector('[data-goal-btns]'))return;
   const n=+c.id.replace('pb-goal-',''),title=goals[n];
   const wrap=d.createElement('span');wrap.setAttribute('data-goal-btns','');wrap.style.cssText='display:flex;flex-direction:column;gap:6px;flex:0 0 116px;margin:0 0 0 auto;align-self:center';   /* Scott 30 Nov 2026: goal buttons stacked on the right side */
   [['open','ROADMAP'],['edit','✎ EDIT'],['viz','👁 VISUALIZE'],['todo','✓ TO DO']].forEach(([a,l])=>{const b=d.createElement('button');b.type='button';b.textContent=l;
    b.style.cssText='background:#000;color:#fff;border:0;border-radius:5px;padding:6px 10px;font:700 11px/1 Arial,sans-serif;letter-spacing:.08em;cursor:pointer;white-space:nowrap';
    b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();goalAction(a,title,goals);});wrap.append(b);});
   sum.append(wrap);
   const tt=sum.querySelector('.pb-goal-title');if(tt&&!tt.dataset.gpLink){tt.dataset.gpLink='1';tt.style.cursor='pointer';tt.style.textDecoration='underline';tt.style.textUnderlineOffset='3px';tt.title='Open this goal\'s page';tt.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();goalAction('open',title,goals);});}
  });
 }
 // Goals page (Scott 19 Nov 2026): ADD A GOAL + quick stats move up into the top card's right column.
 function ensureGoalsSide(){
  let side=document.getElementById('ci-goals-side');
  let w;try{w=document.getElementById('ci-review-frame').contentDocument.getElementById('experienceFrame')?.contentWindow;}catch(_){}
  const col=w?.document?.querySelector('#page-setup .ci-goals-entry-column');
  if(current!=='goals'){side?.remove();return;}
  if(!col)return;
  // Scott 19 Nov 2026: the whole row goes — the TESTING ONE TWO THREE admin box is removed, ADD A GOAL lives up top.
  (col.closest('.ci-goals-top-row')||col).style.setProperty('display','none','important');
  const anchor=document.getElementById('header-encouragement')||document.getElementById('ci-info-trigger');if(!anchor)return;
  if(!side){side=document.createElement('div');side.id='ci-goals-side';
   side.style.cssText='display:grid;justify-items:center;gap:8px;margin:10px auto;width:100%;max-width:170px';
   side.innerHTML='<button type="button" data-add-goal style="display:grid;justify-items:center;gap:6px;background:none;border:0;cursor:pointer;padding:0;color:#171717;font:700 13px/1.2 Arial,sans-serif;letter-spacing:.06em"><span style="width:48px;height:48px;border-radius:50%;border:4px solid #f2c200;display:grid;place-items:center;font:400 30px/1 Arial,sans-serif">+</span>ADD A GOAL</button><div data-goal-stats style="width:100%;background:#f3f3f3;border-radius:10px;padding:10px;text-align:center;font:13px/1.35 Arial,sans-serif;color:#555"></div>';
   side.querySelector('[data-add-goal]').addEventListener('click',()=>{try{const t=w.document.querySelector('#page-setup .ci-goals-add-toggle');t?.click();const row=w.document.getElementById('pbAddIntentionRow');if(row){let y=row.getBoundingClientRect().top,win=w;while(win&&win!==window){const fe=win.frameElement;if(!fe)break;y+=fe.getBoundingClientRect().top;win=fe.ownerDocument.defaultView;}window.scrollBy({top:y-140});row.querySelector('input,textarea')?.focus({preventScroll:true});}}catch(_){}});
  }
  if(side.previousElementSibling!==anchor)anchor.after(side);
  const dl=col.querySelector('.ci-goals-quick-stats');
  if(dl){const html=[...dl.querySelectorAll('dt')].map(dt=>`<div>${dt.textContent}</div><div style="font:700 15px/1.3 Arial,sans-serif;color:#171717;margin:0 0 6px">${dt.nextElementSibling?.textContent||''}</div>`).join('');const box=side.querySelector('[data-goal-stats]');if(box.innerHTML!==html)box.innerHTML=html;}
 }
 // Scott 22 Nov 2026: personal note (Personal E) boxes are hidden on every page. Notes stay saved in the
 // member's account (player_personal_notes); delete this function to bring the boxes back.
 function hidePersonalE(){
  const docs=[document];const walk=(d,n)=>{if(n>3)return;d.querySelectorAll('iframe').forEach(f=>{try{const x=f.contentDocument;if(x){docs.push(x);walk(x,n+1);}}catch(_){}});};walk(document,0);
  docs.forEach(d=>{if(d.getElementById('ci-hide-personal-e'))return;const st=d.createElement('style');st.id='ci-hide-personal-e';st.textContent='.ci-player-personal-e-box{display:none!important}';(d.head||d.documentElement).appendChild(st);});
 }
 function ensureFocus(){
  let rd;try{rd=document.getElementById('ci-review-frame')?.contentDocument;}catch(_){return;}
  if(!rd?.body)return;
  const old=rd.getElementById('ci-my-focus');
  if(current!=='home'){old?.remove();rd.getElementById('ci-focus-sw')?.remove();return;}   /* Scott 1 Dec 2026: SKILLS / MY WORDS only on the Citadel */
  const shell=rd.querySelector('.shell');if(!shell)return;
  let box=old;
  if(!box){box=rd.createElement('section');box.id='ci-my-focus';
   box.style.cssText='margin:10px 16px 50px;color:#171717;font:400 15px/1.5 Arial,sans-serif;box-sizing:border-box;opacity:0;transition:opacity .3s';   // shown once its data is ready (no half-built flashes)   // Scott 24 Nov 2026: each section is its own card
   box.innerHTML='<div data-focus-stats style="margin:0 0 18px;padding:18px 20px;background:#fff;border:0;border-radius:12px;box-sizing:border-box">'+window.ciTiles('DAILY RUNTHROUGH')+'<div data-stats-body style="color:#777;margin-top:8px">Loading…</div></div><div data-card-journal style="margin:0 0 18px;padding:18px 20px;background:#fff;border:0;border-radius:12px;box-sizing:border-box"></div><div data-card-goals style="margin:0 0 18px;padding:18px 20px;background:#ececec;border:0;border-radius:12px;box-sizing:border-box"><div style="display:flex;align-items:center;justify-content:space-between;font:800 15px/1.3 Arial,sans-serif;letter-spacing:.1em;margin:0 0 12px"><button type="button" data-goals-open title="Open the Roadmap" style="border:0;cursor:pointer;background:none;padding:0">'+window.ciTiles('GOALS')+'</button><button type="button" data-focus-edit title="Pin a goal to your focus list" aria-label="Pin a goal to your focus list" style="width:40px;height:40px;border-radius:50%;background:#000;border:0;display:grid;place-items:center;cursor:pointer;padding:0"><svg width="18" height="18" viewBox="0 0 24 24" fill="#fff" aria-hidden="true" style=""><path d="M16 3l5 5-2 1-3 3 1 5-2 2-4-4-5 5-1-1 5-5-4-4 2-2 5 1 3-3z"/></svg></button></div><div data-focus-body style="color:#777">Loading…</div></div><div data-card-habits style="margin:0 0 18px;padding:18px 20px;background:#ececec;border:0;border-radius:12px;box-sizing:border-box"></div><div data-card-med style="margin:0 0 18px;padding:18px 20px;background:#fff;border:0;border-radius:12px;box-sizing:border-box"><button type="button" data-focus-open="meditation" style="border:0;cursor:pointer;background:none;padding:0">'+window.ciTiles('MEDITATION')+'</button><div data-med-text style="margin:10px 0 8px"></div></div><div data-card-grat style="margin:0 0 18px;padding:18px 20px;background:#fff;border:0;border-radius:12px;box-sizing:border-box"></div><div data-card-viz style="margin:0 0 18px;padding:18px 20px;background:#fff;border:0;border-radius:12px;box-sizing:border-box"></div>';
   /* Scott 27 Nov 2026: cards in daily run-through order — Meditation, Habits, Goals, Journal, Gratitude (stats on top, Visualize last). */
   ['[data-focus-stats]','[data-card-med]','[data-card-habits]','[data-card-goals]','[data-card-journal]','[data-card-grat]'].forEach(q=>{const c=box.querySelector(':scope > '+q);if(c)box.append(c);});
   box.querySelector(':scope > [data-card-viz]')?.remove();   /* Scott 27 Nov 2026: Visualize card removed from the Citadel (goal viz lives on each goal's eye + My Favorites Reel). */
   shell.prepend(box);
   // Scott 27 Nov 2026: ONE daily journal, here on the Citadel ("Who were you today?"). Saved as a journal entry (ci_notes, cat 'note') + synced to the account.
   (function paintJournal(){const jc=box.querySelector('[data-card-journal]');if(!jc)return;const day=new Date().toLocaleDateString('en-CA');let a=[];try{a=JSON.parse(localStorage.getItem('ci_notes')||'[]');}catch(_){}if(!Array.isArray(a))a=[];
    /* Scott 8 Dec 2026: ← ● → under the journal page — page back/forward through past entries; the black dot jumps to today. */
    const jDays=[...new Set(a.filter(n=>n&&n.cat==='note'&&n.day).map(n=>n.day))].filter(d=>d<day).sort();
    const vd=(jc.__vd&&jc.__vd<day&&jDays.includes(jc.__vd))?jc.__vd:day;jc.__vd=vd;const past=vd!==day;
    const pastText=past?a.filter(n=>n&&n.cat==='note'&&n.day===vd).map(n=>n.text).join('\n\n'):'';
    const iBack=jDays.filter(d=>d<vd).pop()||'',iFwd=past?(jDays.find(d=>d>vd)||day):'';
    const arrow=(dir,on)=>'<button type="button" data-jnav="'+dir+'" aria-label="'+(dir==='back'?'Previous journal page':'Next journal page')+'" '+(on?'':'disabled ')+'style="border:0;background:none;padding:4px 6px;cursor:'+(on?'pointer':'default')+';opacity:'+(on?1:.25)+';display:flex"><svg viewBox="0 0 40 16" width="40" height="16" aria-hidden="true"><path d="'+(dir==='back'?'M38 8H6M12 2 5 8l7 6':'M2 8h32M28 2l7 6-7 6')+'" fill="none" stroke="#2b2b2b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
    const jNav='<div style="position:absolute;left:25%;bottom:14px;width:75%;z-index:3;display:flex;align-items:center;justify-content:center;gap:14px">'+arrow('back',!!iBack)+'<button type="button" data-jnav="today" aria-label="Back to today" style="width:14px;height:14px;border-radius:50%;border:0;padding:0;background:#111;cursor:pointer"></button>'+arrow('fwd',!!iFwd)+'</div>';
    const today=a.filter(n=>n&&n.cat==='note'&&n.day===day&&n.daily);const esc2=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    jc.innerHTML=window.ciTiles('JOURNAL')+'<div style="height:14px"></div>'+today.map(n=>'<p style="margin:0 0 8px;padding:10px 12px;background:#f5f5f5;border-radius:8px;font:400 14px/1.45 Arial,sans-serif;white-space:pre-wrap">'+esc2(n.text)+'</p>').join('')+'<div data-journal-book style="position:relative;display:flex;align-items:stretch;gap:0;width:min(100%,720px);aspect-ratio:8/6;margin:0 auto;filter:drop-shadow(0 8px 14px rgba(0,0,0,.22))">'+window.ciJournalStamp(vd)+jNav+'<textarea data-journal-text rows="6" '+(past?'readonly ':'')+'placeholder="Did you act as the person you intend to be? Write a few lines…" style="order:2;flex:0 0 75%;width:75%;min-width:0;box-sizing:border-box;display:block;resize:none;min-height:0;margin:0;border:0;border-radius:0 14px 14px 0;padding:76px 18px 58px 22px;font:italic 400 17px/28px \'Segoe Print\',\'Bradley Hand\',\'Snell Roundhand\',Georgia,serif;color:#23262b;background-color:#f4ead0;background-image:linear-gradient(90deg,rgba(0,0,0,.10) 0,rgba(0,0,0,0) 14px);background-attachment:local;box-shadow:inset 10px 0 14px -8px rgba(0,0,0,.25);outline:none"></textarea><div aria-hidden="true" style="order:1;flex:0 0 25%;width:25%;box-sizing:border-box;border-radius:14px 0 0 14px;background:#79c0d0;background-image:radial-gradient(rgba(255,255,255,.10) 1px,transparent 1px),linear-gradient(270deg,rgba(0,0,0,.16) 0,rgba(0,0,0,0) 10px);background-size:4px 4px,100% 100%;display:flex;flex-direction:column;align-items:stretch;text-align:center;padding:calc(16% - 10px) 0 0;color:#1c2a33;overflow:hidden"><div style="-webkit-text-stroke:.6px currentColor;font:900 clamp(9px,2.3vw,19px)/1.08 \'Futura\',\'Century Gothic\',\'Avenir Next\',\'Trebuchet MS\',Arial,sans-serif;letter-spacing:.1em;padding:0 8px">COSMIC<br>JOURNAL</div><div style="margin-top:11%;padding:7% 10px;background:#c9a674;background-image:repeating-linear-gradient(90deg,rgba(90,60,20,.06) 0 2px,transparent 2px 5px),linear-gradient(180deg,rgba(255,255,255,.12),rgba(0,0,0,.08));box-shadow:0 1px 0 rgba(0,0,0,.15),0 -1px 0 rgba(0,0,0,.08);color:#2b2216"><div style="font:800 clamp(8px,1.2vw,11px)/1.35 Arial,sans-serif;letter-spacing:.12em">DAILY JOURNAL</div><div style="margin-top:4px;font:600 clamp(7px,1vw,9px)/1.3 Arial,sans-serif;letter-spacing:.1em;opacity:.8">COSMIC INTENTIONS</div></div></div></div><div style="display:flex;justify-content:flex-end;margin:14px auto 0;width:min(100%,720px)"><button type="button" data-journal-save '+(past?'hidden ':'')+'style="background:#000;color:#fff;border:0;border-radius:5px;padding:8px 12px;font:700 11px/1 Arial,sans-serif;cursor:pointer">SAVE JOURNAL ENTRY</button></div>';
    {const ta0=jc.querySelector('[data-journal-text]');if(past&&ta0)ta0.value=pastText;
     jc.querySelectorAll('[data-jnav]').forEach(btn=>btn.onclick=()=>{const k=btn.dataset.jnav;jc.__vd=k==='back'?iBack:k==='fwd'?iFwd:day;if(jc.__vd)paintJournal();});}
    jc.querySelector('[data-journal-save]').onclick=()=>{const ta=jc.querySelector('[data-journal-text]'),t=ta.value.trim();if(!t)return ta.focus();let b=[];try{b=JSON.parse(localStorage.getItem('ci_notes')||'[]');}catch(_){}if(!Array.isArray(b))b=[];const now=Date.now();
     b.push({id:'note-'+crypto.randomUUID(),cat:'note',daily:true,text:t,goal:'',goalTitle:'',ts:now,updatedAt:now,day});
     try{localStorage.setItem('ci_notes',JSON.stringify(b));}catch(_){alert('Could not save.');return;}
     try{headerNoteFrame.contentWindow.ciSyncNotes?.();}catch(_){}paintJournal();};})();
   // Scott 25 Nov 2026: drag the ⠿ handle (above each goal's number) to reorder the pinned goals. Saved to the account.
   box.addEventListener('pointerdown',ev=>{const h=ev.target.closest('[data-focus-drag]');if(!h||!box.__pf)return;ev.preventDefault();
    const row=h.closest('[data-focus-goal-row]');if(!row)return;const list=row.parentElement;const y0=ev.clientY;box.dataset.editing='1';
    h.setPointerCapture(ev.pointerId);h.style.cursor='grabbing';row.style.position='relative';row.style.zIndex='5';row.style.boxShadow='0 10px 26px rgba(0,0,0,.25)';
    const mv=e=>{row.style.transform=`translateY(${e.clientY-y0}px)`;};
    const up=e=>{h.removeEventListener('pointermove',mv);h.removeEventListener('pointerup',up);h.removeEventListener('pointercancel',up);
     row.style.transform='';row.style.zIndex='';row.style.boxShadow='';h.style.cursor='grab';delete box.dataset.editing;
     const rows=[...list.querySelectorAll(':scope > [data-focus-goal-row]')],others=rows.filter(r=>r!==row);
     let at=others.findIndex(r=>{const b=r.getBoundingClientRect();return e.clientY<b.top+b.height/2;});if(at<0)at=others.length;
     const order=others.map(r=>r.dataset.focusGoalRow);order.splice(at,0,row.dataset.focusGoalRow);
     if(order.join('\u0001')===rows.map(r=>r.dataset.focusGoalRow).join('\u0001'))return;
     const pins=box.__pf.pins;const rest=pins.goals.filter(g=>!order.includes(g));const goals=[...order,...rest];box.__pf.pins={...pins,goals};
     headerNoteFrame.contentWindow.ciSaveFocusPins({...pins,goals}).then(()=>{_focusAt=0;}).catch(()=>{});
     at===others.length?list.append(row):others[at].before(row);};
    h.addEventListener('pointermove',mv);h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up);});
   box.addEventListener('click',e=>{const b=e.target.closest('[data-focus-open]');if(b)openFeature(b.dataset.focusOpen);});
   box.addEventListener('click',e=>{
    if(e.target.closest('[data-focus-edit]')){if(box.dataset.editing==='1'&&box.querySelector('[data-focus-editor]')){delete box.dataset.editing;_focusAt=0;return;}return focusEditor(box);}   /* Scott 29 Nov 2026: pin again closes the picker */
    if(e.target.closest('[data-goals-open]')){openFeature('action-plan');return;}
    // Scott 23 Nov 2026: tapping a time of day opens its habits right here in the card.
    const hpick=e.target.closest('[data-habit-pick]');if(hpick){box.dataset.habitCat=box.dataset.habitCat===hpick.dataset.habitPick?'':hpick.dataset.habitPick;paintHabitPanel(box);return;}
    const htk=e.target.closest('[data-habit-tick]');if(htk){try{headerNoteFrame.contentWindow.ciHabitToggle(htk.dataset.habitTick);}catch(_){}paintHabitPanel(box);_focusAt=0;return;}
    // Scott 23 Nov 2026: tick a to-do off right here; it's marked done on the TO DO page too.
    const td=e.target.closest('[data-focus-todo]');
    if(td){td.disabled=true;const li=td.closest('li');if(li){li.style.textDecoration='line-through';li.style.opacity='.6';}
     Promise.resolve(headerNoteFrame.contentWindow.ciCompleteFocusTodo?.(td.dataset.goal,td.dataset.focusTodo)).then(ok=>{if(!ok){td.disabled=false;td.checked=false;if(li){li.style.textDecoration='';li.style.opacity='';}}setTimeout(()=>{_focusAt=0;},900);}).catch(()=>{td.disabled=false;td.checked=false;if(li){li.style.textDecoration='';li.style.opacity='';}alert('Could not save. Are you signed in?');});
     return;}
    // Scott 22 Nov 2026: + NOTE / + JOURNAL on a pinned goal — write and save right here.
    const ad=e.target.closest('[data-focus-add]');
    if(ad){box.dataset.editing='1';box.querySelectorAll('[data-focus-writer]').forEach(x=>x.remove());const k=ad.dataset.focusAdd,w=rd.createElement('div');w.dataset.focusWriter='1';w.style.cssText='margin:8px 0 0';
     w.innerHTML=`<textarea rows="3" placeholder="${k==='journal'?'Write a journal entry about this goal…':'Write a note about this goal…'}" style="width:100%;box-sizing:border-box;border:1px solid #bbb;border-radius:6px;padding:8px;font:400 14px/1.4 Arial,sans-serif"></textarea><div style="display:flex;gap:6px;justify-content:flex-end;margin-top:6px"><button type="button" data-fw-cancel style="background:#fff;border:1px solid #000;border-radius:5px;padding:6px 10px;font:700 11px/1 Arial,sans-serif;cursor:pointer">CANCEL</button><button type="button" data-fw-save style="background:#000;color:#fff;border:0;border-radius:5px;padding:6px 10px;font:700 11px/1 Arial,sans-serif;cursor:pointer">${k==='journal'?'SAVE JOURNAL ENTRY':'SAVE NOTE'}</button></div>`;
     ad.parentElement.after(w);const ta=w.querySelector('textarea');ta.focus();
     w.querySelector('[data-fw-cancel]').onclick=()=>{w.remove();delete box.dataset.editing;};
     w.querySelector('[data-fw-save]').onclick=()=>{const t=ta.value.trim();if(!t)return ta.focus();let a=[];try{a=JSON.parse(localStorage.getItem('ci_notes')||'[]');}catch(_){}if(!Array.isArray(a))a=[];const g=ad.dataset.goal,id=(box.__pf?.goalIds||{})[g]||'',now=Date.now();
      a.push(k==='journal'?{id:'note-'+crypto.randomUUID(),cat:'note',text:t,goal:id,goalTitle:g,ts:now,updatedAt:now,day:new Date().toLocaleDateString('en-CA')}:{id:'gn-'+crypto.randomUUID(),cat:'goal-note',text:t,goal:id,goalTitle:g,ts:now,updatedAt:now});
      try{localStorage.setItem('ci_notes',JSON.stringify(a));}catch(_){alert('Could not save.');return;}w.remove();delete box.dataset.editing;_focusAt=0;};
     return;}
    // Scott 22 Nov 2026: move a pinned goal up/down; saved to the account.
    const mv=e.target.closest('[data-focus-move]');if(mv&&box.__pf){const g=box.__pf.pins.goals.slice(),i=g.indexOf(mv.dataset.goal),j=i+(mv.dataset.focusMove==='up'?-1:1);if(i<0||j<0||j>=g.length)return;[g[i],g[j]]=[g[j],g[i]];box.__pf.pins.goals=g;headerNoteFrame.contentWindow.ciSaveFocusPins({...box.__pf.pins,goals:g}).then(()=>{_focusAt=0;}).catch(()=>{});return;}
    if(e.target.closest('[data-focus-cancel]')){delete box.dataset.editing;_focusAt=0;return;}
    if(e.target.closest('[data-focus-save]')){
     const ed=box.querySelector('[data-focus-editor]');
     const vals=n=>[...ed.querySelectorAll(`input[name="${n}"]:checked`)].map(i=>i.value);
     const words=[...ed.querySelectorAll('input[name="w"]')].map(i=>i.value);
     const st=ed.querySelector('[data-focus-status]');st.textContent='Saving…';
     headerNoteFrame.contentWindow.ciSaveFocusPins({goals:vals('g'),skills:vals('s'),words}).then(()=>{delete box.dataset.editing;_focusAt=0;}).catch(err=>{st.textContent=/permission|signed/i.test(err?.message||'')?'You are signed out. Sign in, then save again.':'Save failed. Try again.';});
    }
   });
   box.addEventListener('click',e=>{const b=e.target.closest('[data-goal-act]');if(!b)return;goalAction(b.dataset.goalAct,b.dataset.goal,box.__pf?.options?.goals||[]);});
   box.addEventListener('change',e=>{const g=e.target.dataset?.focusGoal;if(g==null)return;const k='ci_focus_goal_done_'+new Date().toLocaleDateString('en-CA');let d=[];try{d=JSON.parse(localStorage.getItem(k)||'[]');}catch(_){}d=d.filter(x=>x!==g);if(e.target.checked)d.push(g);try{localStorage.setItem(k,JSON.stringify(d));}catch(_){}});
   box.addEventListener('change',e=>{const i=e.target;if(i.type!=='checkbox'||!i.checked)return;const all=box.querySelectorAll(`input[name="${i.name}"]:checked`);const lim=i.name==='g'?10:3;if(all.length>lim){i.checked=false;alert('Pick up to '+lim+'.');}});
  }
  if(box.dataset.editing)return;
  if(_focusBusy||Date.now()-_focusAt<30000)return;
  let hd;try{hd=headerNoteFrame.contentWindow;}catch(_){return;}
  if(!hd?.ciFocusToday||!hd.ciFocusPins)return;
  _focusBusy=true;
  Promise.all([hd.ciFocusToday(),hd.ciFocusPins()]).then(([f,pf])=>{
   // Data not loaded yet (no actions, no meditation) -> try again in 3s instead of 30s.
   _focusAt=(f.actionsOpen||f.practice?.lastMeditation)?Date.now():Date.now()-27000;
   const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
   const btn=(k,l)=>`<button type="button" data-focus-open="${k}" style="background:#000;color:#fff;border:0;border-radius:6px;padding:7px 12px;font:700 11px/1 Arial,sans-serif;letter-spacing:.08em;cursor:pointer;white-space:nowrap">${l}</button>`;
   const row=(title,body,b)=>`<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;padding:12px 0;border-top:1px solid #e3e3e3"><div style="min-width:0;flex:1">${title?`<div><b style="display:inline-block;background:#000;color:#fff;border-radius:6px;padding:7px 12px;font:700 11px/1 Arial,sans-serif;letter-spacing:.08em;margin:0 0 10px">${title}</b></div>`:''}${body}</div>${b}</div>`;
   const h=f.habits;
   const habits=h.total?(h.left?`<strong>${h.left}</strong> of your ${h.total} habits still to do today.`:`All <strong>${h.total}</strong> habits done today. Well done.`):'No daily habits yet.';
   /* Scott 1 Dec 2026: reorder/edit habits on the Habits page editor, not here. */
   const habitsEdit=`<button type="button" onclick="top.ciOpenHabitEditor&&top.ciOpenHabitEditor()" aria-label="Edit and reorder my habits" style="position:absolute;top:16px;right:18px;background:#000;color:#fff;border:0;border-radius:999px;padding:8px 16px;font:800 12px/1 Arial,sans-serif;letter-spacing:.1em;cursor:pointer">EDIT</button>`;/* Scott 9 Dec 2026: 'Edit & reorder my habits →' became an EDIT button, top right */
   const acts=f.actions.length?`<ol style="margin:0;padding-left:20px">${f.actions.map(a=>`<li>${esc(a.text)}<span style="color:#888"> — ${esc(a.goal)}</span></li>`).join('')}</ol>${f.actionsOpen>3?`<div style="color:#777;font-size:13px;margin-top:4px">${f.actionsOpen-3} more open actions across your goals.</div>`:''}`:'No open actions. Add the next step to a goal.';
   const last=f.practice.lastMeditation?new Date(f.practice.lastMeditation):null;
   const days=last?Math.floor((Date.now()-last.getTime())/86400000):null;
   const med=last?(days===0?'Meditated today.':days===1?'Last meditated yesterday.':`Last meditated ${days} days ago.`):'No meditation yet.';
   const prac=`${med} Visualizations: <strong>${f.practice.viz}</strong>. Gratitude sessions: <strong>${f.practice.gratitude}</strong>.`;
   // Scott 23 Nov 2026: time-of-day tiles (same as the Habits page) — tap one to open that part of the day.
   const HP=hd.ciHabitPeriods||{list:[['MORNING','MORNING'],['DAY','DAY'],['EVENING','EVENING'],['NIGHT','NIGHT'],['BEDTIME','BEFORE SLEEP']],icons:{}};
   const habitTiles=`<div style="display:flex;gap:10px;flex-wrap:wrap;margin:14px 0 0">${HP.list.map(([c,l])=>`<button type="button" data-habit-pick="${c}" style="flex:1 1 96px;min-width:90px;display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 6px;background:#fff;border:0;border-radius:14px;box-shadow:0 2px 10px rgba(0,0,0,.12);cursor:pointer;font:800 12px/1.2 Arial,sans-serif;letter-spacing:.06em;color:#171717"><span style="width:56px;height:56px;display:grid;place-items:center;overflow:hidden">${(HP.icons[c]||'').replace(/width="64" height="64"/,'width="56" height="56"')}</span>${l}</button>`).join('')}</div>`;
   box.__pf=pf;
   // Scott 20 Nov 2026: signed out = nothing to show; say so plainly instead of an empty picker.
   if(pf&&pf.signedIn===false){box.style.opacity='1';box.querySelector('[data-focus-body]').outerHTML='<div data-focus-body style="color:#171717">You are signed out, so your goals can\'t load. <a href="/?signin=1" target="_top" style="display:inline-block;margin-left:8px;background:#000;color:#fff;border-radius:6px;padding:7px 12px;font:700 11px/1 Arial,sans-serif;letter-spacing:.08em;text-decoration:none">SIGN IN</a></div>';_focusAt=Date.now()-25000;return;}
   const pn=pf.pins,sk=k=>(pf.options.skills.find(x=>x.key===k)||{}).title||k;
   const chip=t=>`<span style="display:inline-block;margin:2px 6px 2px 0;padding:3px 0;font-size:13px">${esc(t)}</span>`;
   // Scott 19 Nov 2026: tick box per pinned goal = "worked on it today" (resets daily, saved in this browser); 30px between groups.
   const dk=new Date().toLocaleDateString('en-CA'),doneKey='ci_focus_goal_done_'+dk;let doneG=[];try{doneG=JSON.parse(localStorage.getItem(doneKey)||'[]');}catch(_){}
   const grp=(lbl,inner)=>`<div style="margin:0 0 30px"><div style="margin:0 0 10px">${window.ciTiles(lbl)}</div>${inner}</div>`;
   // Scott 19 Nov 2026: every pinned goal links straight to EDIT / VISUALIZE / TO DO.
   const gBtn=(act,g,l,t)=>`<button type="button" data-goal-act="${act}" data-goal="${esc(g)}" title="${t}" style="background:#000;color:#fff;border:0;border-radius:5px;padding:5px 9px;font:700 10px/1 Arial,sans-serif;letter-spacing:.08em;cursor:pointer;white-space:nowrap">${l}</button>`;
   const mvB=(d,g,dis)=>`<button type="button" data-focus-move="${d}" data-goal="${esc(g)}" ${dis?'disabled':''} title="Move ${d}" aria-label="Move goal ${d}" style="flex:0 0 18px;height:18px;padding:0;border:0;background:transparent;color:${dis?'#666':'#fff'};font-size:11px;line-height:1;cursor:${dis?'default':'pointer'}">${d==='up'?'▲':'▼'}</button>`;
   // Scott 22 Nov 2026: each pinned goal shows its notes and journal entries underneath.
   let allN=[];try{allN=JSON.parse(localStorage.getItem('ci_notes')||'[]');}catch(_){}
   const nk=t=>String(t||'').trim().toLowerCase();
   const entriesFor=g=>{const id=(pf.goalIds||{})[g];const m=allN.filter(n=>n&&typeof n.text==='string'&&n.text.trim()&&((id&&(String(n.goal)===id||String(n.task?.goalId)===id))||nk(n.goalTitle||n.task?.goalTitle)===nk(g))).sort((a,b)=>((a.cat==='note')-(b.cat==='note'))||((b.updatedAt||b.ts||0)-(a.updatedAt||a.ts||0)));
    if(!m.length)return '';
    const tag=n=>n.cat==='note'?['JOURNAL','#1e90ff']:['NOTE','#2e7d32'];
    return `<div style="margin:25px 0 0;display:flex;flex-direction:column;gap:25px">${m.slice(0,2).map(n=>{const[l,c]=tag(n);return `<div style="font-size:14px;line-height:1.45;color:inherit"><span style="display:inline-block;background:${c};color:#fff;border-radius:4px;padding:2px 6px;font:700 10px/1.3 Arial,sans-serif;letter-spacing:.06em;margin-right:6px;vertical-align:1px">${l}</span>${n.task?.taskText?`<span style="opacity:.7">${esc(n.task.taskText)}: </span>`:''}${esc(n.text.length>220?n.text.slice(0,220)+'…':n.text)}</div>`;}).join('')}${m.length>2?`<div style="opacity:.7;font-size:13px">${m.length-2} more on the TO DO page</div>`:''}</div>`;};
   const GSH=['#b8b8b8','#8f8f8f','#666666','#3d3d3d','#141414'];
   // Scott 23 Nov 2026 streamline: title (→ TO DO), last 2 notes/journal, move up/down. Everything else lives on TO DO.
   // Scott 23 Nov 2026: next 3 open to-dos per goal (notes/journal stay on the TO DO page).
   const todosFor=g=>{const t=(pf.goalTodos||{})[g]||[];if(!t.length)return '<div style="margin:12px 0 0;opacity:.7;font-size:14px">No open to-dos.</div>';return `<ul style="margin:12px 0 0;padding-left:7px;font-size:14px;line-height:calc(1.5em + 5px)">${t.slice(0,3).map(x=>`<li style="margin:0 0 8px;list-style:none;display:flex;align-items:flex-start;gap:10px"><input type="checkbox" data-focus-todo="${esc(x)}" data-goal="${esc(g)}" title="Tick this to-do off" style="appearance:none;-webkit-appearance:none;width:22px;height:22px;flex:0 0 22px;margin:0;border:2px solid currentColor;border-radius:50%;background:transparent;cursor:pointer;opacity:.75"><span>${esc((t=>t.charAt(0).toUpperCase()+t.slice(1))(String(x).toLowerCase()))}</span></li>`).join('')}</ul>`;};
   const goalRow=(g,i,a)=>`<div data-focus-goal-row="${esc(g)}" style="position:relative;display:flex;align-items:center;gap:10px;margin:0 0 ${i<a.length-1?20:0}px;background:#fff;color:#000;padding:16px 44px 16px 16px;border-radius:10px"><div style="min-width:0;flex:1"><div style="display:flex;align-items:center;gap:12px">${(pf.goalBadges||{})[g]||''}<button type="button" data-goal-act="open" data-goal="${esc(g)}" title="Open this goal" style="background:none;border:0;padding:0;text-align:left;cursor:pointer;color:inherit;font:inherit;font-weight:700;line-height:calc(1.5em + 5px);font-size:16px;text-decoration:underline;text-underline-offset:3px">${esc(g)}</button></div>${todosFor(g)}<div style="margin:14px 0 0">${(()=>{const n=((pf.goalTodos||{})[g]||[]).length-3;return n>0?`<button type="button" data-goal-act="open" data-goal="${esc(g)}" title="See all of this goal’s to-dos" style="background:#c62828;color:#fff;border:0;border-radius:6px;padding:7px 10px;font:700 11px/1.2 Arial,sans-serif;letter-spacing:.06em;cursor:pointer;white-space:nowrap">${n} MORE TO-DOS</button>`:'';})()}</div></div><span data-focus-drag="${esc(g)}" title="Drag to move this goal" aria-label="Drag to move this goal" style="position:absolute;right:10px;top:12px;cursor:grab;touch-action:none;padding:4px 8px;line-height:0"><svg width="18" height="26" viewBox="0 0 16 22" fill="#000" aria-hidden="true"><circle cx="4" cy="4" r="2"/><circle cx="12" cy="4" r="2"/><circle cx="4" cy="11" r="2"/><circle cx="12" cy="11" r="2"/><circle cx="4" cy="18" r="2"/><circle cx="12" cy="18" r="2"/></svg></span></div>`;
   const pinBody=(pn.goals.length||pn.skills.length||pn.words.length)?`${pn.goals.length?pn.goals.map(goalRow).join(''):''}`:'Nothing pinned yet. Pin up to 10 goals.';
   const pinBtn=`<button type="button" data-focus-edit style="background:#000;color:#fff;border:0;border-radius:6px;padding:7px 12px;font:700 11px/1 Arial,sans-serif;letter-spacing:.08em;cursor:pointer;white-space:nowrap">PIN A GOAL TO FOCUS LIST</button>`;
   // Scott 23 Nov 2026: SKILLS + MY WORDS live in their own box at the bottom of the Citadel.
   {let sw=rd.getElementById('ci-focus-sw');const has=false;   /* Scott 8 Dec 2026: SKILLS / MY WORDS box removed everywhere, Citadel included */
    if(!has)sw?.remove();else{if(!sw){sw=rd.createElement('section');sw.id='ci-focus-sw';sw.style.cssText='margin:16px 16px 50px;padding:18px 20px;background:#fff;border:2px solid #303030;border-radius:12px;color:#171717;font:400 15px/1.5 Arial,sans-serif;box-sizing:border-box';}
     sw.innerHTML=`${pn.skills.length?grp('SKILLS',pn.skills.map(k=>`<div>${esc(sk(k))}</div><button type="button" data-skill-open="${esc(k)}" style="background:none;border:0;padding:4px 0 10px;cursor:pointer;color:#1e5fae;font:700 13px/1.3 Arial,sans-serif;text-decoration:underline;text-underline-offset:3px">Open in the Cosmic Library →</button>`).join('')):''}${pn.words.length?grp('MY WORDS',pn.words.map(w=>`<div style="font-style:italic">“${esc(w)}”</div>`).join('')):''}`;
     if(!sw.__skillClick){sw.__skillClick=1;sw.addEventListener('click',e=>{const b=e.target.closest('[data-skill-open]');if(!b)return;playerAction='ent-card';frame.contentWindow.postMessage({type:'ci-lfm-select',action:'ent-card',entKey:b.dataset.skillOpen},location.origin);renderFeature('ent-card');try{window.scrollTo(0,0);}catch(_){}});}
     const sh=box.parentElement;if(sh&&sh.lastElementChild!==sw)sh.append(sw);}}
   box.querySelector('[data-focus-body]').outerHTML=`<div data-focus-body style="color:#171717">${pinBody}</div>`;
   box.querySelector('[data-card-habits]').style.position='relative';box.querySelector('[data-card-habits]').innerHTML=`<button type="button" data-focus-open="daily-habits" style="border:0;cursor:pointer;background:none;padding:0">${window.ciTiles('HABITS')}</button><div style="height:10px"></div>${habitTiles}<div data-habit-panel></div>${habitsEdit}`;
   {const mt=box.querySelector('[data-med-text]');if(mt){mt.innerHTML='';mt.style.display='none';}}/* Scott 8 Dec 2026: practice line moved into MY STATS (sidebar) */
   paintHabitPanel(box);
   // Scott 25 Nov 2026 (phones): the grey GOALS card fills the frame edge to edge, no border.
   if(!rd.getElementById('ci-focus-mobile-css')){const st=rd.createElement('style');st.id='ci-focus-mobile-css';st.textContent='html,body,.shell{background:#fff!important}#ci-my-focus iframe{width:1px!important;min-width:min(100%,720px)!important}#experienceFrame{width:1px!important;min-width:100%!important}html,body{overflow-x:hidden}@media (max-width:600px){#ci-my-focus{margin-left:0!important;margin-right:0!important}#ci-my-focus [data-card-goals],#ci-my-focus [data-card-habits]{border:0!important;border-radius:0!important;padding-left:12px!important;padding-right:12px!important}#ci-my-focus [data-focus-goal-row]{margin-bottom:12px!important}#ci-my-focus [data-focus-goal-row]:last-child{margin-bottom:0!important}}';rd.head.append(st);}
   box.style.opacity='1';
   // Scott 24 Nov 2026: MY FOCUS TODAY = where you stand + one line of encouragement.
   Promise.resolve(hd.ciFocusStats?.()).then(st=>{const el=box.querySelector('[data-stats-body]');if(!el||!st)return;
    const tile=(n,l)=>`<div style="flex:1 1 120px;background:#f4f1ec;border-radius:10px;padding:12px;text-align:center"><div style="font:800 16px/1.3 Arial,sans-serif;color:#000">${n}</div><div style="font:700 11px/1.3 Arial,sans-serif;letter-spacing:.08em;color:#555;margin-top:4px">${l}</div></div>`;
    el.style.color='#171717';el.innerHTML=window.ciRunthroughHTML(st);}).catch(()=>{});
   // Scott 23 Nov 2026: the meditation player lives under PRACTICE. Kept outside the refreshed body so playback isn't interrupted.
   if(!box.querySelector('#ci-focus-med')){const m=rd.createElement('div');m.id='ci-focus-med';m.style.cssText='margin:4px 0 0';m.innerHTML='<iframe loading="lazy" src="/players/master-player.html?preview=1&start=meditation" title="Meditation" allow="autoplay; fullscreen" style="width:100%;max-width:720px;height:560px;border:0;display:block;margin:0 auto;border-radius:8px"></iframe>';box.querySelector('[data-card-med]').append(m);
    // Show only the meditation player: hide the quote rotation, title and menus of the embedded page, and fit the height.
    const mf=m.querySelector('iframe');mf.addEventListener('load',()=>{try{const d=mf.contentDocument;const st=d.createElement('style');st.textContent='#capTitle,#siteMenuButton,#citadelNote,#citadelBottomNote,#lfmToolRotation,#lfmBack,#lfmMenu,#standaloneSiteMenu,#homeView,#directoryView{display:none!important}html,body{background:transparent!important;margin:0!important}';d.head.append(st);
     const fit=()=>{try{const h=Math.max(d.getElementById('experienceView')?.scrollHeight||0,d.documentElement.scrollHeight,d.body.scrollHeight);const cur=parseFloat(mf.style.height)||0;if(h>100&&Math.abs(h-cur)>=4)mf.style.height=h+'px';}catch(_){}};fit();/* Scott 9 Dec 2026: keep fitting so the Relaxation / Guidance / Time buttons are never cut off */setInterval(fit,800);try{new ResizeObserver(fit).observe(d.body);}catch(_){}}catch(_){}});}
   // Scott 23 Nov 2026: Gratitude and Visualize players live on the Citadel too (kept outside the refreshed body).
   const TAGS='display:table;background:#000;color:#fff;border-radius:6px;padding:7px 12px;font:700 11px/1 Arial,sans-serif;letter-spacing:.08em;margin:0 0 12px';
   if(!box.querySelector('#ci-focus-grat')){const g=rd.createElement('div');g.id='ci-focus-grat';g.style.cssText='';g.innerHTML=`<button type="button" data-focus-open="new-gratitude" style="border:0;cursor:pointer;background:none;padding:0;margin:0 0 12px">${window.ciTiles('GRATITUDE')}</button><iframe loading="lazy" src="/standalone/gratitude-v2/index.html?module=gratitude-v2" title="Gratitude" allow="autoplay; fullscreen" style="width:100%;max-width:720px;height:640px;border:0;display:block;margin:0 auto;border-radius:8px"></iframe>`;box.querySelector('[data-card-grat]').append(g);}
   let vz=box.querySelector('#ci-focus-viz');
   if(!vz&&box.querySelector('[data-card-viz]')){vz=rd.createElement('div');vz.id='ci-focus-viz';vz.style.cssText='';box.querySelector('[data-card-viz]').append(vz);
    vz.innerHTML=`<button type="button" data-focus-open="super-viz" style="border:0;cursor:pointer;background:none;padding:0;margin:0 0 12px">${window.ciTiles('VISUALIZE')}</button><iframe data-viz-frame loading="lazy" title="Visualize" allow="autoplay; fullscreen" style="width:100%;max-width:720px;height:640px;border:0;display:block;margin:0 auto;border-radius:8px"></iframe>
     <div style="max-width:720px;margin:14px auto 0"><div style="display:flex;gap:8px;margin:0 0 10px"><button type="button" data-viz-kind="goal" style="flex:1;border:0;border-radius:6px;padding:10px;font:800 12px/1 Arial,sans-serif;letter-spacing:.08em;cursor:pointer">GOAL</button><button type="button" data-viz-kind="aff" style="flex:1;border:0;border-radius:6px;padding:10px;font:800 12px/1 Arial,sans-serif;letter-spacing:.08em;cursor:pointer">AFFIRMATION</button></div>
     <select data-viz-pick aria-label="What to visualize" style="width:100%;padding:10px;border:1px solid #999;border-radius:6px;font:400 15px/1.3 Arial,sans-serif;text-transform:uppercase"></select></div>`;
    const fr=vz.querySelector('[data-viz-frame]'),sel=vz.querySelector('[data-viz-pick]');
    const load=t=>{if(t)fr.src='/players/3min-viz.html?autoplay=0&v=20261124&g='+encodeURIComponent(t);};
    const fill=kind=>{vz.dataset.kind=kind;vz.querySelectorAll('[data-viz-kind]').forEach(b=>{const on=b.dataset.vizKind===kind;b.style.background=on?'#000':'#e6e6e6';b.style.color=on?'#fff':'#000';});
     const P=box.__pf||{},list=kind==='goal'?(P.options?.goals||[]):(P.options?.skills||[]).map(x=>x.title).filter(Boolean);
     sel.innerHTML=list.map(t=>`<option value="${esc(t)}">${esc(t)}</option>`).join('')||'<option value="">Nothing to choose yet</option>';load(sel.value);};
    vz.querySelectorAll('[data-viz-kind]').forEach(b=>b.onclick=()=>fill(b.dataset.vizKind));
    sel.onchange=()=>load(sel.value);fill('goal');}
   // Scott 25 Nov 2026: each player box is only as tall as the player shows right now — it grows when its
   // controls open and shrinks back when they close (no big empty box).
   if(!box.__fitPlayers){box.__fitPlayers=setInterval(()=>{[['#ci-focus-med','meditation'],['#ci-focus-grat','gratitude']].forEach(([q,type])=>{const hook=d=>{if(!d||d.__ciPlayHook)return;d.__ciPlayHook=1;const fire=()=>{try{Promise.resolve(headerNoteFrame.contentWindow.ciLogPractice?.(type)).then(ok=>{if(ok){_statsAt=0;_focusAt=0;}});}catch(_){}};d.addEventListener('play',fire,true);d.addEventListener('click',e=>{const el=e.target.closest?.('button,[role=button],a,svg,div');for(let x=e.target,i=0;x&&i<4;x=x.parentElement,i++){const id=((x.id||'')+' '+(typeof x.className==='string'?x.className:'')+' '+(x.getAttribute?.('aria-label')||'')+' '+(x.getAttribute?.('title')||'')).toLowerCase();if(/play|^start |\bstart (meditation|gratitude|session)/.test(id)){fire();return;}}},true);};const walk=d=>{if(!d)return;hook(d);d.querySelectorAll('iframe').forEach(f=>{try{walk(f.contentDocument);}catch(_){}});};box.querySelectorAll(q+' iframe').forEach(f=>{try{walk(f.contentDocument);}catch(_){}});});box.querySelectorAll('#ci-focus-med iframe,#ci-focus-grat iframe,[data-viz-frame]').forEach(f=>{try{const d=f.contentDocument;if(!d?.body)return;let b=0;[...d.body.children].forEach(e=>{const cs=getComputedStyle(e);if(cs.position==='fixed'||cs.display==='none'||e.tagName==='SCRIPT')return;b=Math.max(b,e.getBoundingClientRect().bottom+(d.defaultView.scrollY||0));});if(b>120){const n=Math.ceil(b)+4,o=parseFloat(f.style.height)||0;if(Math.abs(n-o)>12)f.style.height=n+'px';} /* Scott 27 Nov 2026: ignore small changes (stops page jumping) */}catch(_){}});},700);}
  }).catch(()=>{}).finally(()=>{_focusBusy=false;});
 }
 function paintHabitPanel(box){
  const slot=box.querySelector('[data-habit-panel]');if(!slot)return;const cat=box.dataset.habitCat||'';
  box.querySelectorAll('[data-habit-pick]').forEach(b=>{b.style.outline=b.dataset.habitPick===cat?'3px solid #000':'';});
  if(!cat){slot.innerHTML='';return;}
  let list=[];try{list=headerNoteFrame.contentWindow.ciHabitsFor?.(cat)||[];}catch(_){}
  const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  // Same colours as the Habits page cards (shared/habit-mindset.css).
  const C={MORNING:['#367ca3','#e1ecf1','MORNING'],DAY:['#967000','#f3edd9','AFTERNOON'],EVENING:['#b6511b','#f4e5dd','EVENING'],NIGHT:['#3d2f6b','#e6e2f0','NIGHT'],BEDTIME:['#101b35','#e2e4ea','BEFORE SLEEP']}[cat]||['#3b3b3b','#f2f2f2',cat];
  const dn=list.filter(h=>h.done).length;
  /* Scott 29 Nov 2026: no tinted panel; Citadel-style round ticks in the time-of-day colour. */
  slot.innerHTML=`<div style="margin:14px 0 0"><div style="display:flex;justify-content:space-between;align-items:center;background:${C[0]};color:#fff;border-radius:8px;padding:12px 16px;font:800 15px/1 Arial,sans-serif;letter-spacing:.1em"><span>${C[2]}</span><span style="display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#000;font-size:12px;letter-spacing:0">${dn}/${list.length}</span></div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px 16px;margin:14px 0 0">${list.length?list.map(h=>`<div role="button" data-habit-tick="${esc(h.id)}" style="display:flex;align-items:center;gap:12px;cursor:pointer;font:700 14px/1.3 Arial,sans-serif;color:#222;${h.done?'opacity:.55;text-decoration:line-through':''}"><span style="flex:0 0 22px;width:22px;height:22px;box-sizing:border-box;border-radius:50%;border:2px solid ${C[0]};background:${h.done?C[0]:'transparent'};display:grid;place-items:center;color:#fff;font:700 13px/1 Arial,sans-serif">${h.done?'✓':''}</span><span>${esc(h.name).toUpperCase()}</span></div>`).join(''):'<div style="color:#555">No habits in this part of the day yet.</div>'}</div></div>`;
 }
 // ── MY STUDY (Scott 24 Nov 2026): saved videos/articles per goal, outside the to-do list ──
 window.ciOpenStudy=async function(focusGoal){
  const hd=headerNoteFrame.contentWindow,S=hd&&hd.ciStudy;
  const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let ov=document.getElementById('ci-study');
  if(!ov){ov=document.createElement('div');ov.id='ci-study';ov.style.cssText='position:fixed;inset:0;z-index:2147483000;background:#f2ede6;overflow:auto;-webkit-overflow-scrolling:touch;font:400 16px/1.5 Arial,sans-serif;color:#171717';document.body.append(ov);}
  ov.style.display='block';
  const BTN='border:0;border-radius:6px;padding:9px 12px;font:800 12px/1.2 Arial,sans-serif;letter-spacing:.06em;cursor:pointer';
  const ICON={video:'▶',site:'🌐',article:'📄',podcast:'🎧'};
  let st={items:[]},sugg={};
  async function paint(){
   if(!S){ov.innerHTML='<div style="padding:40px;text-align:center">Loading… try again in a moment.</div>';return;}
   try{st=await S.read();}catch(e){ov.innerHTML='<div style="padding:40px">Could not load My Study.</div>';return;}
   let gs=[];try{gs=await S.goals();}catch(_){}
   const row=(x)=>`<div style="display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid #e6e6e6;${x.done?'opacity:.55':''}">
     ${x.thumbnail?`<img src="${esc(x.thumbnail)}" alt="" style="width:96px;height:54px;object-fit:cover;border-radius:6px;flex-shrink:0">`:`<span style="width:96px;text-align:center;font-size:28px;flex-shrink:0">${ICON[x.type]||'🔗'}</span>`}
     <div style="flex:1;min-width:0"><div style="font-weight:700;font-size:17px;line-height:1.35">${esc(x.title)}</div><div style="font-size:14px;color:#666">${esc(x.subtitle||x.type||'')}</div></div>
     <div style="display:flex;flex-direction:column;gap:6px;flex-shrink:0">
      <a href="${esc(x.url)}" target="_blank" rel="noopener" style="${BTN};background:#000;color:#fff;text-decoration:none;text-align:center">${x.type==='video'?'WATCH':x.type==='podcast'?'LISTEN':'READ'}</a>
      <button type="button" data-st-done="${esc(x.id)}" style="${BTN};background:${x.done?'#fff':'#2e7d32'};color:${x.done?'#2e7d32':'#fff'};${x.done?'border:2px solid #2e7d32':''}">${x.done?'↺ UNDO':'✓ DONE'}</button>
      <button type="button" data-st-del="${esc(x.id)}" style="${BTN};background:#fff;color:#8b1a1a;border:2px solid #8b1a1a">✕ REMOVE</button>
     </div></div>`;
   const sec=g=>{const mine=st.items.filter(x=>x.goalId===g.id||(!x.goalId&&x.goal===g.title)),open=mine.filter(x=>!x.done),done=mine.filter(x=>x.done),sg=sugg[g.title];
    return `<section data-st-goal="${esc(g.title)}" style="background:#fff;border:2px solid #303030;border-radius:12px;padding:18px 20px;margin:0 0 18px">
     <div style="display:flex;align-items:center;gap:12px;justify-content:space-between;flex-wrap:wrap"><div style="display:flex;align-items:center;gap:12px;min-width:0;flex:1"><span style="display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#000;color:#fff;font-weight:800;flex-shrink:0">${g.n}</span><b style="font-size:17px;text-transform:uppercase">${esc(g.title)}</b></div>
     <button type="button" data-st-find="${esc(g.title)}" style="${BTN};background:#1e90ff;color:#fff">${sg==='loading'?'FINDING…':'✦ FIND MORE'}</button></div>
     ${open.length?open.map(row).join(''):'<div style="padding:12px 0 0;color:#777">Nothing saved yet — tap ✦ FIND MORE.</div>'}
     ${Array.isArray(sg)&&sg.length?`<div style="margin:14px 0 0;padding:12px;background:#eef5fb;border-radius:10px"><b style="font-size:13px;letter-spacing:.08em">SUGGESTIONS — SAVE THE ONES YOU WANT</b>${sg.map((r,k)=>`<div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid #d8e6f2">${r.thumbnail?`<img src="${esc(r.thumbnail)}" alt="" style="width:80px;height:45px;object-fit:cover;border-radius:6px;flex-shrink:0">`:`<span style="width:80px;text-align:center;font-size:24px;flex-shrink:0">${ICON[r.type]||'🔗'}</span>`}<div style="flex:1;min-width:0"><div style="font-weight:700">${esc(r.title)}</div><div style="font-size:13px;color:#666">${esc(r.subtitle||r.type||'')}</div></div><div style="display:flex;flex-direction:column;gap:6px;flex-shrink:0"><a href="${esc(r.url)}" target="_blank" rel="noopener" style="${BTN};background:#1e90ff;color:#fff;text-decoration:none;text-align:center">${r.type==='video'?'WATCH':r.type==='podcast'?'LISTEN':'READ'}</a>${st.items.some(x=>x.url===r.url)?'<span style="font:800 12px Arial;color:#2e7d32">✓ SAVED</span>':`<button type="button" data-st-save="${esc(g.title)}" data-st-k="${k}" style="${BTN};background:#000;color:#fff">+ SAVE</button>`}</div></div>`).join('')}</div>`:''}
     ${done.length?`<details style="margin:10px 0 0"><summary style="cursor:pointer;font-weight:700;color:#555">Done (${done.length})</summary>${done.map(row).join('')}</details>`:''}
    </section>`;};
   ov.innerHTML=`<div style="max-width:860px;margin:0 auto;padding:18px 16px 60px">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 16px"><b style="font-size:24px;letter-spacing:.1em">📚 MY STUDY</b><button type="button" data-st-close style="${BTN};background:#000;color:#fff">✕ CLOSE</button></div>
    ${st.signedIn?(gs.length?gs.map(sec).join(''):'<div>No goals yet.</div>'):'<div style="padding:20px;background:#fff;border-radius:12px">Sign in to see My Study.</div>'}</div>`;
   if(focusGoal){const el=[...ov.querySelectorAll('[data-st-goal]')].find(e=>e.dataset.stGoal===focusGoal);if(el)el.scrollIntoView({block:'start'});focusGoal='';}
  }
  async function onClick(e){
   const b=e.target.closest('button');if(!b)return;
   if(b.hasAttribute('data-st-close')){ov.style.display='none';return;}
   const S2=headerNoteFrame.contentWindow.ciStudy;
   try{
    if(b.dataset.stDone){const x=st.items.find(i=>i.id===b.dataset.stDone);await S2.update(b.dataset.stDone,{done:!x?.done});}
    else if(b.dataset.stDel){await S2.remove(b.dataset.stDel);}
    else if(b.dataset.stFind){const g=b.dataset.stFind;sugg[g]='loading';await paint();try{sugg[g]=await S2.find(g);}catch(_){sugg[g]=[];alert('Could not reach the source finder — try again.');}}
    else if(b.dataset.stSave){const g=b.dataset.stSave,r=(sugg[g]||[])[+b.dataset.stK];if(r)await S2.save(g,r);}
    else return;
   }catch(_){alert('Could not save. Are you signed in?');}
   const y=ov.scrollTop;await paint();ov.scrollTop=y;
  }
  if(ov.__h)ov.removeEventListener('click',ov.__h);ov.__h=onClick;ov.addEventListener('click',onClick);await paint();
 };
 // Scott 24 Nov 2026: the MY FOCUS TODAY stats card also sits on Visualize, Meditation, Habits and Gratitude.
 let _statsAt=0;
 function ensureStatsCard(){
  let rd;try{rd=document.getElementById('ci-review-frame')?.contentDocument;}catch(_){return;}
  if(!rd?.body)return;
  const PAGES=['super-viz','visualization','meditation','new-gratitude','gratitude'];/* Scott 14 Dec 2026: not on Habits */
  let el=rd.getElementById('ci-stats-card');
  /* Scott 2 Jan 2027: on Visualize the DAILY RUNTHROUGH card is replaced by sections — 1st: MY GOALS (numbered, coloured circles; tap = visualize that goal). */
  {rd.getElementById('ci-viz-sections')?.remove();/* Scott 2 Jan 2027: sections now sit in the page itself, above the player, across its full width */
   let vg=document.getElementById('ci-viz-sections');
   if(current!=='super-viz'&&current!=='visualization'){vg?.remove();}
   else{el?.remove();el=null;const cols=document.querySelector('.member-player-columns');if(!cols)return;
    if(!vg){vg=document.createElement('section');vg.id='ci-viz-sections';vg.style.cssText='margin:16px 0 18px;box-sizing:border-box;color:#171717;font:400 15px/1.5 Arial,sans-serif';}
    if(cols.previousElementSibling!==vg)cols.before(vg);
    {const cr=cols.getBoundingClientRect(),pr=vg.parentElement.getBoundingClientRect(),pl=parseFloat(getComputedStyle(vg.parentElement).paddingLeft)||0,ml=Math.round(cr.left-pr.left-pl)+'px',wd=Math.round(cr.width)+'px';if(vg.style.width!==wd||vg.style.marginLeft!==ml){vg.style.marginLeft=ml;vg.style.width=wd;}}
    if(!vg.__wired){vg.__wired=1;
     /* Scott 2 Jan 2027: ↻ MATCH TO GOAL — AI rewrites that goal's affirmations + beliefs to fit its current title (other mindset parts kept) */
     vg.addEventListener('click',async e=>{const rb=e.target.closest('[data-vg-remake]');if(!rb)return;e.stopPropagation();const d=window.__ciVizData||[];const g=d.find(x=>String(x.id)===rb.dataset.vgRemake);if(!g||window.__ciMindBusy)return;
      const hw=headerNoteFrame.contentWindow;if(!hw||typeof hw.ciApiJson!=='function'){alert('Please sign in, then try again.');return;}
      window.__ciMindBusy=g.id;vg.__h='';
      try{const system='You are a warm, positive personal-development coach. Respond ONLY with valid JSON, no other text: {"affirmations":["..."],"beliefs":["..."]}';
       const user='Write 6 affirmations and 5 beliefs for this exact goal: "'+g.title+'". First person, present tense, positive, specific to this goal only (nothing about other topics). One short sentence each.';
       const r=await hw.ciApiJson('claude',{system,user,maxTokens:700});const j=JSON.parse(String(r&&r.text||'').replace(/```json|```/g,'').trim());
       if(!Array.isArray(j.affirmations)||!Array.isArray(j.beliefs))throw new Error('bad');
       let m=g.mindset;if(typeof m==='string'){try{m=JSON.parse(m);}catch(_){m={};}}m=Object.assign({},m||{},{affirmations:j.affirmations.slice(0,8),beliefs:j.beliefs.slice(0,8)});
       const ok=await window.ciSupaFetch('/rest/v1/intentions?id=eq.'+encodeURIComponent(g.id),{method:'PATCH',body:{mindset:m}});
       g.mindset=m;if(ok===null)alert('Written, but could not save. Are you signed in?');
      }catch(_){alert('Could not write new ones right now — please try again.');}
      window.__ciMindBusy=null;vg.__h='';});
     /* Scott 2 Jan 2027: tapping a goal loads it into the SUPER VIZ player below (its vision-board images on), no page change */
     vg.addEventListener('click',e=>{if(e.target.closest('[data-vg-remake]'))return;const g=e.target.closest('[data-vg-goal]');if(!g)return;const d=window.__ciVizData||[];const i=d.findIndex(x=>x.title===g.dataset.vgGoal);
      let info=null;try{info=headerNoteFrame.contentWindow.ciGoalDvbImages?.(i);}catch(_){}
      let imgs=(info&&info.images)||[];if(!imgs.length&&d[i]&&/^https:\/\//.test(d[i].image_url||''))imgs=[d[i].image_url];/* fallback: the goal's saved picture */
      try{localStorage.setItem('ci_dvb_images',JSON.stringify(imgs));localStorage.setItem('ci_dvb_title',g.dataset.vgGoal);sessionStorage.setItem('ci-super-viz-board',imgs.length?'on':'off');}catch(_){}
      window.__ciVizSel=g.dataset.vgGoal;vg.__h='';
      /* the player reads the goal's board when it loads — reload it, then bring the player into view */
      const rf=document.getElementById('ci-review-frame');
      rf.addEventListener('load',()=>{setTimeout(()=>{try{const st=rf.contentDocument.getElementById('stage');const y=rf.getBoundingClientRect().top+scrollY+(st?st.getBoundingClientRect().top:0)-20;scrollTo({top:y,behavior:'smooth'});}catch(_){}},1500);},{once:true});
      try{rf.contentWindow.location.reload();}catch(_){}
      window.__ciVizSelImgs=imgs.length;});}
    if((!window.__ciVizData||Date.now()-(window.__ciVizAt||0)>60000)&&!window.__ciVizBusy&&typeof window.ciSupaFetch==='function'){window.__ciVizBusy=1;window.ciSupaFetch('/rest/v1/intentions?select=id,title,position,mindset,words,image_url&order=position.asc').then(d=>{if(Array.isArray(d)){window.__ciVizData=d;window.__ciVizAt=Date.now();}}).catch(()=>{}).finally(()=>{window.__ciVizBusy=0;});}
    const GC=[['#E84040','#fff'],['#E86030','#fff'],['#E88020','#fff'],['#E8A828','#1C2230'],['#E8C830','#1C2230'],['#A8C830','#1C2230'],['#48B860','#fff'],['#38A888','#fff'],['#2898A8','#fff'],['#7888A8','#fff'],['#3878A8','#fff']];
    const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    const data=window.__ciVizData;
    const rows=!data?'<div style="color:#777">Loading…</div>':!data.length?'<div style="color:#777">No goals yet.</div>':data.map((g,i)=>{const c=GC[i%GC.length];const sel=window.__ciVizSel===g.title;return '<button type="button" data-vg-goal="'+esc(g.title)+'" title="Play this goal in the visualization player below" aria-pressed="'+sel+'" style="display:flex;align-items:center;gap:16px;width:100%;background:'+(sel?'#fff':'none')+';border:0;border-radius:10px;padding:12px '+(sel?'10px':'0')+';margin:0;text-align:left;cursor:pointer;color:#171717;font:700 17px/1.4 Arial,sans-serif"><span style="flex:0 0 36px;width:36px;height:36px;border-radius:50%;background:'+c[0]+';color:'+c[1]+';-webkit-text-fill-color:'+c[1]+';display:inline-flex;align-items:center;justify-content:center;font:800 17px/1 Arial,sans-serif">'+(i+1)+'</span><span>'+esc(g.title)+(sel?'<span style="display:block;font:800 11px/1.3 Arial,sans-serif;letter-spacing:.08em;color:#2e7d32;margin-top:4px">▶ IN THE PLAYER BELOW'+(window.__ciVizSelImgs?'':' · NO GOAL IMAGES YET')+'</span>':'')+'</span></button>';}).join('');
    /* 2nd + 3rd: MY AFFIRMATIONS and MY BELIEFS — from each goal (mindset / words) plus the general ones, grouped under each goal's number circle */
    const pj=x=>{if(x&&typeof x==='string'){try{return JSON.parse(x);}catch(_){return null;}}return x;};
    let pb={};try{pb=JSON.parse(localStorage.getItem('ci_pegboard')||'{}')||{};}catch(_){}
    const listFor=(g,k)=>{const out=[];const add=t=>{t=String(t||'').trim();if(t&&!out.includes(t))out.push(t);};const m=pj(g.mindset)||{},w=pj(g.words)||{};
     if(Array.isArray(m[k]))m[k].forEach(x=>add(typeof x==='string'?x:(x&&(x.title||x.body))));if(typeof w[k]==='string')w[k].split('\n').forEach(add);return out;};
    const sect=(title,k,empty)=>{if(!data)return '';const groups=data.map((g,i)=>({g,i,items:listFor(g,k)})).filter(x=>x.items.length);
     const gen=String(pb['pb-'+k]||'').split('\n').map(t=>t.trim()).filter(Boolean);
     let inner=groups.map(({g,i,items})=>{const c=GC[i%GC.length];const busy=window.__ciMindBusy===g.id;return '<div style="margin:14px 0 0"><div style="display:flex;align-items:center;gap:10px;font:700 13px/1.35 Arial,sans-serif;color:#555"><span style="flex:0 0 24px;width:24px;height:24px;border-radius:50%;background:'+c[0]+';color:'+c[1]+';-webkit-text-fill-color:'+c[1]+';display:inline-flex;align-items:center;justify-content:center;font:800 12px/1 Arial,sans-serif">'+(i+1)+'</span><span style="flex:1">'+esc(g.title)+'</span><button type="button" data-vg-remake="'+esc(String(g.id))+'" '+(busy?'disabled':'')+' title="Write new affirmations and beliefs that fit this goal" style="flex:none;background:#111;color:#fff;-webkit-text-fill-color:#fff;border:0;border-radius:999px;padding:6px 11px;font:800 10.5px/1 Arial,sans-serif;letter-spacing:.06em;cursor:pointer;white-space:nowrap">'+(busy?'WRITING…':'↻ MATCH TO GOAL')+'</button></div><ul style="margin:8px 0 0 34px;padding:0 0 0 18px">'+items.map(t=>'<li style="margin:0 0 6px;font:400 16px/1.45 Arial,sans-serif;color:#171717">'+esc(t)+'</li>').join('')+'</ul></div>';}).join('');
     if(gen.length)inner+='<div style="margin:14px 0 0"><div style="font:700 13px/1.35 Arial,sans-serif;color:#555">All my goals</div><ul style="margin:8px 0 0 34px;padding:0 0 0 18px">'+gen.map(t=>'<li style="margin:0 0 6px;font:400 16px/1.45 Arial,sans-serif;color:#171717">'+esc(t)+'</li>').join('')+'</ul></div>';
     if(!inner)inner='<div style="color:#777;margin-top:10px">'+empty+'</div>';
     return '<div style="background:#ececec;border-radius:12px;padding:18px 20px;margin:0 0 18px">'+window.ciTiles(title)+inner+'</div>';};
    const h='<div style="background:#ececec;border-radius:12px;padding:18px 20px;margin:0 0 18px">'+window.ciTiles('MY GOALS')+'<div style="margin-top:10px">'+rows+'</div></div>'
     +sect('MY AFFIRMATIONS','affirmations','No affirmations yet — add them to a goal on its Visualize page.')
     +sect('MY BELIEFS','beliefs','No beliefs yet — add them to a goal on its Visualize page.');
    if(vg.__h!==h){vg.innerHTML=h;vg.__h=h;}
    return;}}
  if(!PAGES.includes(current)){el?.remove();return;}
  const shell=rd.querySelector('.shell');if(!shell)return;
  if(!el){el=rd.createElement('section');el.id='ci-stats-card';el.style.cssText='margin:16px 16px 18px;padding:18px 20px;background:#fff;border:2px solid #303030;border-radius:12px;color:#171717;font:400 15px/1.5 Arial,sans-serif;box-sizing:border-box';
   el.innerHTML=''+window.ciTiles('DAILY RUNTHROUGH')+'<div data-stats-body style="color:#777;margin-top:8px">Loading…</div>';shell.prepend(el);_statsAt=0;}
  if(Date.now()-_statsAt<60000)return;_statsAt=Date.now();
  const hd=headerNoteFrame.contentWindow;
  Promise.resolve(hd&&hd.ciFocusStats&&hd.ciFocusStats()).then(st=>{const b=el.querySelector('[data-stats-body]');if(!b||!st)return;
   const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
   const tile=(n,l)=>`<div style="flex:1 1 120px;background:#f4f1ec;border-radius:10px;padding:12px;text-align:center"><div style="font:800 16px/1.3 Arial,sans-serif;color:#000">${n}</div><div style="font:700 11px/1.3 Arial,sans-serif;letter-spacing:.08em;color:#555;margin-top:4px">${l}</div></div>`;
   b.style.color='#171717';b.innerHTML=window.ciRunthroughHTML(st);}).catch(()=>{_statsAt=0;});
 }
 setInterval(()=>{try{const docs=[headerNoteFrame.contentDocument,document.getElementById('ci-review-frame')?.contentDocument];let ex;try{ex=document.getElementById('ci-review-frame').contentDocument.getElementById('experienceFrame')?.contentDocument;}catch(_){}docs.push(ex);
   docs.forEach(d=>{if(!d?.documentElement)return;d.documentElement.classList.toggle('ci-on-citadel',current==='home');if(!d.getElementById('ci-citadel-welcome-css')){const st=d.createElement('style');st.id='ci-citadel-welcome-css';st.textContent='html.ci-on-citadel body .ci-admin-page-box.ci-page-welcome.ci-page-welcome.ci-page-welcome,html.ci-on-citadel body .ci-page-welcome.ci-page-welcome.ci-page-welcome{border:0!important;box-shadow:none!important}';(d.head||d.documentElement).append(st);}
    d.querySelectorAll('.ci-page-welcome,[data-ci-welcome-hd],.ci-admin-page-box').forEach(el=>{if(current==='home'){el.style.setProperty('border','0','important');el.style.setProperty('box-shadow','none','important');el.style.setProperty('margin-top','-10px','important');el.style.setProperty('padding-top','0','important');}else{['border','box-shadow','margin-top','padding-top'].forEach(k=>el.style.removeProperty(k));}});});}catch(_){}   // Scott 24 Nov 2026: no border on the Citadel admin message
 /* Scott 8 Dec 2026: no thin grey border round the Citadel header card. */
 document.documentElement.classList.toggle('ci-on-citadel',current==='home');if(!document.getElementById('ci-citadel-hdr-css')){const st=document.createElement('style');st.id='ci-citadel-hdr-css';st.textContent='html.ci-on-citadel .orientation{border:0!important}html.ci-on-citadel #feature-title,html.ci-on-citadel #feature-title .ci-title-tile{font-size:clamp(20px,5.4vw,40px)!important}html.ci-on-citadel #feature-title .ci-title-tile{padding:0 6px!important;border-radius:4px!important}html.ci-on-citadel #feature-title .ci-title-word{gap:4px!important}/* Scott 2 Jan 2027: CITADEL 100% bigger (20→40px) */';/* Scott 8 Dec 2026: CITADEL title = TO DO LIST title size (20px) */document.head.append(st);}
 /* Scott 8 Dec 2026: on the Citadel, welcome text + quote image line up with the CITADEL title's left edge. */
 try{const fd=headerNoteFrame.contentDocument,m=fd&&fd.querySelector('[data-citadel-header-mount]');if(m){const els=fd.querySelectorAll('.ci-page-welcome,.ci-page-welcome .ci-admin-page-box-content');
  if(current==='home'){const t=document.getElementById('feature-title'),tt=t&&(t.firstElementChild||t);if(tt){const off=Math.max(0,Math.round(tt.getBoundingClientRect().left-headerNoteFrame.getBoundingClientRect().left));m.style.setProperty('padding-left',off+'px','important');els.forEach(e=>{e.style.setProperty('padding-left','0','important');e.style.setProperty('margin-left','0','important');});}}
  else{m.style.removeProperty('padding-left');els.forEach(e=>{e.style.removeProperty('padding-left');e.style.removeProperty('margin-left');});}}}catch(_){}
 /* Scott 8 Dec 2026: MY OPTIONS on the Citadel (right column, under the menu) — Perfect Day / AI / Stats on-off.
    Saved on this device (localStorage ci_opt_*). Perfect Day off hides only THE PERFECT DAY paragraph; Stats off hides PROGRESS REPORT;
    AI off blocks every AI request (shared/api.js). */
 try{const LSg=k=>{try{return localStorage.getItem(k)}catch(_){return null}},LSs=(k,v)=>{try{localStorage.setItem(k,v)}catch(_){}};
  const OPTS=[['ci_opt_perfectday','PERFECT DAY'],['ci_opt_visionboard','VISION BOARD'],['ci_opt_weeklyreview','WEEKLY REVIEW'],['ci_opt_stats','STATS']];try{localStorage.removeItem('ci_ai_off')}catch(_){}/* Scott 8 Dec 2026: AI switch removed from MY OPTIONS — clear any old OFF so AI isn't stuck off */
  const isOn=k=>k==='ci_ai_off'?LSg(k)!=='1':k==='ci_opt_blobtitles'?LSg(k)==='1':LSg(k)!=='0';
  const rd=document.getElementById('ci-review-frame')?.contentDocument;
  if(rd){rd.querySelectorAll('[data-pd-text]').forEach(x=>x.style.display=(current==='home'&&!isOn('ci_opt_perfectday'))?'none':'');{const off=current==='home'&&!isOn('ci_opt_perfectday');rd.querySelectorAll('[data-pd-badge]').forEach(x=>{x.style.marginTop=off?'-28px':'';x.style.pointerEvents='none';x.lastElementChild&&(x.lastElementChild.style.pointerEvents='auto');});}
   const us=rd.getElementById('ci-my-usage');if(us)us.style.display=current==='home'?'none':'';/* Scott 8 Dec 2026: PROGRESS REPORT removed from the Citadel */}
  const menuBtn=document.getElementById('review-menu-trigger');
  let ob=document.getElementById('ci-my-options');
  if(current!=='home'){if(ob)ob.style.display='none';}
  else{
   if(!ob&&menuBtn){ob=document.createElement('div');ob.id='ci-my-options';
    ob.style.cssText='margin:18px auto 0;display:flex;flex-direction:column;text-align:center;gap:10px;width:170px;font:700 12px/1.2 Arial,sans-serif;color:#171717;letter-spacing:.06em';
    ob.addEventListener('click',e=>{const b=e.target.closest('[data-opt]');if(!b)return;const k=b.dataset.opt,on=isOn(k);
     if(k==='ci_ai_off')LSs(k,on?'1':'0');else LSs(k,on?'0':'1');paintOpts();if(k==='ci_opt_blobtitles')setTimeout(()=>location.reload(),250);});
    menuBtn.after(ob);}
   if(ob){ob.style.display='flex';paintOpts();}
  }
  function paintOpts(){const o=document.getElementById('ci-my-options');if(!o)return;
   const h='<div style="font:900 13px/1.2 Arial,sans-serif;letter-spacing:.12em;margin:0 0 2px">MY OPTIONS</div>'+OPTS.filter(([k])=>k!=='ci_opt_stats').map(([k,l])=>{const on=isOn(k);
    return '<div style="text-align:center"><button type="button" data-opt="'+k+'" aria-pressed="'+on+'" style="display:inline-flex;align-items:center;justify-content:space-between;width:100%;max-width:170px;box-sizing:border-box;gap:8px;background:#111;color:#fff;border:0;border-radius:999px;padding:6px 7px 6px 12px;cursor:pointer;white-space:nowrap;font:900 10.5px/1.2 Arial,sans-serif;letter-spacing:.08em">'+l+'<span aria-hidden="true" style="flex:none;position:relative;width:32px;height:18px;border-radius:999px;background:'+(on?'#2e7d32':'#c62828')+';transition:background .2s"><span style="position:absolute;top:2px;left:'+(on?'16px':'2px')+';width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.35);transition:left .2s"></span></span></button></div>';}).join('');/* Scott 13 Dec 2026: PERFECT DAY matches the black MY STATS button */
   if(!o.querySelector('[data-opts-list]')){o.innerHTML='<div data-opts-list style="display:flex;flex-direction:column;gap:10px"></div><div data-my-stats-btn style="text-align:center;margin:8px 0 0"></div><div data-my-stats></div>';o.__h='';o.__sh='';}
   {const L=o.querySelector('[data-opts-list]');if(o.__h!==h){L.innerHTML=h;o.__h=h;}}
   /* Scott 13 Dec 2026: STATS switch box removed — the ON/OFF pill sits inside the black MY STATS button (right side) */
   {const sb=o.querySelector('[data-my-stats-btn]'),on=isOn('ci_opt_stats'),bh='<button type="button" data-opt="ci_opt_stats" aria-pressed="'+on+'" aria-label="My stats: '+(on?'on':'off')+'" style="display:inline-flex;align-items:center;justify-content:space-between;width:100%;max-width:170px;box-sizing:border-box;gap:8px;background:#111;color:#fff;border:0;border-radius:999px;padding:6px 7px 6px 12px;cursor:pointer;white-space:nowrap;font:900 10.5px/1.2 Arial,sans-serif;letter-spacing:.08em">MY STATS<span aria-hidden="true" style="flex:none;position:relative;width:32px;height:18px;border-radius:999px;background:'+(on?'#2e7d32':'#c62828')+';transition:background .2s"><span style="position:absolute;top:2px;left:'+(on?'16px':'2px')+';width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.35);transition:left .2s"></span></span></button>';if(sb&&sb.__h!==bh){sb.innerHTML=bh;sb.__h=bh;}}
   /* MY STATS (10 numbers) — refreshed every 60s; hidden when STATS is OFF */
   const ms=o.querySelector('[data-my-stats]');if(!ms)return;{const on=isOn('ci_opt_stats');ms.style.overflow='hidden';ms.style.transition='max-height .45s ease, opacity .35s ease';ms.style.maxHeight=on?'900px':'0px';ms.style.opacity=on?'1':'0';}/* Scott 8 Dec 2026: stats roll out / roll up with the STATS switch */
   if(o.__sh&&Date.now()-(o.__st||0)<60000){if(ms.innerHTML!==o.__sh)ms.innerHTML=o.__sh;return;}
   if(o.__busy)return;const w=headerNoteFrame?.contentWindow;if(!w?.ciMyStats)return;o.__busy=1;o.__st=Date.now();
   w.ciMyStats().then(r=>{if(!r?.signedIn||!r.items)return;/* Scott 13 Dec 2026: MY STATS centred in a black button; stats grouped under Meditation / Visualization / Gratitude / Habits titles */const row=([l,v])=>'<div style="display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid #eee;font:600 12px/1.3 Arial,sans-serif;letter-spacing:.02em"><span style="color:#555">'+l+'</span><b style="color:#171717;font:800 13px/1.3 Arial,sans-serif">'+v+'</b></div>';const G=[['Gratitude',['Gratitude · 7d']],['Habits',['Habits done today']],['Meditation',['Last meditated','Meditations · 7d','Minutes meditated']],['Visualization',['Visualizations · 7d']]];/* Scott 13 Dec: alpha order */const used=new Set(G.flatMap(g=>g[1]));const by=Object.fromEntries(r.items);o.__sh='<div style="height:10px"></div>'+r.items.filter(([l])=>!used.has(l)).sort((x,y)=>x[0].localeCompare(y[0])).map(row).join('')+G.map(([t,ls])=>'<div style="font:900 12px/1.2 Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#171717;margin:14px 0 2px">'+t+'</div>'+ls.filter(l=>l in by).map(l=>row([l,by[l]])).join('')).join('');ms.innerHTML=o.__sh;}).catch(()=>{}).finally(()=>{o.__busy=0;});}
 }catch(_){}
 /* Scott 8 Dec 2026: MY TO DO LIST card (everyday to-dos, not tied to a goal) right above MY DAILY RUNTHROUGH. */
 try{const rd=document.getElementById('ci-review-frame')?.contentDocument,box=rd&&rd.getElementById('ci-my-focus'),stats=box&&box.querySelector('[data-focus-stats]');
  if(stats&&window.ciLifeTodos&&!box.querySelector('[data-card-todo]')){const c=rd.createElement('div');c.dataset.cardTodo='';c.style.cssText='margin:0 0 18px;padding:18px 20px;background:#fff;border:0;border-radius:12px;box-sizing:border-box;color:#171717';
   c.innerHTML=window.ciTiles('TO DO / PERSONAL')/* Scott 2 Jan 2027: was MY PERSONAL TO DO LIST */+'<div data-lt-host></div>';stats.before(c);window.ciLifeTodos.mount(c.querySelector('[data-lt-host]'));}}catch(_){}
 /* Scott 1 Jan 2027: under MY PERSONAL TO DO LIST — MY GOAL TO DOS chevron, one chevron per goal with that goal's to-dos (read-only here; tap one to open the goal). */
 try{const rd=document.getElementById('ci-review-frame')?.contentDocument,tbox=rd&&rd.getElementById('ci-my-focus'),todoC=tbox&&tbox.querySelector('[data-card-todo]');
  /* Scott 1 Jan 2027: MY GOAL TO DO LIST is its own card right under MY PERSONAL TO DO LIST (same title style + chevron). */
  let gcard=tbox&&tbox.querySelector('[data-card-goaltodo]');
  if(todoC&&!gcard){gcard=rd.createElement('div');gcard.dataset.cardGoaltodo='';gcard.style.cssText='margin:0 0 18px;padding:18px 20px;background:#fff;border:0;border-radius:12px;box-sizing:border-box;color:#171717';gcard.innerHTML=window.ciTiles('TO DO / GOALS')/* Scott 2 Jan 2027: was MY GOAL TO DO LIST */+'<div data-goal-todos style="margin-top:12px"></div>';}
  /* Scott 2 Jan 2027: the hand releasing the bird sits between MY PERSONAL TO DO LIST and MY GOAL TO DO LIST. */
  let hb=tbox&&tbox.querySelector(':scope > [data-ci-handbird]');
  if(todoC&&!hb){hb=rd.createElement('div');hb.setAttribute('data-ci-handbird','');hb.setAttribute('aria-hidden','true');hb.style.cssText='display:flex;justify-content:center;margin:-4px 0 14px';hb.innerHTML='<img src="/images/home-row/home-hand-bird.webp" alt="" loading="lazy" decoding="async" style="width:min(340px,70%);height:auto;display:block">';}
  if(hb)hb.style.display=current==='home'?'flex':'none';
  if(todoC&&hb&&todoC.nextElementSibling!==hb)todoC.after(hb);
  if(hb&&gcard&&hb.nextElementSibling!==gcard)hb.after(gcard);
  /* Scott 2 Jan 2027: ship under MY GOAL TO DO LIST, same buffer as the hand-bird. */
  let sh=tbox&&tbox.querySelector(':scope > [data-ci-ship]');
  if(gcard&&!sh){sh=rd.createElement('div');sh.setAttribute('data-ci-ship','');sh.setAttribute('aria-hidden','true');sh.style.cssText='display:flex;justify-content:center;margin:-4px 0 14px';sh.innerHTML='<img src="/images/home-row/home-ship.webp" alt="" loading="lazy" decoding="async" style="width:min(340px,70%);height:auto;display:block">';}
  if(sh)sh.style.display=current==='home'?'flex':'none';
  if(gcard&&sh&&gcard.nextElementSibling!==sh)gcard.after(sh);
  /* Scott 2 Jan 2027: QUICK REVIEW — top-right of MY GOAL TO DO LIST; opens every goal's to-dos, tap again to close them. */
  if(gcard&&!gcard.querySelector('[data-gt-quick]')){gcard.style.position='relative';const qb=rd.createElement('button');qb.type='button';qb.setAttribute('data-gt-quick','');qb.textContent='QUICK REVIEW';
   qb.style.cssText='position:absolute;top:18px;right:20px;border:0;border-radius:999px;background:#000!important;color:#fff!important;-webkit-text-fill-color:#fff;padding:8px 14px;font:800 11px/1 Arial,sans-serif;letter-spacing:.08em;cursor:pointer;z-index:2';
   qb.onclick=e=>{e.preventDefault();const h=gcard.querySelector('[data-goal-todos]');const ds=h?[...h.querySelectorAll('details[data-gt-g]')]:[];const anyClosed=ds.some(d=>!d.open);
    /* unfold the card first if it was folded */
    const fb=gcard.querySelector('[data-ci-fold]');if(anyClosed&&fb&&fb.getAttribute('aria-expanded')==='false')fb.click();
    ds.forEach(d=>{d.open=anyClosed;});qb.setAttribute('aria-pressed',String(anyClosed));};
   gcard.append(qb);}
  if(gcard)gcard.style.display=current==='home'?'':'none';
  const host=gcard&&gcard.querySelector('[data-goal-todos]');
  if(host&&typeof window.ciSupaFetch==='function'){
   const now=Date.now();
   if(!window.__ciGTBusy&&(!window.__ciGTAt||now-window.__ciGTAt>60000)){window.__ciGTBusy=1;window.__ciGTAt=now;
    window.ciSupaFetch('/rest/v1/intentions?select=id,title,roadmap_ai,position,target_date&order=position.asc').then(d=>{if(Array.isArray(d))window.__ciGTData=d;}).catch(()=>{}).finally(()=>{window.__ciGTBusy=0;});}
   const data=window.__ciGTData;
   if(data){const key=JSON.stringify(data);
    if(host.dataset.k!==key){host.dataset.k=key;
     const open=window.__ciGTOpen||(window.__ciGTOpen={});
     const esc=t=>String(t||'').replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
     const tasks=g=>{let r=g.roadmap_ai;if(typeof r==='string'){try{r=JSON.parse(r);}catch(_){r=null;}}r=r||{};const out=[];
      /* Scott 2 Jan 2027: open to-dos first, completed ones below (at every level) */const walk=(n,dep)=>(n||[]).filter(x=>x&&x.text).map((x,k)=>[x,k]).sort((a,b)=>(!!a[0].done-!!b[0].done)||(a[1]-b[1])).forEach(([x])=>{out.push({t:x.text,d:!!x.done,dep});walk(x.children,dep+1);});walk(r.userTasks,0);
      if(!r.intention||String(r.intention).trim()===String(g.title||'').trim()){const lg=[];(r.tasks||[]).forEach((t,k)=>{const tx=typeof t==='string'?t:(t&&(t.text||t.title))||'';if(tx)lg.push({t:tx,d:!!(r.done||{})[k],dep:0});});lg.sort((a,b)=>a.d-b.d);out.push(...lg);}return out;};
     const chev='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="transition:transform .2s" data-chev><polyline points="6 9 12 15 18 9"/></svg>';
     const sum='display:flex;align-items:center;gap:10px;cursor:pointer;list-style:none;padding:12px 0;';
     let total=0,done=0;
     const goals=data.map((g,i)=>{const ts=tasks(g);total+=ts.length;const dn=ts.filter(x=>x.d).length;done+=dn;
      const rows=ts.length?ts.map(x=>'<button type="button" data-gt-open="'+i+'" style="display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:0;border-bottom:1px solid #eee;background:none;padding:10px 0 10px '+(x.dep*22)+'px;cursor:pointer;font:16px/1.35 Arial,sans-serif;color:'+(x.d?'#999':'#171717')+'"><span style="flex:0 0 22px;width:22px;height:22px;border-radius:50%;box-sizing:border-box;border:2px solid '+(x.d?'#2e7d32':'#171717')+';background:'+(x.d?'#2e7d32':'transparent')+';color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px">'+(x.d?'✓':'')+'</span><span style="'+(x.d?'text-decoration:line-through':'')+'">'+esc(x.t)+'</span></button>').join(''):'<div style="color:#888;padding:8px 0 12px">No to-dos yet for this goal.</div>';
      const GC=[['#E84040','#fff'],['#E86030','#fff'],['#E88020','#fff'],['#E8A828','#1C2230'],['#E8C830','#1C2230'],['#A8C830','#1C2230'],['#48B860','#fff'],['#38A888','#fff'],['#2898A8','#fff'],['#7888A8','#fff'],['#3878A8','#fff']][i%11];
      const badge='<span style="flex:0 0 28px;width:28px;height:28px;border-radius:50%;background:'+GC[0]+';color:'+GC[1]+';display:inline-flex;align-items:center;justify-content:center;font:800 14px/1 Arial,sans-serif">'+(i+1)+'</span>';
      return '<details data-gt-g="'+esc(g.id)+'"'+(open['g'+g.id]?' open':'')+' style="border-top:1px solid #eee"><summary style="'+sum+'font:700 15px/1.3 Arial,sans-serif">'+chev+badge+'<span style="flex:1">'+esc(g.title)+'</span><span style="flex:0 0 auto;min-width:34px;height:34px;padding:0 5px;box-sizing:border-box;border-radius:999px;background:#4a4a4a;color:#fff;-webkit-text-fill-color:#fff;display:inline-flex;align-items:center;justify-content:center;font:800 11px/1 Arial,sans-serif">'+dn+'/'+ts.length+'</span></summary><div style="padding:0 0 8px 24px">'+rows+'</div></details>';}).join('');
     host.innerHTML='<style>[data-goal-todos] summary::-webkit-details-marker{display:none}[data-goal-todos] details[open]>summary [data-chev]{transform:rotate(180deg)}</style>'+(goals||'<div style="color:#888;padding:8px 0">No goals yet.</div>');
     host.querySelectorAll('details').forEach(dt=>dt.addEventListener('toggle',()=>{if(dt.hasAttribute('data-gt-all'))open.all=dt.open;else open['g'+dt.dataset.gtG]=dt.open;}));
     host.querySelectorAll('[data-gt-open]').forEach(b=>b.onclick=()=>{const g=data[+b.dataset.gtOpen];if(g&&typeof window.ciGoalAction==='function')window.ciGoalAction('open',g.title,data.map(x=>x.title));});
    }}}}catch(_){}
 /* Scott 2 Jan 2027: every titled Citadel card sits in the same light-grey box as GOALS and HABITS. */
 try{const rd=document.getElementById('ci-review-frame')?.contentDocument,box=rd&&rd.getElementById('ci-my-focus');
  if(box&&current==='home'){[...box.children].forEach(c=>{if(c.dataset.ciGrey||!c.querySelector('[data-ci-tiles]'))return;if(c.closest('[data-vb-quote],[data-card-troughs]'))return;
    c.dataset.ciGrey='1';c.style.setProperty('background','#ececec','important');c.style.setProperty('border-radius','12px','important');c.style.setProperty('border','0','important');
    const cs=rd.defaultView.getComputedStyle(c);if(parseFloat(cs.paddingLeft)<8)c.style.setProperty('padding','18px 20px','important');if(parseFloat(cs.marginBottom)<12)c.style.setProperty('margin-bottom','18px','important');});}}catch(_){}
 /* Scott 2 Jan 2027: the sidebar is one clean menu panel — date box + MY OPTIONS in alternating black / dark-grey rows (switches kept). */
 /* Scott 2 Jan 2027: on the Citadel the whole sidebar moves up (menu button level with the CITADEL title) */
 try{const sc=document.querySelector('.shortcuts');if(sc){if(current!=='home'||innerWidth<=650){if(!sc.classList.contains('ci-in-slot'))sc.style.removeProperty('margin-top');}else{/* phones: menu is pinned top-right by CSS, no alignment */
   /* measured, not guessed: line the menu button's top up with the CITADEL title's top, whatever sits above it when signed in */
   const mb=document.getElementById('review-menu-trigger'),tl=document.getElementById('feature-title')||document.querySelector('.orientation > div:first-child');
   const spn=document.getElementById('ci-side-panel'),wb=document.getElementById('header-admin-note');
   if(document.getElementById('ci-top-tools')&&spn&&spn.offsetParent&&wb&&wb.offsetParent){/* Scott 2 Jan 2027: menu moved to the top-right toolbar — the panel lines up with the welcome box */sc.style.setProperty('margin-top','0px','important');const d=spn.getBoundingClientRect().top-wb.getBoundingClientRect().top;sc.style.setProperty('margin-top',Math.round(-d)+'px','important');}
   else if(mb&&tl&&mb.offsetParent){/* reset, measure the natural gap, set — never drifts after scrolling */const prev=sc.style.getPropertyValue('margin-top');sc.style.setProperty('margin-top','0px','important');const d=mb.getBoundingClientRect().top-tl.getBoundingClientRect().top;const v=Math.round(-d)+'px';sc.style.setProperty('margin-top',v,'important');}
   else sc.style.setProperty('margin-top','0px','important');}}}catch(_){}
 try{const mb=document.getElementById('review-menu-trigger'),ob=document.getElementById('ci-my-options'),dc=document.querySelector('[data-ci-daybox]');
  let sp=document.getElementById('ci-side-panel');
  if(current!=='home'){if(sp)sp.style.display='none';}
  else if(mb&&ob){
   if(!document.getElementById('ci-side-panel-css')){const st=document.createElement('style');st.id='ci-side-panel-css';st.textContent=`
#ci-side-panel{width:170px;margin:16px auto 0;border-radius:5px;overflow:hidden;background:#111;box-shadow:0 6px 18px rgba(0,0,0,.18)}
#ci-side-panel [data-ci-daybox]{margin:0!important;width:auto!important;border-radius:0!important;padding:14px 14px 12px!important;background:#111!important}
#ci-side-panel [data-ci-daybox] [data-ci-duebtn],#ci-side-panel [data-ci-daybox] span[style*="border-radius"]{border-radius:3px!important}
#ci-side-panel #ci-my-options{margin:0!important;width:auto!important;gap:0!important;text-align:left!important;color:#fff!important}
#ci-side-panel [data-opts-list]{gap:0!important}
#ci-side-panel [data-ci-daybox] span[data-ci-gcirc]{border-radius:50%!important}
#ci-side-panel [data-opts-list]>div:first-child{background:#2b2b2b;color:#fff!important;-webkit-text-fill-color:#fff;margin:0!important;padding:9px 14px;font:400 12px/1.2 Arial,sans-serif!important;letter-spacing:.02em!important;text-align:left}
#ci-side-panel [data-opts-list]>div{text-align:left!important}
#ci-side-panel [data-opt]{border-radius:0!important;max-width:none!important;width:100%!important;padding:12px 12px 12px 14px!important;background:#111!important}
#ci-side-panel [data-opts-list]>div:nth-child(odd) [data-opt]{background:#2b2b2b!important}
#ci-side-panel [data-my-stats-btn]{margin:0!important}
#ci-side-panel [data-my-stats-btn] [data-opt]{background:#2b2b2b!important}
#ci-side-panel [data-my-stats],#ci-side-panel [data-ci-wkpanel]{background:#2e7d32;color:#fff;padding:0 12px}
#ci-side-panel [data-my-stats] *{color:#fff!important;-webkit-text-fill-color:#fff;border-color:rgba(255,255,255,.25)!important}
#ci-side-panel [data-ci-wkpanel] *{color:#fff!important;-webkit-text-fill-color:#fff}
/* Scott 2 Jan 2027: not bold, all lower case */
#ci-side-panel,#ci-side-panel *{text-transform:none!important;font-weight:400!important;font-family:Arial,Helvetica,sans-serif!important;letter-spacing:.02em!important}
#ci-side-panel [data-ci-daybox]>div>div:first-child>div:first-child{font-size:22px!important}
/* Scott 2 Jan 2027: panel uses the title-tile colours — dark grey #171717, medium grey #4a4a4a, and the card-border grey #ececec */
#ci-side-panel{background:#4a4a4a!important;border:5px solid #ececec!important;box-sizing:border-box;width:180px!important}
#ci-side-panel [data-ci-daybox]{background:#4a4a4a!important}
#ci-side-panel [data-ci-daybox] span[style*="#4a4a4a"]{background:#ececec!important;color:#171717!important;-webkit-text-fill-color:#171717!important}
#ci-side-panel [data-opt]{border-top:1px solid rgba(255,255,255,.14)!important}
#ci-side-panel [data-opts-list]>div:first-child{background:#ececec!important;color:#171717!important;-webkit-text-fill-color:#171717!important}
#ci-side-panel [data-opt]{background:#4a4a4a!important}
#ci-side-panel [data-opts-list]>div:nth-child(odd) [data-opt],#ci-side-panel [data-my-stats-btn] [data-opt]{background:#4a4a4a!important}
/* Scott 2 Jan 2027: My options header bold + centred */
#ci-side-panel [data-opts-list]>div:first-child,#ci-side-panel [data-opts-list]>div:first-child *{font-weight:700!important;text-align:center!important}`;document.head.appendChild(st);}
   if(!sp){sp=document.createElement('div');sp.id='ci-side-panel';}
   {/* Scott 2 Jan 2027: the hidden overview button is kept right after the menu by its own observer — sit after it, or the two swap every second (restarting the lungs' breathing) */const ref=(mb.nextElementSibling&&mb.nextElementSibling.id==='ci-info-trigger')?mb.nextElementSibling:mb;if(ref.nextElementSibling!==sp)ref.after(sp);}sp.style.display='';
   if(dc&&dc.parentElement!==sp)sp.prepend(dc);
   if(ob.parentElement!==sp)sp.append(ob);else if(dc&&sp.firstElementChild!==dc)sp.prepend(dc);
   /* Scott 2 Jan 2027: sentence case — first letter capped, the rest lower case (goal names stay as typed) */
   const tw=document.createTreeWalker(sp,NodeFilter.SHOW_TEXT);let n;while((n=tw.nextNode())){if(n.parentElement.closest('[data-ci-keep],[data-my-stats],style'))continue;const v=n.nodeValue;if(!/[A-Za-z]/.test(v)||n.__sc===v)continue;
    let t=v.toLowerCase();const prev=n.previousSibling;const first=!prev||(prev.nodeType===1&&!prev.closest('[data-ci-keep]')&&prev.tagName!=='SPAN'&&prev.tagName!=='BR');if(first)t=t.replace(/^(\s*)([a-z])/,(m,w,c)=>w+c.toUpperCase());if(t!==v)n.nodeValue=t;n.__sc=t;}}}catch(_){}
 /* Scott 2 Jan 2027: WEEKLY REVIEW opens inside the sidebar panel (green) under its switch; tap a goal → its WEEKLY RECAP. */
 try{const sp=document.getElementById('ci-side-panel'),row=sp&&sp.querySelector('[data-opt="ci_opt_weeklyreview"]')?.parentElement;
  let wp=document.querySelector('[data-ci-wkpanel]');
  if(row){if(!wp){wp=document.createElement('div');wp.setAttribute('data-ci-wkpanel','');wp.setAttribute('data-ci-keep','');wp.style.cssText='overflow:hidden;transition:max-height .45s ease,opacity .35s ease';
    wp.addEventListener('click',e=>{const b=e.target.closest('[data-wk-go]');if(!b)return;const d=window.__ciGTData||[],g=d[+b.dataset.wkGo];if(g&&typeof window.ciGoalAction==='function')window.ciGoalAction('recap',g.title,d.map(x=>x.title));});}
   /* Scott 2 Jan 2027: WEEKLY REVIEW + MY STATS open in two grey (#4a4a4a, was green) columns in the empty space left of the sidebar (under the top picture) */
   let lc=document.getElementById('ci-left-cols');const tcol=document.querySelector('.orientation > div:first-child');
   if(!lc&&tcol){lc=document.createElement('div');lc.id='ci-left-cols';lc.innerHTML='<div data-lc-wk><div data-lc-h>Weekly review</div></div><div data-lc-st><div data-lc-h>My stats</div><div data-lc-stbody></div></div>';
    const st=document.createElement('style');st.textContent='#ci-left-cols{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:18px 0 0;align-items:start;text-align:left}#ci-left-cols>div{background:#4a4a4a;color:#fff;border-radius:6px;padding:12px 14px 8px;font:13px/1.35 Arial,sans-serif;box-sizing:border-box;min-width:0}#ci-left-cols [data-lc-h]{font:700 15px/1.2 Arial,sans-serif;margin:0 0 2px}#ci-left-cols *{color:#fff!important;-webkit-text-fill-color:#fff}#ci-left-cols [data-wk-go]{font-size:13px!important}#ci-left-cols [data-lc-stbody] div{border-color:rgba(255,255,255,.25)!important}#ci-left-cols [data-lc-stbody]{column-count:2;column-gap:22px}#ci-left-cols [data-lc-stbody] div{break-inside:avoid}@media (max-width:650px){#ci-left-cols [data-lc-stbody]{column-count:1}}#ci-side-panel [data-my-stats]{display:none!important}@media (max-width:650px){#ci-left-cols{grid-template-columns:1fr}}';document.head.append(st);}
   if(lc&&tcol){const an=tcol.querySelector(':scope > #header-admin-note');if(an){if(an.nextElementSibling!==lc)an.after(lc);}else if(lc.parentElement!==tcol)tcol.append(lc);}
   const wcol=lc&&lc.querySelector('[data-lc-wk]');if(wcol&&wp.parentElement!==wcol)wcol.append(wp);
   /* Scott 2 Jan 2027 19:53: no grey weekly box — the Weekly review switch takes the user to the WEEKLY REVIEW section (opened) instead */
   if(!sp.__wkJump){sp.__wkJump=1;sp.addEventListener('click',e=>{if(!e.target.closest('[data-opt="ci_opt_weeklyreview"]'))return;setTimeout(()=>{try{if(localStorage.getItem('ci_opt_weeklyreview')==='0')return;const fr=document.getElementById('ci-review-frame'),card=fr&&fr.contentDocument.querySelector('[data-card-weekly]');if(!card)return;const f=card.querySelector('[data-ci-fold]');if(f&&f.getAttribute('aria-expanded')==='false')f.click();setTimeout(()=>{const y=fr.getBoundingClientRect().top+scrollY+card.getBoundingClientRect().top-20;scrollTo({top:y,behavior:'smooth'});},350);}catch(_){}},1200);});}
   let on=true;try{on=localStorage.getItem('ci_opt_weeklyreview')!=='0';}catch(_){}
   let son=true;try{son=localStorage.getItem('ci_opt_stats')!=='0';}catch(_){}
   if(lc){lc.style.display=current==='home'&&son?'grid':'none';wcol.style.display='none';const sc2=lc.querySelector('[data-lc-st]');sc2.style.display=son?'':'none';/* Scott 2 Jan 2027: only one open → it takes the full width */lc.style.gridTemplateColumns='1fr';/* Scott 2 Jan 2027 16:05: stacked — Weekly review on top, My stats under it (its numbers in 2 columns) *//* Scott 2 Jan 2027: weekly = 1 column, stats = 2 columns wide (stats listed in 2 columns) */
    const ms=document.querySelector('#ci-my-options [data-my-stats]'),sb=lc.querySelector('[data-lc-stbody]');const sh=ms&&ms.innerHTML.trim()?ms.innerHTML:'<div style="padding:8px 0;border:0">Sign in to see your stats.</div>';if(sb.__h!==sh){sb.innerHTML=sh;sb.__h=sh;}}
   wp.style.maxHeight='none';wp.style.opacity='1';
   let wins=[];try{wins=JSON.parse(localStorage.getItem('ci_wins')||'[]')||[];}catch(_){}
   const d0=new Date();d0.setHours(0,0,0,0);const mon=new Date(d0);mon.setDate(d0.getDate()-((d0.getDay()+6)%7));
   const wk=wins.filter(x=>x&&String(x.src||'').startsWith('task-')&&(x.ts||0)>=mon.getTime());const data=window.__ciGTData||[];
   const esc=t=>String(t||'').replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
   const h='<div style="padding:10px 0 4px;display:flex;justify-content:space-between;gap:6px;font:700 11px/1.3 Arial,sans-serif"><span>Week of '+mon.toLocaleDateString(undefined,{month:'short',day:'numeric'})+'</span><span>'+wk.length+' done</span></div>'+
    (data.length?data.map((g,i)=>'<button type="button" data-wk-go="'+i+'" title="Open weekly recap" style="display:flex;align-items:center;gap:6px;width:100%;background:none;border:0;border-top:1px solid rgba(255,255,255,.25);padding:7px 0;cursor:pointer;text-align:left;font:400 11px/1.25 Arial,sans-serif"><span style="flex:0 0 18px;height:18px;border-radius:50%;background:rgba(0,0,0,.28);display:inline-flex;align-items:center;justify-content:center;font:700 10px/1 Arial,sans-serif">'+(i+1)+'</span><span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(g.title)+'</span><span style="flex:none;font-weight:700">'+wk.filter(x=>x.goal===g.title).length+'</span></button>').join(''):'<div style="padding:6px 0 10px;font:11px Arial,sans-serif">Loading goals…</div>')+'<div style="height:6px"></div>';
   if(wp.__h!==h){wp.innerHTML=h;wp.__h=h;}}}catch(_){}
 /* Scott 2 Jan 2027: the leaf lungs breathe in the sidebar under MY OPTIONS — a gentle reminder to take a breath. */
 try{try{document.getElementById('ci-review-frame')?.contentDocument?.getElementById('ci-breathe-lungs')?.remove();}catch(_){}
  const ob=document.getElementById('ci-my-options');let lg=document.getElementById('ci-breathe-lungs');
  if(current!=='home'||!ob){if(lg)lg.style.display='none';}
  else{if(!lg){lg=document.createElement('div');lg.id='ci-breathe-lungs';lg.setAttribute('aria-label','Take a breath');
    lg.innerHTML='<style>#ci-breathe-lungs{display:flex;justify-content:center;margin:18px auto 0;width:170px}#ci-breathe-lungs img{width:110px;height:auto;display:block;animation:ciBreath3 60s ease-in-out infinite;transform-origin:50% 60%}@keyframes ciBreath3{0%,16.7%,33.3%,50%,100%{transform:scale(.86)}6.7%,8.3%,23.3%,25%,40%,41.7%{transform:scale(1.06)}}@media (prefers-reduced-motion:reduce){#ci-breathe-lungs img{animation:none}}</style><img src="/images/home-row/library/lungs-leaves.webp" alt="">';}
   lg.style.display='flex';const anc=document.getElementById('ci-side-panel')||document.getElementById('ci-quick-btns')||ob;if(anc.nextElementSibling!==lg)anc.after(lg);}}catch(_){}
 /* Scott 2 Jan 2027: the trough artworks (I AM SMASHING TROUGH OBSTACLES, exactly as made) rotate in the Citadel's TOP picture
    spot (replacing the quote picture there) — a new one every 8 seconds. */
 try{try{document.getElementById('ci-review-frame')?.contentDocument?.querySelector('#ci-my-focus > [data-card-troughs]')?.remove();}catch(_){}
  let hd;try{hd=headerNoteFrame.contentDocument;}catch(_){hd=null;}
  const car=hd&&hd.querySelector('.ci-carousel');let tr=hd&&hd.querySelector('[data-card-troughs]');
  if(hd){
   if(current!=='home'){if(tr)tr.style.display='none';{const dc=document.querySelector('[data-ci-daybox]');if(dc)dc.style.display='none';}if(car&&car.dataset.ciHiddenForTroughs){car.style.removeProperty('display');delete car.dataset.ciHiddenForTroughs;}}
   else if(car){const T=["jumpers", "luers", "dots", "dragon-flys", "robots", "everest", "death-valley", "tree-birds", "rocket", "address-book", "sky-line-sun-rise", "digital-highway", "city-skyline", "2-cats", "dog-star", "fish-microphone", "mountain-climber", "superman", "head-shoulders", "sky-scrappers", "planets", "flowers", "diver", "love-posters", "green-fish", "hard-easy", "town", "elephant", "dragon-fly", "fishes", "buildings", "ufo", "blue-car", "purple-mountains", "city-scape", "sushi-roll", "fish", "affirmation-trough-master-copy-1-copy-1"];
    if(!tr){tr=hd.createElement('div');tr.dataset.cardTroughs='';tr.style.cssText='position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;background:#222;margin:0 0 4px';
     const sz=(window.innerWidth||800)<700?'640':'1280';let i=Math.floor(Math.random()*T.length);
     const mk=n=>{const im=hd.createElement('img');im.alt='';im.decoding='async';im.src='/images/troughs-web/'+n+'-'+sz+'.webp';im.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 1.2s ease';return im;};
     let cur=mk(T[i]);cur.style.opacity='1';tr.append(cur);
     tr.__tick=setInterval(()=>{if(!tr.isConnected||tr.style.display==='none'||document.hidden)return;i=(i+1)%T.length;const nx=mk(T[i]);nx.onload=()=>{requestAnimationFrame(()=>{nx.style.opacity='1';setTimeout(()=>{if(cur&&cur!==nx)cur.remove();cur=nx;},1300);});};tr.append(nx);},8000);}
    if(car.previousElementSibling!==tr)car.before(tr);tr.style.display='';
    /* Scott 2 Jan 2027: under the top picture, in big block letters — day, date, month, year, day # of the year, days left, and the time. */
    {try{hd.querySelector('[data-ci-daybox]')?.remove();}catch(_){}
     /* Scott 2 Jan 2027: the date box lives in the sidebar, under the menu button and above MY OPTIONS */
     const obx=document.getElementById('ci-my-options');let dc=document.querySelector('[data-ci-daybox]');if(!dc){dc=document.createElement('div');dc.setAttribute('data-ci-daybox','');dc.style.cssText='margin:14px auto 4px;width:170px;padding:14px 14px;background:#000;border-radius:12px;box-sizing:border-box;color:#fff;-webkit-text-fill-color:#fff;text-align:left;font-weight:900;font-family:Impact,"Arial Black","Arial Narrow",Arial,sans-serif;text-transform:uppercase;line-height:1.02';}
     if(obx&&!dc.parentElement){obx.before(dc);}dc.style.display='';
     const now=new Date(),y=now.getFullYear(),start=new Date(y,0,1),doy=Math.floor((new Date(y,now.getMonth(),now.getDate())-start)/86400000)+1,len=((y%4===0&&y%100!==0)||y%400===0)?366:365;
     const tm=now.toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'});
     /* closest goal due date (Scott 2 Jan 2027): nearest upcoming target date; if none, the most recent overdue one */
     const gd=(window.__ciGTData||[]).map((g,gi)=>{const m=String(g.target_date||'').match(/^(\d{4})-(\d{2})-(\d{2})/);if(!m)return null;const d=new Date(+m[1],+m[2]-1,+m[3]);return {g,gi,d,n:Math.round((d-new Date(y,now.getMonth(),now.getDate()))/86400000)};}).filter(Boolean);
     const up=gd.filter(x=>x.n>=0).sort((a,b)=>a.n-b.n)[0],od=gd.filter(x=>x.n<0).sort((a,b)=>b.n-a.n)[0],nx=up||od;
     const k=now.toDateString()+'|'+(nx?nx.g.id+nx.n:'');
     if(dc.__k!==k){dc.__k=k;
      /* Scott 2 Jan 2027: time removed; DAY # OF 365 and N TO GO stacked on the right where the time was */
      dc.innerHTML='<div style="display:flex;flex-direction:column;align-items:stretch;gap:10px"><div><div style="font-size:24px;letter-spacing:.02em">'+now.toLocaleDateString(undefined,{weekday:'long'})+'</div>'
       +'<div style="font-size:15px;letter-spacing:.03em;margin-top:2px">'+now.toLocaleDateString(undefined,{month:'long'})+' '+now.getDate()+', '+y+'</div></div>'
       +'<div style="display:flex;flex-direction:column;align-items:stretch;gap:6px;font-size:11px;letter-spacing:.06em;white-space:nowrap;text-align:center"><span style="background:#4a4a4a;color:#fff;padding:5px 10px;border-radius:6px">DAY '+doy+' OF '+len+' · '+(len-doy)+' TO GO</span>'+(nx?'<button type="button" data-ci-duebtn style="border:0;cursor:pointer;background:#f2c200;color:#000;-webkit-text-fill-color:#000;padding:5px 10px;border-radius:6px;font:inherit;letter-spacing:inherit;white-space:normal;line-height:1.25;min-height:0;width:100%">NEXT DUE DATE · '+(nx.n<0?'OVERDUE':nx.n===0?'TODAY':nx.n+' DAY'+(nx.n===1?'':'S'))+'</button>':'')+'</div></div>'
       +(nx?'<button type="button" data-ci-nextdue style="display:'+(dc.__showDue?'block':'none')+';opacity:'+(dc.__showDue?'1':'0')+';transition:opacity 1.8s ease;margin-top:10px;border:0;padding:0;background:none;cursor:pointer;text-align:left;color:#fff;-webkit-text-fill-color:#fff;font:inherit;font-size:12px;line-height:1.3;letter-spacing:.03em;text-transform:uppercase">'+(nx.n<0?'<span style="color:#ff8a4c;-webkit-text-fill-color:#ff8a4c">OVERDUE '+(-nx.n)+' DAY'+(nx.n===-1?'':'S')+'</span>':'YOUR CLOSEST DUE DATE IS '+(nx.n===0?'<span style="color:#ff8a4c;-webkit-text-fill-color:#ff8a4c">TODAY</span>':'IN '+nx.n+' DAY'+(nx.n===1?'':'S')))+'<span data-ci-keep style="display:flex;align-items:flex-start;gap:8px;margin-top:8px;text-transform:none;letter-spacing:.01em">'+(()=>{/* Scott 2 Jan 2027: coloured goal circle + the goal in normal sentence case */const GC=[['#E84040','#fff'],['#E86030','#fff'],['#E88020','#fff'],['#E8A828','#1C2230'],['#E8C830','#1C2230'],['#A8C830','#1C2230'],['#48B860','#fff'],['#38A888','#fff'],['#2898A8','#fff'],['#7888A8','#fff'],['#3878A8','#fff']],c=GC[nx.gi%11];return '<span data-ci-gcirc style="flex:0 0 20px;width:20px;height:20px;border-radius:50%;background:'+c[0]+';color:'+c[1]+';-webkit-text-fill-color:'+c[1]+';display:inline-flex;align-items:center;justify-content:center;font:700 11px/1 Arial,sans-serif">'+(nx.gi+1)+'</span>';})()+'<span style="flex:1">'+(()=>{let t=String(nx.g.title||'').toLowerCase().replace(/\bi\b/g,'I');t=t.replace(/^(\s*)([a-z])/,(m,w,ch)=>w+ch.toUpperCase());return t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));})()+' →</span></span></button>':'');
      /* Scott 2 Jan 2027: the closest due date fades in when NEXT DUE DATE is tapped (tap again to hide) */
      const db=dc.querySelector('[data-ci-duebtn]'),nb=dc.querySelector('[data-ci-nextdue]');
      if(db&&nb)db.onclick=()=>{dc.__showDue=!dc.__showDue;if(dc.__showDue){nb.style.display='block';requestAnimationFrame(()=>requestAnimationFrame(()=>{nb.style.opacity='1';}));}else{nb.style.opacity='0';setTimeout(()=>{if(!dc.__showDue)nb.style.display='none';},1800);}};
      if(nb)nb.onclick=()=>{try{window.ciGoalAction('open',nx.g.title,(window.__ciGTData||[]).map(x=>x.title));}catch(_){}};}}
    car.dataset.ciHiddenForTroughs='1';car.style.setProperty('display','none','important');}}}catch(_){}
 /* Scott 1 Jan 2027: WEEKLY REVIEW card on the Citadel (MY OPTIONS → WEEKLY REVIEW). This week's goal to-dos done, per goal; RECAP opens that goal's WEEKLY RECAP. */
 try{const rd=document.getElementById('ci-review-frame')?.contentDocument,box=rd&&rd.getElementById('ci-my-focus'),todo=box&&box.querySelector('[data-card-todo]');
  let wr=box&&box.querySelector('[data-card-weekly]');let off=null;try{off=localStorage.getItem('ci_opt_weeklyreview');}catch(_){}
  if(box&&todo){
   if(current!=='home'||off==='0'){if(wr)wr.style.display='none';}
   else{const data=window.__ciGTData;
    if(!wr){wr=rd.createElement('div');wr.dataset.cardWeekly='';wr.style.cssText='margin:0 0 18px;padding:18px 20px;background:#fff;border:0;border-radius:12px;box-sizing:border-box;color:#171717';}
    {const anc=box.querySelector(':scope > [data-ci-ship]')||box.querySelector('[data-card-goaltodo]')||todo;if(anc.nextElementSibling!==wr)anc.after(wr);}wr.style.display='';
    let wins=[];try{wins=JSON.parse(localStorage.getItem('ci_wins')||'[]')||[];}catch(_){}
    const d0=new Date();d0.setHours(0,0,0,0);const mon=new Date(d0);mon.setDate(d0.getDate()-((d0.getDay()+6)%7));const since=mon.getTime();
    const wk=wins.filter(x=>x&&String(x.src||'').startsWith('task-')&&(x.ts||0)>=since);
    const key=JSON.stringify([since,wk.length,(data||[]).map(g=>g.title)]);
    if(wr.__k!==key){wr.__k=key;
     const esc=t=>String(t||'').replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
     const GC=[['#E84040','#fff'],['#E86030','#fff'],['#E88020','#fff'],['#E8A828','#1C2230'],['#E8C830','#1C2230'],['#A8C830','#1C2230'],['#48B860','#fff'],['#38A888','#fff'],['#2898A8','#fff'],['#7888A8','#fff'],['#3878A8','#fff']];
     const rows=(data||[]).map((g,i)=>{const n=wk.filter(x=>x.goal===g.title).length,c=GC[i%11];
      return '<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid #eee"><span style="flex:0 0 28px;width:28px;height:28px;border-radius:50%;background:'+c[0]+';color:'+c[1]+';display:inline-flex;align-items:center;justify-content:center;font:800 14px/1 Arial,sans-serif">'+(i+1)+'</span><span style="flex:1;font:700 15px/1.3 Arial,sans-serif">'+esc(g.title)+'</span><span style="color:#777;font:600 13px Arial,sans-serif;white-space:nowrap">'+n+' done</span><button type="button" data-wr-go="'+i+'" style="border:0;border-radius:999px;background:#000;color:#fff!important;-webkit-text-fill-color:#fff;padding:7px 12px;font:800 11px/1 Arial,sans-serif;letter-spacing:.06em;cursor:pointer">RECAP →</button></div>';}).join('');
     /* Scott 2 Jan 2027: week-of + done count as separate pill displays, top right (standard for card stats). */
     if(!rd.getElementById('ci-card-pills-css')){const st=rd.createElement('style');st.id='ci-card-pills-css';st.textContent='[data-ci-pills]{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin:12px 0 0}[data-ci-pills]>span{border-radius:999px;background:#4a4a4a;color:#fff;-webkit-text-fill-color:#fff;padding:8px 14px;font:800 11px/1 Arial,sans-serif;letter-spacing:.08em;white-space:nowrap}@media (min-width:600px){[data-card-weekly]{position:relative}[data-card-weekly] [data-ci-pills]{position:absolute;top:18px;right:20px;margin:0}}';rd.head.append(st);}
     wr.innerHTML=window.ciTiles('WEEKLY REVIEW')+'<div data-ci-pills><span>WEEK OF '+mon.toLocaleDateString(undefined,{month:'short',day:'numeric'}).toUpperCase()+'</span><span>'+wk.length+' DONE</span></div><div style="margin:10px 0 12px;font:15px/1.45 Arial,sans-serif;color:#444">Pick a goal to look back and set next week\'s focus.</div>'+(rows||'<div style="color:#888">Loading goals…</div>');
     wr.querySelectorAll('[data-wr-go]').forEach(b=>b.onclick=()=>{const g=(data||[])[+b.dataset.wrGo];if(g&&typeof window.ciGoalAction==='function')window.ciGoalAction('recap',g.title,data.map(x=>x.title));});}}}}catch(_){}
 /* Scott 2 Jan 2027: lavender between WEEKLY REVIEW and DAILY RUNTHROUGH, same buffer as the hand-bird. */
 try{const rd=document.getElementById('ci-review-frame')?.contentDocument,box=rd&&rd.getElementById('ci-my-focus'),stats=box&&box.querySelector(':scope > [data-focus-stats]');
  let lv=box&&box.querySelector(':scope > [data-ci-lavender]');
  if(stats&&!lv){lv=rd.createElement('div');lv.setAttribute('data-ci-lavender','');lv.setAttribute('aria-hidden','true');lv.style.cssText='display:flex;justify-content:center;margin:-4px 0 14px';lv.innerHTML='<img src="/images/home-row/home-flowers.webp" alt="" loading="lazy" decoding="async" style="width:min(340px,70%);height:auto;display:block">';}
  if(lv)lv.style.display=current==='home'?'flex':'none';
  if(stats&&lv&&stats.previousElementSibling!==lv)stats.before(lv);}catch(_){}
 /* Scott 2 Jan 2027: raccoon between GOALS and JOURNAL, same buffer as the hand-bird. */
 try{const rd=document.getElementById('ci-review-frame')?.contentDocument,box=rd&&rd.getElementById('ci-my-focus'),gc=box&&box.querySelector(':scope > [data-card-goals]');
  let rc=box&&box.querySelector(':scope > [data-ci-raccoon]');
  if(gc&&!rc){rc=rd.createElement('div');rc.setAttribute('data-ci-raccoon','');rc.setAttribute('aria-hidden','true');rc.style.cssText='display:flex;justify-content:center;margin:-4px 0 14px';rc.innerHTML='<img src="/images/home-row/home-raccoon.webp" alt="" loading="lazy" decoding="async" style="width:min(300px,62%);height:auto;display:block">';}
  if(rc)rc.style.display=current==='home'&&gc.style.display!=='none'?'flex':'none';
  if(gc&&rc&&gc.nextElementSibling!==rc)gc.after(rc);}catch(_){}
 /* Scott 1 Jan 2027: MY VISION BOARD — collage of the goal images at the bottom of the Citadel (MY OPTIONS → VISION BOARD). */
 try{const rd=document.getElementById('ci-review-frame')?.contentDocument,box=rd&&rd.getElementById('ci-my-focus');
  if(box){let vb=box.querySelector('[data-card-vision]');let _vbOff=null;try{_vbOff=localStorage.getItem('ci_opt_visionboard');}catch(_){}const on=current==='home'&&_vbOff!=='0';
   if(!on){if(vb){vb.style.display='none';const qd=vb.nextElementSibling;if(qd&&qd.hasAttribute('data-vb-quote'))qd.style.display='none';}}
   else{
    /* Goals come straight from the account (EDIT MY GOALS order); images saved on this device fill any gaps. */
    if(!window.__ciVBAt||Date.now()-window.__ciVBAt>60000){window.__ciVBAt=Date.now();if(window.ciSupaFetch)window.ciSupaFetch('/rest/v1/intentions?select=id,title,image_url,position&order=position.asc').then(async rows=>{if(!Array.isArray(rows))return;
      const out=await Promise.all(rows.map(async(r,i)=>{let img=r.image_url||'';const m=img.startsWith('storage://vision-images/')?img.slice(24):'';if(m){const sg=await window.ciSupaFetch('/storage/v1/object/sign/vision-images/'+m.split('/').map(encodeURIComponent).join('/'),{method:'POST',body:{expiresIn:21600}});img=sg&&(sg.signedURL||sg.signedUrl)?window.ciSupaBase+'/storage/v1'+(sg.signedURL||sg.signedUrl):'';}else if(img.startsWith('data:'))img='';return{i,id:r.id,title:r.title||'',img};}));
      window.__ciVBData=out;
      /* Scott 1 Jan 2027: goals with no image get one picked automatically (same picture search as Visualize) and saved to the account — one at a time, once per goal per device. */
      if(!window.__ciVBFilling){window.__ciVBFilling=true;(async()=>{let changed=false;for(const g of out){if(g.img||!g.title)continue;const k='ci_vb_tried_'+g.id;try{if(localStorage.getItem(k))continue;localStorage.setItem(k,'1');}catch(_){}
        try{const t=await window.ciSupaToken();if(!t)break;const r=await fetch('/api/image-search',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({statement:g.title})});if(!r.ok)continue;const j=await r.json();if(!j||!j.url)continue;
         await window.ciSupaFetch('/rest/v1/intentions?id=eq.'+encodeURIComponent(g.id),{method:'PATCH',body:{image_url:j.url}});
         g.img=j.url;changed=true;}catch(_){}}
       window.__ciVBFilling=false;if(changed){window.__ciVBData=out.slice();}})();}}).catch(()=>{});}
    let local=null;for(const w of [rd.defaultView,headerNoteFrame&&headerNoteFrame.contentWindow,frame&&frame.contentWindow]){try{if(w&&typeof w.ciVisionBoardData==='function'){const d=w.ciVisionBoardData();if(d&&d.length){local=d;break;}}}catch(_){}}
    let data=window.__ciVBData||local;if(window.__ciVBData&&local){const byT=new Map(local.map(x=>[x.title,x.img]));data=window.__ciVBData.map(x=>x.img?x:{...x,img:byT.get(x.title)||''});}
    if(!vb){vb=rd.createElement('div');vb.dataset.cardVision='';vb.style.cssText='margin:0 0 18px;padding:18px 20px 26px;background:#fff;border:0;border-radius:12px;box-sizing:border-box;color:#171717';box.prepend(vb);}
    vb.style.display='';if(box.firstElementChild!==vb)box.prepend(vb);
    /* Scott 2 Jan 2027: the framed cork board is 40% taller than its photos need; photos sit centred on it. */
    try{const bd=vb.querySelector('[data-vb-board]');if(bd&&bd.offsetWidth){const k=bd.offsetWidth+'|'+bd.childElementCount+'|'+(vb.__vbKey||'');if(bd.__tallK!==k){bd.style.minHeight='';bd.style.alignContent='center';bd.style.alignItems='center';const h=bd.offsetHeight;bd.style.minHeight=Math.round(h*1.4)+'px';bd.__tallK=k;}}}catch(_){}
    /* Scott 1 Jan 2027: one quote from the Admin QUOTE LIBRARY (100 quotes) under the vision board — a new one each day. */
    try{if(!window.__ciQLAt||Date.now()-window.__ciQLAt>600000){window.__ciQLAt=Date.now();if(window.ciSupaFetch)window.ciSupaFetch('/rest/v1/content_blocks?select=body&slug=eq.quote-library').then(rows=>{try{const a=JSON.parse((rows&&rows[0]&&rows[0].body)||'[]');if(Array.isArray(a))window.__ciQL=a.filter(q=>q&&q.quote);}catch(_){}}).catch(()=>{});}
     const ql=window.__ciQL||[];let qd=vb.nextElementSibling&&vb.nextElementSibling.hasAttribute('data-vb-quote')?vb.nextElementSibling:null;
     if(ql.length){const d=new Date(),day=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/86400000),q=ql[day%ql.length],qk=q.quote+'|'+(q.author||'');
      if(!qd){qd=rd.createElement('div');qd.setAttribute('data-vb-quote','');qd.style.cssText='margin:-6px 0 18px;padding:22px 20px 18px;background:#fff;border-radius:12px;box-sizing:border-box;color:#171717';vb.after(qd);}
      qd.style.display='';if(qd.__k!==qk){qd.__k=qk;const e=t=>String(t||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
       /* Scott 1 Jan 2027: quote sits in the CI 05 sky-blue speech bubble. */
       qd.innerHTML='<div style="position:relative;max-width:390px;margin:0 auto 14px;background:#4a9fdc;border-radius:22px;padding:46px 44px 40px;text-align:left;color:#fff;box-sizing:border-box">'
        +'<span aria-hidden="true" style="position:absolute;left:20px;top:6px;font:900 64px/1 Georgia,serif;color:#fff">“</span>'
        +'<span aria-hidden="true" style="position:absolute;right:22px;bottom:-14px;font:900 64px/1 Georgia,serif;color:#fff">”</span>'
        +'<div style="font:italic 800 20px/1.4 Arial,sans-serif">'+e(q.quote)+'</div>'
        +(q.author?'<div style="margin-top:8px;font:400 18px/1.3 Arial,sans-serif">— '+e(q.author)+'</div>':'')
        +'<span aria-hidden="true" style="position:absolute;right:38px;bottom:-14px;width:0;height:0;border-left:22px solid transparent;border-top:16px solid #4a9fdc"></span></div>'
        /* Scott 1 Jan 2027: quote inside the Entrepreneur Library title card (text removed from the art) — replaced the blue bubble. */
        +'<div data-qcard style="position:relative;max-width:520px;margin:34px auto 0;aspect-ratio:16/9;background:url(/images/entrepreneur-library/quote-card-blank.webp) center/cover no-repeat;border-radius:6px;overflow:hidden">'
        +'<div data-qcard-txt style="position:absolute;left:15%;right:15%;top:19%;bottom:27%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#333;font:700 20px/1.2 \'Arial Narrow\',Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase">'
        +'<div>'+e(q.quote)+'</div>'+(q.author?'<div style="margin-top:6px;font-size:.62em;letter-spacing:.14em;color:#0b8aab">— '+e(q.author)+'</div>':'')+'</div></div>'
        /* Scott 1 Jan 2027: SAMPLE 3 — same quote on the red blob. */
        +'<div data-qblob style="position:relative;max-width:480px;margin:34px auto 0;aspect-ratio:670/455">'
        +'<svg viewBox="0 0 670 455" preserveAspectRatio="none" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%"><path fill="#BE1504" d="M150 8 C240 -4 330 10 420 4 C520 -2 600 6 640 60 C675 110 672 200 668 270 C664 340 650 390 560 412 C470 432 360 460 230 452 C120 446 40 420 14 340 C-6 270 -2 150 26 90 C52 36 90 16 150 8 Z"/></svg>'
        +'<div data-qblob-txt style="position:absolute;left:13%;right:13%;top:16%;bottom:16%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff;font:800 22px/1.3 Arial,sans-serif">'
        +'<div>'+e(q.quote)+'</div>'+(q.author?'<div style="margin-top:10px;font:600 .62em/1.2 Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;opacity:.9">— '+e(q.author)+'</div>':'')+'</div></div>';
       const fit=()=>{qd.querySelectorAll('[data-qcard-txt],[data-qblob-txt]').forEach(t=>{if(!t.clientHeight)return;let f=t.hasAttribute('data-qblob-txt')?26:22;t.style.fontSize=f+'px';while(f>9&&(t.scrollHeight>t.clientHeight+1||t.scrollWidth>t.clientWidth+1)){f-=1;t.style.fontSize=f+'px';}});};
       fit();setTimeout(fit,300);}}
     else if(qd)qd.style.display='none';}catch(_){}   /* Scott 1 Jan 2027: vision board at the top of the Citadel cards (above TO DO LIST) */
    const key=JSON.stringify(data||[]);if(vb.__k!==key){vb.__k=key;
     const esc=t=>String(t||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
     const rot=[-4,3,-2,4,-3,2,-5,3,-1,4];
     const items=(data||[]).map((g,n)=>{const big=n<2,w=big?'46%':'31%',r=rot[n%rot.length],ml=n%3?'-3%':'0';
      const inner=g.img?'<img src="'+esc(g.img)+'" alt="" loading="lazy" style="display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:2px;background:#eee">':'<div style="display:grid;place-items:center;width:100%;aspect-ratio:4/3;border:2px dashed #c9ccd1;border-radius:2px;color:#777;font:700 12px/1.3 Arial,sans-serif;text-align:center;padding:8px;box-sizing:border-box">+ ADD AN IMAGE</div>';
      return '<button type="button" data-vb-goal="'+g.i+'" data-vb-title="'+esc(g.title)+'" title="'+esc(g.title)+'" style="position:relative;flex:0 0 '+w+';margin:0 0 -10px '+ml+';padding:8px 8px 10px;background:#fff;border:0;border-radius:4px;box-shadow:0 4px 14px rgba(0,0,0,.22);transform:rotate('+r+'deg);cursor:pointer;z-index:'+(20-n)+';transition:transform .2s,box-shadow .2s">'+inner+'<span data-vb-cap hidden style="position:absolute;left:8px;right:8px;bottom:10px;background:rgba(0,0,0,.72);color:#fff;font:600 12px/1.3 Arial,sans-serif;padding:6px 8px;border-radius:2px;text-align:left">'+esc(g.title)+'<br><span style="opacity:.75;font-weight:400">Tap again to open</span></span></button>';}).join('');
     vb.innerHTML=window.ciTiles('MY VISION BOARD')+(items?'<div data-vb-board style="display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:14px 0;padding:clamp(8px,2.5vw,22px) clamp(4px,1.5vw,14px) clamp(8px,2.3vw,20px);margin-top:10px;background:#c4965f url(/images/cork-board.webp?v=2) 0 0/512px 512px repeat;border:clamp(38px,11vw,104px) solid #6b4420;border-image:url(/images/wood-frame.webp?v=5) 124 stretch;box-shadow:inset 0 0 14px rgba(60,30,8,.5),0 8px 18px rgba(0,0,0,.3);box-sizing:border-box">'+items+'</div>':'<p style="margin:14px 0 0;font:15px/1.5 Arial,sans-serif;color:#555">Add an image to each goal and it shows up here.</p>');
     vb.onclick=e=>{const b=e.target.closest('[data-vb-goal]');if(!b)return;const cap=b.querySelector('[data-vb-cap]');
      if(cap.hidden){vb.querySelectorAll('[data-vb-cap]').forEach(c=>c.hidden=true);vb.querySelectorAll('[data-vb-goal]').forEach(x=>{x.style.zIndex=x.__z||x.style.zIndex;});b.__z=b.__z||b.style.zIndex;b.style.zIndex=99;cap.hidden=false;return;}
      const titles=(data||[]).map(x=>x.title);if(typeof window.ciGoalAction==='function')window.ciGoalAction('open',b.dataset.vbTitle,titles);else if(window.__ciOpenFeature)window.__ciOpenFeature('goals');};}}}}catch(_){}
 /* Scott 1 Jan 2027: every Citadel card title gets a chevron on its left — tap to fold the card; remembered on this device. */
 try{const rd=document.getElementById('ci-review-frame')?.contentDocument,box=rd&&rd.getElementById('ci-my-focus');
  if(box&&current==='home'){if(!rd.getElementById('ci-fold-css')){const st=rd.createElement('style');st.id='ci-fold-css';st.textContent='[data-ci-fold]{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;margin:0 10px 0 0;padding:0;border:0;border-radius:50%;background:#000!important;cursor:pointer;color:#fff!important;position:relative;top:-4px;vertical-align:middle;flex:0 0 auto}[data-ci-fold] svg{transition:transform .2s}[data-ci-fold][aria-expanded="false"] svg{transform:rotate(-90deg)}';rd.head.appendChild(st);}
   [...box.children].forEach(card=>{const t=[...card.querySelectorAll('[data-ci-tiles]')].find(x=>!x.closest('summary')&&!x.closest('[data-card-todo] [data-goal-todos]'));if(!t)return;
    const name=t.getAttribute('data-ci-tiles');let btn=t.previousElementSibling&&t.previousElementSibling.hasAttribute('data-ci-fold')?t.previousElementSibling:null;
    const k='ci_fold_'+name.replace(/\W+/g,'_');let closed=false;try{closed=localStorage.getItem(k)==='1';}catch(_){}
    if(!btn){btn=rd.createElement('button');btn.type='button';btn.setAttribute('data-ci-fold','');btn.setAttribute('aria-label','Show or hide '+name);
     btn.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';
     btn.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();let c=false;try{c=localStorage.getItem(k)==='1';localStorage.setItem(k,c?'0':'1');}catch(_){}btn.__apply&&btn.__apply(!c);try{window.__ciImgSync&&window.__ciImgSync();}catch(_){}});
     t.before(btn);
}
    btn.__apply=c=>{btn.setAttribute('aria-expanded',String(!c));let top=t;while(top.parentElement&&top.parentElement!==card)top=top.parentElement;
     /* every level between the card and the title row — so a title wrapped with its player (GRATITUDE) still folds */
     const sibs=[];{let x=t;while(x&&x!==card){const par=x.parentElement;if(!par)break;if(par!==btn.parentElement)[...par.children].forEach(ch=>{if(ch!==x&&!ch.contains(btn))sibs.push(ch);});x=par;}}
     /* Scott 2 Jan 2027: title sits straight in the card (JOURNAL) — fold everything after the title */
     if(btn.parentElement===card)[...card.children].forEach(ch=>{if(ch!==btn&&ch!==t&&ch.tagName!=='STYLE'&&!sibs.includes(ch))sibs.push(ch);});
     sibs.forEach(ch=>{if(ch===top||ch===btn||ch.tagName==='STYLE')return;if(c){if(ch.dataset.ciFolded!=='1'){ch.dataset.ciFolded='1';ch.dataset.ciFoldPrev=ch.style.display||'';}ch.style.display='none';}else if(ch.dataset.ciFolded==='1'){ch.style.display=ch.dataset.ciFoldPrev||'';delete ch.dataset.ciFolded;}});
     let nx=card.nextElementSibling;if(nx&&nx.hasAttribute('data-vb-quote')&&card.hasAttribute('data-card-vision')){if(c){nx.dataset.ciFolded='1';nx.style.display='none';}else if(nx.dataset.ciFolded==='1'){nx.style.display='';delete nx.dataset.ciFolded;}}};
    btn.__apply(closed);});
   /* Scott 2 Jan 2027: divider pictures show only next to an OPEN section — all closed = no pictures */
   if(!rd.getElementById('ci-img-hide-css')){const st=rd.createElement('style');st.id='ci-img-hide-css';st.textContent='[data-ci-img-hide]{display:none!important}';rd.head.appendChild(st);}
   const isOpen=el=>{const f=el&&el.querySelector(':scope [data-ci-fold]');return !!(f&&f.getAttribute('aria-expanded')!=='false');};
   const isImg=el=>el&&el.matches('[data-ci-handbird],[data-ci-ship],[data-ci-lavender],[data-ci-raccoon]');
   const card=(el,dir)=>{let x=el;do{x=dir<0?x.previousElementSibling:x.nextElementSibling;}while(x&&(isImg(x)||x.offsetParent===null&&!x.hasAttribute('data-ci-img-hide')&&!x.querySelector(':scope [data-ci-fold]')));return x;};
   window.__ciImgSync=()=>[...box.children].filter(isImg).forEach(im=>{const show=isOpen(card(im,-1))||isOpen(card(im,1));if(show)im.removeAttribute('data-ci-img-hide');else im.setAttribute('data-ci-img-hide','');});window.__ciImgSync();
   }}catch(_){}
 /* Scott 1 Jan 2027: THE PATH (swaying titles + winding trail + drift-in) removed the same day — titles back to left-aligned letter tiles. */
 ensureStatsCard();ensureReview();ensureInstructionsTop();try{ensureHabitMini();}catch(_){}ensureFocus();ensureUsage();ensureJournalTabs();ensureCitadelBack();ensureGoalButtons();ensureGoalsSide();hidePersonalE();},1000);
 window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.source!==headerNoteFrame.contentWindow)return;
  if(event.data?.type==='ci-personal-e-ready'){
   window.__ciHeaderPage=event.data.pageId;
   window.__ciWelcome=null;
   // Keep re-checking: the TO DO frame can reload after the move and lose the box.
   clearInterval(window.__ciWelcomeTimer);window.__ciWelcomeTimer=setInterval(movePersonalEToTodo,700);
   return;
  }
  if(event.data?.type==='ci-carousel-border-color'){
   const color=event.data.color;
   if(/^#[0-9a-f]{6}$/i.test(color)){
    headerCalendar.style.transition='border-color '+(event.data.duration===5000?5000:0)+'ms ease-in-out';
    headerCalendar.style.borderColor=color;
   }
   return;
  }
  if(event.data?.type!=='ci-citadel-note-height')return;
  const height=Math.max(0,Math.ceil(Number(event.data.height)||0));
  if(gratitudeV2&&!height)return;
  headerNoteFrame.style.height=Math.max(1,height)+'px';headerNote.hidden=current==='admin';
 });
 function watchDocument(doc){
  const homeDeck=doc.querySelector('.shell.home-mode .deck');
  if(homeDeck&&!homeDeck.dataset.ciInPlace){
   homeDeck.dataset.ciInPlace='1';
   homeDeck.addEventListener('click',event=>{
    const nav=event.target.closest('.nav[data-action]');if(!nav)return;
    const target={gratitude:'new-gratitude',visualization:'super-viz'}[nav.dataset.action]||nav.dataset.action;
    if(!features[target])return;
    event.preventDefault();event.stopImmediatePropagation();openFeature(target);
   },true);
  }
  // The Citadel already shows the full icon grid, so hide the small row whenever that grid is on screen.
  // The Menu heading's chevron was a picture only. Make it a real button that closes the menu
  // and returns to the page the member came from. The locked Master Player file is unchanged.
  const directoryHead=doc===frame.contentDocument?doc.querySelector('#directoryView .view-head'):null;
  if(directoryHead&&!doc.getElementById('ci-menu-close')){
   const style=doc.createElement('style');style.textContent='#directoryView .view-head::after{content:none!important}#ci-menu-close{flex:none;width:44px;height:44px;box-sizing:border-box;border:2px solid #fff;border-radius:50%;padding:0;background:#000 url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\'%3E%3Cpath fill=\'white\' d=\'M5 8h4l3 4 3-4h4l-7 9z\'/%3E%3C/svg%3E") center/82% no-repeat;cursor:pointer}#ci-menu-close:focus-visible{outline:3px solid #0b2a5b;outline-offset:2px}';doc.head.append(style);
   const close=doc.createElement('button');close.id='ci-menu-close';close.type='button';close.setAttribute('aria-label','Close menu');
   close.addEventListener('click',()=>frame.contentWindow.postMessage({type:'ci-lfm-select',action:current&&current!=='admin'?current:'home'},location.origin));
   directoryHead.append(close);
  }
  if(doc===frame.contentDocument){const quickNav=document.getElementById('quick-nav');if(quickNav)quickNav.hidden=!!homeDeck||current==='home';}
  if(homeDeck&&!doc.getElementById('citadel-action-heading')){
   const heading=doc.createElement('h2');heading.id='citadel-action-heading';heading.textContent='WHAT DO YOU WANT TO DO?';
   homeDeck.prepend(heading);
  }
  /* Scott 2 Jan 2027: Citadel "What do you want to do?" — one hamburger menu button above the heading; the icon row below is removed */
  if(homeDeck&&!doc.getElementById('citadel-deck-burger')){
   const st=doc.createElement('style');st.textContent='.shell.home-mode .deck>.nav{display:none!important}#citadel-action-heading{display:none!important}#citadel-deck-burger{order:-2;display:block;grid-column:1/-1;justify-self:center;align-self:center;flex:0 0 100%;max-width:52px;margin:0 auto 10px;width:52px;height:52px;border-radius:50%;border:4px solid #0b2a5b;background:#fff;color:#0b2a5b;padding:0;cursor:pointer;box-sizing:border-box}#citadel-deck-burger svg{width:24px;height:24px;display:block;margin:auto}';doc.head.append(st);
   const bb=doc.createElement('button');bb.type='button';bb.id='citadel-deck-burger';bb.setAttribute('aria-label','Open site menu');bb.title='Menu';
   bb.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
   bb.addEventListener('click',()=>document.getElementById('review-menu-trigger')?.click());
   homeDeck.prepend(bb);
  }
  // Scott 2026-10-29: Notes removed from the Citadel "What do you want to do?" row.
  if(homeDeck&&!doc.getElementById('citadel-hide-notes')){
   const style=doc.createElement('style');style.id='citadel-hide-notes';
   style.textContent='.shell.home-mode .deck .nav[data-action="task-notes"]{display:none!important}.shell:not(.home-mode) .deck .nav[data-action="gratitude"]{display:none!important}#citadel-action-heading{order:-1}.shell.home-mode .deck>.nav[data-action="action-plan"]{order:1}.shell.home-mode .deck>.nav[data-action="goals"]{order:2}.shell.home-mode .deck>.nav[data-action="gratitude"]{order:3}.shell.home-mode .deck>.nav[data-action="daily-habits"]{order:4}.shell.home-mode .deck>.nav[data-action="cosmic-library"]{order:5}.shell.home-mode .deck>.nav[data-action="meditation"]{order:6}.shell.home-mode .deck>.nav[data-action="super-viz"],.shell.home-mode .deck>.nav[data-action="visualization"]{order:7}.shell.home-mode .deck>.nav:not([data-action]){order:9}';doc.head.append(style);
  }
  const visualize=doc.querySelector('.nav[data-action="visualization"]');
  if(visualize){
   const superViz=visualize.cloneNode(true);
   superViz.dataset.action='super-viz';
   superViz.setAttribute('aria-label','Visualize');
   superViz.querySelector('span').textContent='Visualize';
   superViz.style.setProperty('--citadel-button','#0053a4');
   superViz.style.setProperty('--citadel-ring','#0076a3');
   superViz.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();openFeature('super-viz');});
   visualize.replaceWith(superViz);
  }
  if(!doc?.documentElement)return;
  const opening=doc===frame.contentDocument?doc.getElementById('citadelNoteFrame'):null;
  if(opening){
   if(!doc.getElementById('header-note-relocation')){
    const style=doc.createElement('style');style.id='header-note-relocation';
    style.textContent='#citadelNote{display:none!important}';doc.head.append(style);
   }
   const src=opening.getAttribute('src');
   // The shared master frame can retain its previous Citadel note while the
   // new standalone Gratitude player mounts. Never let that stale frame
   // overwrite Gratitude's page-specific ATB 1 instruction source.
   if(src && current!=='gratitude' && current!=='new-gratitude') updateHeaderNote(src);
   if(current==='admin')headerNote.hidden=true;
   else if(src===headerNoteFrame.getAttribute('src')&&parseFloat(headerNoteFrame.style.height)>0)headerNote.hidden=false;
  }

  if(doc.getElementById('siteMenuButton')&&!doc.getElementById('review-menu-relocation')){
   const style=doc.createElement('style');style.id='review-menu-relocation';style.textContent='html.ci-review-test #siteMenuButton{display:none!important}';doc.head.append(style);
  }
  if(doc.querySelector('.shell')&&!doc.getElementById('citadel-border-test')){
   const style=doc.createElement('style');style.id='citadel-border-test';
   style.textContent=`html.ci-review-test .shell.home-mode{--frame-border:0px;--header:transparent;--deck:transparent;background:transparent}
    html.ci-review-test .shell.home-mode #citadelNote{padding-top:0}
    html.ci-review-test .shell.home-mode .stage{padding:40px;background:#fff}
    html.ci-review-test .shell.home-mode .deck{background:transparent;padding-bottom:28px!important;min-height:0!important}
    html.ci-review-test .shell.home-mode .deck::before{bottom:0;background:#fff}
    html.ci-review-test .shell.home-mode .nav{color:#171717}
    html.ci-review-test .shell.home-mode .nav :is(svg,.hamb-lines){color:#fff}
    html.ci-review-test .shell.home-mode .nav:focus-visible{outline-color:#171717}
html.ci-review-test .shell.home-mode [data-action="meditation"]{--citadel-button:#4a1a7a;--citadel-ring:#7b2cbf}
html.ci-review-test .shell.home-mode [data-action="gratitude"]{--citadel-button:#4e2c12;--citadel-ring:#7b4a26}
html.ci-review-test .shell.home-mode [data-action="daily-habits"]{--citadel-button:#a0400d;--citadel-ring:#f26420}
html.ci-review-test .shell.home-mode [data-action="goals"]{--citadel-button:#aaa001;--citadel-ring:#fef200}
html.ci-review-test .shell.home-mode [data-action="visualization"]{--citadel-button:#0053a4;--citadel-ring:#0076a3}
html.ci-review-test .shell.home-mode [data-action="action-plan"]{--citadel-button:#005e1f;--citadel-ring:#187a2f}
html.ci-review-test .shell.home-mode [data-action="cosmic-library"]{--citadel-button:#3a3a3a}
html.ci-review-test .shell.home-mode [data-action="task-notes"]{--citadel-button:#444444}
html.ci-review-test .shell.home-mode #lfmMenu{--citadel-button:#4e4e4e}
html.ci-review-test .shell.home-mode .nav :is(svg,.hamb-lines){background:var(--citadel-button,#181818);box-shadow:inset 0 0 0 7px var(--citadel-ring,transparent)}
/* Scott 2026-10-30: Library = black ring, white centre, grey books; Menu = dark grey ring, white centre, grey lines (grey #747474 like the others). */
html.ci-review-test .shell.home-mode .nav[data-action="cosmic-library"] svg{width:56px!important;height:56px!important;padding:14.7px!important;box-sizing:border-box;background:#fff!important;box-shadow:inset 0 0 0 7px #000!important;color:#747474!important}
html.ci-review-test .shell.home-mode #lfmMenu .hamb-lines i{height:3px!important}
html.ci-review-test .shell.home-mode #lfmMenu .hamb-lines{width:56px!important;height:56px!important;padding:0 17px!important;gap:4px!important;box-sizing:border-box;background:#fff!important;box-shadow:inset 0 0 0 7px #4e4e4e!important;color:#747474!important}
html.ci-review-test .shell.home-mode .nav:focus-visible{outline:2px solid #171717;outline-offset:3px;border-radius:8px}
html.ci-review-test .shell.home-mode .nav:is([data-action="meditation"],[data-action="daily-habits"],[data-action="goals"],[data-action="super-viz"],[data-action="action-plan"],[data-action="gratitude"]){grid-template-rows:57px auto}
html.ci-review-test .shell.home-mode .nav:is([data-action="meditation"],[data-action="daily-habits"],[data-action="goals"],[data-action="super-viz"],[data-action="action-plan"],[data-action="gratitude"]) svg{width:56px;height:56px;padding:14.7px;color:#747474!important;stroke:#747474!important;opacity:1!important;filter:none!important;background:#fff;box-shadow:inset 0 0 0 7px var(--citadel-ring,transparent)}
@media(min-width:651px){html.ci-review-test .shell.home-mode .deck{grid-template-columns:repeat(8,minmax(0,1fr))}html.ci-review-test .shell.home-mode #citadel-action-heading{grid-column:1/-1}html.ci-review-test .shell.home-mode .deck .nav span{white-space:nowrap;font-size:clamp(11px,1.25vw,15px)}}
@media(max-width:650px){html.ci-review-test .shell.home-mode .deck{grid-template-columns:repeat(2,minmax(0,1fr))}}
`;
   doc.head.append(style);
  }
  if(newGratitude&&doc.getElementById('meditationControls')){
   if(!doc.getElementById('new-gratitude-choices')){
    const style=doc.createElement('style');style.id='new-gratitude-choices';
    style.textContent=`
     #meditationModes,.relaxation-toggle-row,#guidedNote{display:none!important}
     #gratitude-choice-columns{position:relative;display:flex;justify-content:space-between;gap:24px;align-items:flex-start}
     #gratitude-start{position:absolute;top:0;left:50%;transform:translateX(-50%);width:10.4167%;min-width:56px;aspect-ratio:1;border:clamp(4px,1.5625vw,30px) solid #292929;border-radius:50%;background:#747474;display:grid;place-items:center;padding:0;cursor:pointer;transition:opacity 1s ease}
     #gratitude-start span{width:0;height:0;border-top:10px solid transparent;border-bottom:10px solid transparent;border-left:16px solid white;margin-left:7%}
     #gratitude-start[data-started="true"]{opacity:0;pointer-events:none}
     #gratitude-start:focus-visible{outline:2px solid white;outline-offset:3px}
     @media(prefers-reduced-motion:reduce){#gratitude-start{transition:none}}
     #gratitude-module-group,#gratitude-time-group{box-sizing:border-box;width:33.333%;min-width:0}
     #gratitude-module-heading{margin:0 0 14px;text-align:center;font-size:16px;line-height:1.35;font-weight:800;color:#292929}
     #gratitude-module-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 8px}
     .gratitude-module-choice{display:grid;justify-items:center;gap:7px;padding:0;border:0;background:transparent;color:#292929;cursor:pointer;font:inherit}
     .gratitude-module-choice span{display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:#e5e5e5;color:#292929;font-size:18px;font-weight:900;border:1px solid #777}
     .gratitude-module-choice[aria-pressed="true"] span{border:7px solid #fff}
     .gratitude-module-choice:disabled{opacity:.45;cursor:default}
     .gratitude-module-choice:focus-visible{outline:2px solid #fff;outline-offset:4px;border-radius:8px}
     #gratitude-back[hidden]{display:none!important}
     #gratitude-module-status{margin:14px 0 0;text-align:center;font-size:12px;line-height:1.35;color:#292929}
     #gratitude-time-heading{margin:0 0 14px;text-align:center;font-size:16px;line-height:1.35;font-weight:800;color:#292929}
     #gratitude-time-group .med-time-stack{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 8px}
     #gratitude-time-group .med-time-option:focus-visible{outline:2px solid #fff;outline-offset:4px;border-radius:8px}
     @media(max-width:620px){#gratitude-start{position:relative;left:auto;transform:none;width:56px;margin:0 auto;order:1}#gratitude-module-group{order:0}#gratitude-time-group{order:2}#gratitude-choice-columns{gap:20px;flex-wrap:wrap}#gratitude-module-group,#gratitude-time-group{width:100%;max-width:300px;margin-inline:auto}#gratitude-time-group .med-time-stack{grid-template-columns:repeat(3,minmax(0,1fr))}}
    `;doc.head.append(style);
   }
   if(!doc.getElementById('gratitude-time-group')){
    const times=doc.getElementById('meditationTimes');
    const group=doc.createElement('div');group.id='gratitude-time-group';group.setAttribute('role','group');group.setAttribute('aria-labelledby','gratitude-time-heading');
    const heading=doc.createElement('h2');heading.id='gratitude-time-heading';heading.textContent='Expressing Gratitude Times';
    times.before(group);group.append(heading,times);
   }
   if(!doc.getElementById('gratitude-module-group')){
    const timeGroup=doc.getElementById('gratitude-time-group');
    const columns=doc.createElement('div');columns.id='gratitude-choice-columns';timeGroup.before(columns);
    const group=doc.createElement('div');group.id='gratitude-module-group';group.setAttribute('role','group');group.setAttribute('aria-labelledby','gratitude-module-heading');
    const heading=doc.createElement('h2');heading.id='gratitude-module-heading';heading.textContent='GRATITUDE MODULES';
    const grid=doc.createElement('div');grid.id='gratitude-module-grid';
    for(const number of [1,2,3,4,5]){
     const choice=doc.createElement('button');choice.type='button';choice.className='gratitude-module-choice';choice.dataset.gratitudeModule=number;
     const circle=doc.createElement('span');circle.textContent=number;choice.append(circle);
     choice.disabled=number!==1;choice.setAttribute('aria-label',number===1?'Gratitude module 1 — test slides':`Gratitude module ${number} — not connected`);
     if(number===1){choice.setAttribute('aria-pressed',String(gratitudeModule===1));choice.addEventListener('click',()=>{
      gratitudeModule=1;choice.setAttribute('aria-pressed','true');
      const session=doc.getElementById('experienceFrame');const url=new URL(session.src,location.origin);url.pathname='/players/new-gratitude-session.html';url.searchParams.set('module','1');url.searchParams.set('panelplay','1');url.searchParams.set('dockcounter','1');session.src=url.href;
      doc.getElementById('gratitude-module-status').textContent='Module 1 · five test slides';
     });}
     grid.append(choice);
    }
    const notice=doc.createElement('p');notice.id='gratitude-module-status';notice.setAttribute('role','status');notice.textContent=gratitudeModule===1?'Module 1 · five test slides':'Select 1 for the test slides.';
    group.append(heading,grid,notice);columns.append(group,timeGroup);
   }
   if(!doc.getElementById('gratitude-start')){
    const start=doc.createElement('button');start.id='gratitude-start';start.type='button';start.disabled=true;start.setAttribute('aria-label','Start gratitude slideshow');
    const icon=doc.createElement('span');icon.setAttribute('aria-hidden','true');start.append(icon);
    doc.getElementById('gratitude-choice-columns').append(start);
    start.addEventListener('click',()=>doc.getElementById('experienceFrame').contentWindow.postMessage({type:'ci-meditation-command',command:'toggle'},location.origin));
    doc.defaultView.addEventListener('message',event=>{
     if(event.origin!==location.origin||event.source!==doc.getElementById('experienceFrame').contentWindow||event.data?.type!=='ci-meditation-state')return;
     const ready=event.data.state==='ready';start.disabled=false;start.dataset.started=String(!ready);start.tabIndex=ready?0:-1;start.setAttribute('aria-hidden',String(!ready));
    });
   }
   if(doc.title!=='GRATITUDE | Cosmic Intentions')doc.title='GRATITUDE | Cosmic Intentions';
   const titleText=doc.getElementById('capTitleText');if(titleText&&titleText.textContent!=='GRATITUDE')titleText.textContent='GRATITUDE';
   const controls=doc.getElementById('meditationControls');controls.setAttribute('aria-label','New Gratitude controls');
   if(!doc.getElementById('gratitude-slide-counter')){
    const counter=doc.createElement('button');counter.id='gratitude-slide-counter';counter.type='button';counter.hidden=true;
    counter.setAttribute('aria-label','Pause gratitude slideshow');counter.textContent='1/5';
    controls.append(counter);
    const counterStyle=doc.createElement('style');counterStyle.textContent=`
     #meditationControls.gratitude-photo-controls{grid-template-columns:65.25px 65.25px 65.25px;column-gap:18px;row-gap:12px}
     #meditationControls.gratitude-photo-controls [data-lfm-mini-command="forward"]{grid-column:3}
     #gratitude-slide-counter{grid-column:2;grid-row:1;align-self:center;justify-self:center;width:65.25px;aspect-ratio:1;border:7.875px solid #292929;border-radius:50%;padding:0;background:#747474;color:#fff;display:grid;place-items:center;font:800 22px/1.05 Arial,Helvetica,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:.2px;white-space:pre-line;cursor:pointer}
     #meditationControls [data-med-command="menu"]>span:last-child{display:block!important;font:800 12px/1.2 Arial,Helvetica,sans-serif;letter-spacing:.08em;white-space:nowrap;text-align:center;margin-top:6px;color:#fff}
     #gratitude-slide-counter[hidden]{display:none!important}
     #gratitude-slide-counter:focus-visible{outline:2px solid #fff;outline-offset:3px}
    `;doc.head.append(counterStyle);
    counter.addEventListener('click',()=>doc.getElementById('experienceFrame').contentWindow.postMessage({type:'ci-meditation-command',command:'toggle'},location.origin));
    doc.defaultView.addEventListener('message',event=>{
     if(event.origin!==location.origin||event.source!==doc.getElementById('experienceFrame').contentWindow||event.data?.type!=='ci-meditation-state')return;
     const data=event.data,active=data.state!=='ready',slides=data.phase==='slides';
     controls.classList.toggle('gratitude-photo-controls',active);
     counter.hidden=!active;
     const seconds=Math.max(0,Math.ceil((Number(data.remaining)||0)/1000));
     counter.textContent=slides?(/^[1-5]\/5$/.test(data.slideCounter)?data.slideCounter:'1/5'):`${Math.floor(seconds/60)}\n${String(seconds%60).padStart(2,'0')}`;
     const opacity=Math.max(0,Math.min(1,(slides?Number(data.counterOpacity):1)||0));counter.style.opacity=String(opacity);counter.style.pointerEvents=opacity>0?'auto':'none';counter.tabIndex=active&&opacity>0?0:-1;
     counter.setAttribute('aria-hidden',String(!active||opacity===0));counter.setAttribute('aria-label',data.state==='complete'?'Replay gratitude':(data.state==='paused'?'Resume':'Pause')+(slides?' gratitude slideshow':' gratitude countdown'));
    });
   }

   const button=controls.querySelector('[data-med-command="menu"]');
   button.setAttribute('aria-label','GRATITUDE MENU');if(button.querySelector('span:last-child').textContent!=='GRATITUDE MENU')button.querySelector('span:last-child').textContent='GRATITUDE MENU';
   doc.getElementById('meditationMenu').setAttribute('aria-label','New Gratitude choices');
   const session=doc.getElementById('experienceFrame');session.title='GRATITUDE';
   if(!doc.getElementById('gratitude-back')){
    const panel=doc.getElementById('meditationMenu');
    const back=doc.createElement('button');back.id='gratitude-back';back.type='button';back.className='med-control';back.hidden=true;
    back.setAttribute('aria-label','Back to gratitude setup');
    const arrow=doc.createElement('span');arrow.className='med-circle';arrow.textContent='◀';arrow.setAttribute('aria-hidden','true');
    const label=doc.createElement('span');label.textContent='Back';back.append(arrow,label);panel.append(back);
    back.style.cssText='display:grid;margin:24px auto 0;justify-items:center;width:72px';
    back.addEventListener('click',()=>{back.hidden=true;session.src=session.src;});
    let completed=false;
    doc.defaultView.addEventListener('message',event=>{
     if(!newGratitude||event.origin!==location.origin||event.source!==session.contentWindow||event.data?.type!=='ci-meditation-state')return;
     const finished=event.data.state==='complete'&&event.data.phase==='meditation';
     back.hidden=!finished;
     if(finished&&button.getAttribute('aria-expanded')!=='true')button.click();
     else if(completed&&!finished&&event.data.state==='running'&&button.getAttribute('aria-expanded')==='true')button.click();
     completed=finished;
    });
   }

   if(!frames.has(session))session.addEventListener('load',()=>{
    if(!newGratitude)return;
    const url=new URL(session.src,location.origin);
    if(url.pathname==='/players/meditation.html'){url.pathname='/players/new-gratitude-session.html';if(gratitudeModule===1)url.searchParams.set('module','1');url.searchParams.set('panelplay','1');url.searchParams.set('dockcounter','1');session.src=url.href;}
   });
   const url=new URL(session.src,location.origin);
   if(url.pathname==='/players/meditation.html'){url.pathname='/players/new-gratitude-session.html';if(gratitudeModule===1)url.searchParams.set('module','1');url.searchParams.set('panelplay','1');url.searchParams.set('dockcounter','1');session.src=url.href;}
  }
  if(doc.documentElement.classList.contains('ci-review-test')!==enabled)doc.documentElement.classList.toggle('ci-review-test',enabled);
  if(!docs.has(doc)){
   docs.add(doc);
   if(doc.querySelector('.page')){const style=doc.createElement('style');style.id='ci-review-test-style';style.textContent=overlayCss;doc.head.append(style);}
   // Loads, navigation and actual size changes drive inspection. Do not observe
   // every timer/control mutation: that feeds continuous redraws back into sizing.
   doc.addEventListener('click',event=>{const control=event.target.closest('button[data-action],button[data-site-action]');const action=control?.dataset.action||control?.dataset.siteAction;if(features[action])renderFeature(action);schedule();});
  }
  const page=doc.querySelector('.page.active');
  if(page?.id==='page-admin'||page?.id==='page-admin-access')renderFeature('admin');
  if(page&&page.id!=='page-admin'&&page.id!=='page-admin-access'){
   const action=inlinePages[page.id.replace('page-','')];
   if(features[action]){
    renderFeature(action);
    if(pendingDashboard&&doc.defaultView.ciCitadelDashboardReview){pendingDashboard=false;dashboardApi=doc.defaultView.ciCitadelDashboardReview;loadDashboard();}
    if(action==='journal'||action==='goals'||action==='goal-workspace'||action==='daily-habits'||action==='cosmic-library'||action==='action-plan')page.querySelector(':scope > .ci-review-guidance')?.remove();
    if(action!=='cosmic-library'&&action!=='action-plan'&&features[action][2]&&!page.querySelector(':scope > .ci-review-guidance')){const guide=doc.createElement('p');guide.className='ci-review-guidance';guide.textContent=features[action][2];page.prepend(guide);}
    page.querySelectorAll('.ci-goals-add-toggle,.pb-goal-add-save,button[onclick="notesToggleQuickAdd()"],.goal-workspace-entry-save,[data-save-note]').forEach(button=>{if(!button.classList.contains('ci-review-key-action'))button.classList.add('ci-review-key-action');});
   }
  }
  doc.querySelectorAll('iframe').forEach(child=>{
   if(!frames.has(child)){frames.add(child);child.addEventListener('load',schedule);}
   try{if(child.contentDocument?.readyState!=='loading')watchDocument(child.contentDocument);}catch(_){/* A third-party media frame is never inspected. */}
  });
 }

 // Review-only audio attachment: preserve the locked Master Player and timer engine.
 const meditationAudio=new Audio('/players/audio/coming-back-to-yourself-10m.ogg');
 meditationAudio.preload='none';
 let audioSession=null,audioDoc=null,audioGeneration=0;
 function stopMeditationAudio(){audioGeneration++;meditationAudio.pause();meditationAudio.currentTime=0;}
 function attachMeditationAudio(doc){
  const session=doc.getElementById('experienceFrame');
  if(!session||audioDoc===doc)return;
  audioDoc=doc;audioSession=session;
  if(new URLSearchParams(location.search).get('feature')==='meditation'&&!newGratitude){
   doc.querySelector('[data-med-time="10"]')?.click();
   doc.querySelector('[data-med-mode="guided"]')?.click();
  }

  let playbackState='ready';
  const audioButton=doc.createElement('button');audioButton.id='meditation-audio-play';audioButton.type='button';audioButton.textContent='▶ PLAY';audioButton.setAttribute('aria-label','Play guided meditation');
  audioButton.style.cssText='display:block;margin:18px auto;padding:14px 26px;border:3px solid #fff;border-radius:32px;background:#292929;color:#fff;font:800 18px/1.2 Arial,sans-serif;letter-spacing:.08em;cursor:pointer;min-height:52px';
  doc.getElementById('meditationControls').before(audioButton);
  const connectedSession=()=>{const u=new URL(session.src,location.origin);return !newGratitude&&u.pathname==='/players/meditation.html'&&u.searchParams.get('mode')==='guided'&&Number(u.searchParams.get('t'))===10;};
  const buttonState=()=>{
   audioButton.hidden=!connectedSession();audioButton.style.display=audioButton.hidden?'none':'block';
   const label=playbackState==='running'?'Pause':playbackState==='paused'?'Resume':playbackState==='complete'?'Replay':'Play';
   audioButton.textContent=(playbackState==='running'?'Ⅱ ':'▶ ')+label.toUpperCase();audioButton.setAttribute('aria-label',label+' guided meditation');
  };
  audioButton.addEventListener('click',()=>{
   if(playbackState==='running'){session.contentWindow.postMessage({type:'ci-meditation-command',command:'toggle'},location.origin);return;}
   if(playbackState==='ready'||playbackState==='complete')meditationAudio.currentTime=0;
   audioButton.disabled=true;
   meditationAudio.play().then(()=>{
    audioButton.disabled=false;
    if(!connectedSession()){stopMeditationAudio();return;}
    status.textContent='Guided meditation playing.';
    session.contentWindow.postMessage({type:'ci-meditation-command',command:'toggle'},location.origin);
   }).catch(()=>{audioButton.disabled=false;status.textContent='Audio could not start. Use the PLAY button below the image to retry.';});
  });

  const durations=[23.36,23.44,22.32,23.28,23.20,26.32,19.52,20.48,26.56,30.00];
  const timelineLegend=doc.createElement('p');timelineLegend.id='meditation-audio-legend';
  timelineLegend.style.cssText='margin:0 auto 16px;text-align:center;font:700 13px/1.5 Arial,sans-serif;letter-spacing:.03em;color:#fff';
  const narrationKey=doc.createElement('span');narrationKey.textContent='━ Narration';narrationKey.style.color='#f6d27a';
  const silenceKey=doc.createElement('span');silenceKey.textContent='━ Silence';silenceKey.style.color='#b8bec5';
  timelineLegend.append(narrationKey,doc.createTextNode('   ·   '),silenceKey);
  audioButton.after(timelineLegend);
  function paintNarrationRail(){
   timelineLegend.hidden=!connectedSession();timelineLegend.style.display=timelineLegend.hidden?'none':'block';
   if(!connectedSession())return;
   const child=session.contentDocument,svg=child?.querySelector('.ccb-curve'),timer=child?.getElementById('timer');
   if(!svg||!timer)return;
   let group=child.getElementById('narration-rail');
   if(!group){group=child.createElementNS('http://www.w3.org/2000/svg','g');group.id='narration-rail';group.setAttribute('pointer-events','none');svg.append(group);}
   const box=svg.getBoundingClientRect(),circle=timer.getBoundingClientRect();
   if(!box.width||!box.height)return;
   const sx=1920/box.width,sy=1080/box.height;
   const radius=circle.width/2-parseFloat(child.defaultView.getComputedStyle(timer).borderTopWidth)/2;
   const cx=(circle.left+circle.width/2-box.left)*sx,cy=(circle.top+circle.height/2-box.top)*sy;
   const point=seconds=>{
    const x=35+seconds/600*1850,dx=(x-960)/1379;
    let y=1189-296*Math.sqrt(Math.max(0,1-dx*dx));
    const circleX=(x-cx)/(radius*sx);
    if(Math.abs(circleX)<=1)y=Math.min(y,cy-radius*sy*Math.sqrt(Math.max(0,1-circleX*circleX)));
    return [x,y];
   };
   const entries=[];
   for(let i=0;i<10;i++){entries.push([i*60,i*60+durations[i],'narration']);entries.push([i*60+durations[i],(i+1)*60,'silence']);}
   group.replaceChildren();
   for(const [from,to,kind] of entries){
    const path=child.createElementNS('http://www.w3.org/2000/svg','path');
    const points=[];const steps=Math.max(2,Math.ceil((to-from)*2));
    for(let i=0;i<=steps;i++){const [x,y]=point(from+(to-from)*i/steps);points.push((i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2));}
    path.setAttribute('d',points.join(' '));path.setAttribute('fill','none');path.setAttribute('stroke',kind==='narration'?'#f6d27a':'#b8bec5');path.setAttribute('stroke-width','9');
    path.dataset.kind=kind;path.dataset.start=String(from);path.dataset.end=String(to);
    const title=child.createElementNS('http://www.w3.org/2000/svg','title');title.textContent=kind+' '+Math.floor(from/60)+':'+String(Math.floor(from%60)).padStart(2,'0')+'–'+Math.floor(to/60)+':'+String(Math.floor(to%60)).padStart(2,'0');path.append(title);group.append(path);
   }
  }
  session.addEventListener('load',paintNarrationRail);
  doc.defaultView.addEventListener('resize',paintNarrationRail);
  paintNarrationRail();

  const clear=()=>{stopMeditationAudio();playbackState='ready';buttonState();};
  buttonState();
  session.addEventListener('load',clear);
  doc.defaultView.addEventListener('pagehide',clear);
  doc.defaultView.addEventListener('message',event=>{
   if(event.origin!==location.origin||event.source!==session.contentWindow||event.data?.type!=='ci-meditation-state')return;
   const url=new URL(session.src,location.origin),data=event.data;
   playbackState=data.state;buttonState();
   const connected=!newGratitude&&url.pathname==='/players/meditation.html'&&url.searchParams.get('mode')==='guided'&&Number(data.minutes)===10;
   if(!connected||data.state==='ready'||data.state==='complete'){stopMeditationAudio();return;}
   const position=Math.max(0,Math.min(600,600-(Number(data.remaining)||0)/1000));
   if(Math.abs(meditationAudio.currentTime-position)>.8)meditationAudio.currentTime=position;
   if(data.state==='paused'){audioGeneration++;meditationAudio.pause();return;}
   if(data.state==='running'&&meditationAudio.paused){
    const generation=++audioGeneration;
    meditationAudio.play().catch(()=>{
     if(generation!==audioGeneration)return;
     session.contentWindow.postMessage({type:'ci-meditation-command',command:'toggle'},location.origin);
     status.textContent='Audio could not start. Press Play to try again.';
    });
   }
  });
 }
 frame.addEventListener('load',stopMeditationAudio);
 window.addEventListener('pagehide',stopMeditationAudio);

 function inspect(){
  try{
   const doc=frame.contentDocument;if(!doc?.querySelector('.shell'))return;
   watchDocument(doc);
   // The Meditation engine now owns narration on both live and review routes.
   if(!doc.querySelector('#homeView')?.hidden)renderFeature('home');else if(features[playerAction])renderFeature(playerAction);
   const shell=doc.querySelector('.shell');
   const height=Math.ceil(shell.getBoundingClientRect().height)+2;
   // Citadel can be empty after removing its cards and lower navigation box.
   // Keep the normal transition guard for tool pages, while collapsing that space.
   if((height>100||shell.classList.contains('home-mode'))&&(!frame.style.height||Math.abs(height-parseFloat(frame.style.height))>2))frame.style.height=height+'px';
   const message=enabled?'Test improvements on · upper trough removed · hamburger and existing controls retained.':'Original appearance · improvements hidden.';
   if(status.textContent!==message)status.textContent=message;
  }catch(_){status.textContent='The review frame could not be inspected. Reload this private preview.';}
 }
 const dashboard=document.getElementById('citadel-dashboard');
 let dashboardApi=null,dashboardData=null,dashboardView='tasks',dashboardReturn='home',dashboardTrigger=null;
 const entryDrafts={notes:'',journal:''};
 const taskGroupOpen=new Map();
 const groupTodoDrafts=new Map();
 function rememberDraft(){if(dashboardView!=='tasks')entryDrafts[dashboardView]=byId('dashboard-entry-text').value;}
 const byId=id=>document.getElementById(id);
 function say(text){byId('dashboard-state').textContent=text;}
 function option(value,label){const el=document.createElement('option');el.value=value;el.textContent=label;return el;}
 function populateGoals(select){const value=select.value;select.replaceChildren(option('','No goal linked'),...dashboardData.goals.map(goal=>option(goal.id,goal.title)));select.value=dashboardData.goals.some(goal=>goal.id===value)?value:'';}
 function actionChoices(){const select=byId('dashboard-entry-task'),goal=byId('dashboard-entry-goal').value;select.replaceChildren(option('','Whole goal / no specific action'),...dashboardData.tasks.filter(task=>task.goalId===goal&&goal).map(task=>option(task.key,task.text)));select.disabled=!goal;}
 function safeNode(tag,text,className){const el=document.createElement(tag);el.textContent=text;if(className)el.className=className;return el;}
 function showComposer(kind,task){
  setDashboardView(kind==='journal'?'journal':'notes');
  byId('dashboard-entry-goal').value=task?.goalId||'';actionChoices();byId('dashboard-entry-task').value=task?.key||'';
  byId('dashboard-entry-text').focus();
 }
 function taskRows(){
  byId('dashboard-task-list').querySelectorAll('.dashboard-task-group').forEach(group=>taskGroupOpen.set(group.dataset.goalId,group.open));
  const host=byId('dashboard-task-list');host.replaceChildren();const open=dashboardData.tasks.filter(task=>!task.done);
  byId('dashboard-task-count').textContent=`${open.length} open`;
  const tasks=dashboardData.tasks.filter(task=>!task.done||byId('dashboard-completed').checked).sort((a,b)=>Number(a.done)-Number(b.done));
  if(!tasks.length)host.append(safeNode('p',dashboardData.tasks.length?'All caught up. Show completed to review earlier actions.':'No to-dos yet. Add your first action below.','dashboard-empty'));
  const groups=new Map();
  tasks.forEach(task=>{
   if(groups.has(task.goalId))return;
   const group=document.createElement('details');group.className='dashboard-task-group';group.dataset.goalId=task.goalId;
   group.open=taskGroupOpen.get(task.goalId)!==false;
   const summary=document.createElement('summary');
   summary.append(safeNode('span',task.goalTitle||'Personal to-dos','dashboard-group-title'));
   const body=document.createElement('div');body.className='dashboard-group-body';
   const plus=safeNode('button','+','dashboard-goal-add');plus.type='button';
   plus.setAttribute('aria-label','Add a to-do to '+(task.goalTitle||'Personal to-dos'));
   plus.setAttribute('aria-expanded','false');summary.append(plus);
   const form=document.createElement('form');form.className='dashboard-inline-todo';form.hidden=true;
   const label=safeNode('label','Your next action'),input=document.createElement('input');
   input.type='text';input.maxLength=160;input.required=true;input.placeholder='What will you do next?';
   input.value=groupTodoDrafts.get(task.goalId)||'';
   input.addEventListener('input',()=>groupTodoDrafts.set(task.goalId,input.value));
   label.append(input);
   const controls=document.createElement('div'),save=safeNode('button','Add to-do'),cancel=safeNode('button','Cancel');
   controls.className='dashboard-inline-actions';save.type='submit';cancel.type='button';controls.append(save,cancel);form.append(label,controls);body.append(form);
   plus.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();group.open=true;taskGroupOpen.set(task.goalId,true);form.hidden=!form.hidden;plus.setAttribute('aria-expanded',String(!form.hidden));if(!form.hidden)input.focus();});
   cancel.addEventListener('click',()=>{form.hidden=true;plus.setAttribute('aria-expanded','false');plus.focus();});
   form.addEventListener('submit',event=>{event.preventDefault();try{const result=dashboardApi.addTask(input.value,task.goalId);if(result.error){say(result.error);return;}groupTodoDrafts.delete(task.goalId);dashboardData=result;taskGroupOpen.set(task.goalId,true);taskRows();say('To-do added to '+(task.goalTitle||'your personal list')+'.');}catch(_){say('Could not add this to-do. Your text is still here.');}});
   group.append(summary,body);group.addEventListener('toggle',()=>{if(group.isConnected)taskGroupOpen.set(task.goalId,group.open);});
   groups.set(task.goalId,body);host.append(group);
  });
  tasks.forEach(task=>{
   const row=document.createElement('article');row.className='dashboard-task'+(task.done?' is-complete':'');row.dataset.taskKey=task.key;
   const label=document.createElement('label'),check=document.createElement('input');check.type='checkbox';check.checked=task.done;check.setAttribute('aria-label',`Complete: ${task.text}`);
   check.addEventListener('change',()=>{try{const result=dashboardApi.toggle(task.key);if(result.error){check.checked=task.done;say(result.error);return;}dashboardData=result;taskRows();say('Task updated.');}catch(_){check.checked=task.done;say('Could not update this task. Reopen the list and try again.');}});
   label.append(check,safeNode('span',task.text,'dashboard-task-text'));row.append(label);
   if(task.goalId){const actions=document.createElement('div');actions.className='dashboard-row-actions';for(const [kind,text] of [['notes','Add note'],['journal','Journal']]){const button=safeNode('button',text);button.type='button';button.addEventListener('click',()=>showComposer(kind,task));actions.append(button);}row.append(actions);}
   const linked=dashboardData.entries.filter(entry=>entry.taskKey===task.key);linked.forEach(entry=>row.append(safeNode('p',`${entry.cat==='note'?'Journal':'Note'} · ${entry.text}`,'dashboard-linked-entry')));
   groups.get(task.goalId).append(row);
  });
  host.querySelectorAll('.dashboard-task').forEach((row,index)=>row.prepend(safeNode('div',`TO DO #${index+1}`,'dashboard-item-number')));
 }
 function entryRows(){const host=byId('dashboard-entry-list');host.replaceChildren();const entries=dashboardData.entries.filter(entry=>dashboardView==='journal'?entry.cat==='note':entry.cat!=='note').sort((a,b)=>(b.updatedAt||b.ts||0)-(a.updatedAt||a.ts||0));if(!entries.length)host.append(safeNode('p',dashboardView==='journal'?'No journal entries yet. Write your first reflection below.':'No notes yet. Capture your first idea below.','dashboard-empty'));entries.forEach((entry,index)=>{const row=document.createElement('article');row.className='dashboard-entry';row.append(safeNode('div',`${dashboardView==='journal'?'JOURNAL':'NOTE'} #${index+1}`,'dashboard-item-number'),safeNode('p',entry.text),safeNode('p',dashboardData.goals.find(goal=>goal.id===String(entry.goal))?.title||'No goal linked','dashboard-goal'));const task=dashboardData.tasks.find(task=>task.key===entry.taskKey);if(task)row.append(safeNode('p',`Related action · ${task.text}`,'dashboard-goal'));host.append(row);});}
 function setDashboardView(view){rememberDraft();dashboardView=view;if(view!=='tasks')byId('dashboard-entry-text').value=entryDrafts[view];byId('dashboard-title').textContent=view==='tasks'?'Your to-do list':view==='notes'?'Your notes':'Your journal';document.querySelectorAll('[data-dashboard-view]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.dashboardView===view)));byId('dashboard-tasks').hidden=view!=='tasks';byId('dashboard-entries').hidden=view==='tasks';byId('dashboard-add-entry').hidden=view==='tasks';byId('dashboard-entry-heading').textContent=view==='journal'?'Write a journal entry':'Add a note';byId('dashboard-save-entry').textContent=view==='journal'?'Save journal entry':'Save note';if(dashboardData){taskRows();entryRows();}}
 function loadDashboard(){clearTimeout(dashboardLoadTimer);dashboardLoadTimer=0;try{dashboardData=dashboardApi.snapshot();populateGoals(byId('dashboard-task-goal'));populateGoals(byId('dashboard-entry-goal'));actionChoices();byId('dashboard-ready').hidden=false;setDashboardView(dashboardView);say('Your existing actions and entries. Unfinished tasks are highlighted.');if(dashboardView!=='tasks')byId('dashboard-entry-text').focus();}catch(_){say('Your list could not be loaded. Close this dashboard and try again.');}}
 function openDashboard(view){dashboardReturn=current;dashboardTrigger=view==='tasks'?byId('to-do'):view==='journal'?byId('write-journal'):addNote;dashboardData=null;byId('dashboard-ready').hidden=true;byId('dashboard-task-text').value='';setDashboardView(view);say('Loading your existing list…');dashboard.showModal();pendingDashboard=true;clearTimeout(dashboardLoadTimer);dashboardLoadTimer=setTimeout(()=>{if(pendingDashboard&&dashboard.open){pendingDashboard=false;say('Your list could not connect. Close this window and try again.');}},20000);openFeature('action-plan');schedule();}
 byId('close-dashboard').addEventListener('click',()=>dashboard.close());
 dashboard.addEventListener('close',()=>{rememberDraft();pendingDashboard=false;clearTimeout(dashboardLoadTimer);dashboardLoadTimer=0;openFeature(dashboardReturn);dashboardTrigger?.focus();});
 document.querySelectorAll('[data-dashboard-view]').forEach(button=>button.addEventListener('click',()=>setDashboardView(button.dataset.dashboardView)));
 byId('dashboard-completed').addEventListener('change',taskRows);
 byId('dashboard-entry-goal').addEventListener('change',actionChoices);
 byId('dashboard-add-task').addEventListener('submit',event=>{event.preventDefault();try{const result=dashboardApi.addTask(byId('dashboard-task-text').value,byId('dashboard-task-goal').value);if(result.error){say(result.error);return;}dashboardData=result;byId('dashboard-task-text').value='';taskRows();say('To-do added to your existing list.');}catch(_){say('Could not add this to-do. Your text is still here.');}});
 byId('dashboard-add-entry').addEventListener('submit',event=>{event.preventDefault();try{const result=dashboardApi.addEntry({text:byId('dashboard-entry-text').value,kind:dashboardView,goalId:byId('dashboard-entry-goal').value,taskKey:byId('dashboard-entry-task').value});if(result.error){say(result.error);return;}dashboardData=result;entryDrafts[dashboardView]='';byId('dashboard-entry-text').value='';taskRows();entryRows();say('Entry saved on this device using your existing notes store.');}catch(_){say('Could not save this entry. Your text is still here.');}});
 frame.addEventListener('load',()=>{const doc=frame.contentDocument;const shell=doc?.querySelector('.shell');if(shell){new ResizeObserver(schedule).observe(shell);watchDocument(doc);inspect();}});
 document.getElementById('begin').addEventListener('click',()=>openFeature('goals'));
 addNote.addEventListener('click',()=>openDashboard('notes'));

 document.getElementById('to-do').addEventListener('click',()=>openFeature('goal-workspace'));
 window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.source!==frame.contentWindow)return;
  const type=event.data?.type;
  if(type==='ci-gratitude-home'){openFeature('home');return;}
  if(type==='ci-site-menu-toggle'){if(menu.open)menu.close();else menu.showModal();return;}
  if(type==='ci-gratitude-v2-height'&&gratitudeV2){const height=Number(event.data.height);if(Number.isFinite(height)&&height>100)frame.style.height=Math.ceil(height)+'px';return;}
  if(type==='ci-lfm-mode'&&event.data.action!=='super-viz'&&new URL(frame.src,location.origin).pathname==='/players/super-viz-player.html'){openFeature(event.data.action==='citadel'?'home':event.data.action);return;}
  if(type==='ci-lfm-mode'&&['gratitude','new-gratitude'].includes(event.data.action)&&!gratitudeV2){openFeature('gratitude');return;}
  if(type==='ci-lfm-mode'){if(features[event.data.action])playerAction=event.data.action;else if(event.data.action==='citadel')playerAction='home';renderFeature(playerAction);schedule();}
  if(type==='ci-lfm-height'&&Math.abs(Number(event.data.height)+2-parseFloat(frame.style.height||'0'))>2)schedule();
 });
 window.addEventListener('resize',schedule);
 renderFeature('home');
 // First load: start faded, reveal once the layout has settled (same as page changes).
 if(contentCard){contentCard.style.opacity=0;if(orientationCard)orientationCard.style.opacity=0;setTimeout(async()=>{await waitStable(6000);document.documentElement.classList.remove('ci-loading');if(!pageNavigationPending)await Promise.all([fadeContent(1,300),fadeHeader(1,300)]);},300);}
 let initialFeature=new URLSearchParams(location.search).get('feature')||document.body.dataset.initialFeature;if(initialFeature==='goal-workspace')initialFeature='action-plan';
 if(initialFeature&&features[initialFeature]){
  playerAction=initialFeature;
  if(initialFeature==='new-gratitude'||initialFeature==='gratitude'||initialFeature==='super-viz')openFeature(initialFeature);
  else {frame.src='/players/master-player.html?preview=1&start='+encodeURIComponent(initialFeature);renderFeature(initialFeature);}
 }
})();

// Scott 6 Nov 2026 (phones, every page): the page text starts right under the title and stays in a
// column to the LEFT of the ☰ menu and the 5 for its whole height (no text under the 5).
(()=>{
 const frame=document.getElementById('header-admin-note-frame');if(!frame)return;
 let raf=0;const queue=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(fit);};
 function fit(){
  let doc;try{doc=frame.contentDocument;}catch(_){return;}if(!doc)return;
  // Text blocks that start beside the corner buttons (☰, 5, i) keep a right margin clear of them.
  const hosts=[...doc.querySelectorAll('.ci-page-ab1 .ci-admin-page-box-content, .ci-player-owner-instructions > div')];if(!hosts.length)return;
  const btns=['review-menu-trigger','big-five-trigger','ci-info-trigger'].map(id=>document.getElementById(id)).filter(b=>b&&b.offsetWidth);
  if(!(innerWidth<=650&&btns.length)){hosts.forEach(h=>h.style.removeProperty('padding-right'));return;}
  const fr=frame.getBoundingClientRect(),rs=btns.map(b=>b.getBoundingClientRect());
  const left=Math.min(...rs.map(r=>r.left)),bottom=Math.max(...rs.map(r=>r.bottom));
  hosts.forEach(h=>{
   // AB1 is a coloured bubble: shrink the bubble itself (margin) instead of padding its text.
   const bubble=h.closest('.ci-page-ab1'),el=bubble||h,prop=bubble?'margin-right':'padding-right';
   const cur=bubble?(parseFloat(el.style.marginRight)||0):0;
   const hr=el.getBoundingClientRect(),right=fr.left+(bubble?hr.right+cur:h.parentElement.getBoundingClientRect().right);
   if(fr.top+hr.top>=bottom||!hr.height&&!el.offsetParent){el.style.removeProperty(prop);return;}
   el.style.setProperty(prop,Math.max(0,Math.ceil(right-left+10))+'px','important');if(!bubble)h.style.boxSizing='border-box';
  });
 }
 frame.addEventListener('load',()=>{queue();try{new MutationObserver(queue).observe(frame.contentDocument.body,{childList:true,subtree:true});}catch(_){}});
 addEventListener('resize',queue);setInterval(queue,1500);
})();
// Scott 6 Nov 2026 (phones, every page): the icon block (full screen · To Do · Goals · sticker / date card)
// sits in two rows between the personal note and the carousel card. A slot is opened inside the text-box
// frame and the icon block is pulled up into it (negative top margin), so nothing overlaps.
(()=>{
 const frame=document.getElementById('header-admin-note-frame'),sc=document.querySelector('.orientation .shortcuts');if(!frame||!sc)return;
 let raf=0;const queue=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(fit);};
 const clear=doc=>{const had=doc?.getElementById('ci-shortcut-slot');if(had){had.remove();const mount=doc.body.firstElementChild;if(mount)frame.style.height=Math.ceil(mount.getBoundingClientRect().height)+'px';}if(sc.classList.contains('ci-in-slot')){sc.style.removeProperty('margin-top');sc.classList.remove('ci-in-slot');}};/* Scott 2 Jan 2027: only undo our own slot margin — was wiping the Citadel sidebar alignment every 1.5s */
 function fit(){
  let doc;try{doc=frame.contentDocument;}catch(_){return;}
  const note=document.getElementById('header-admin-note');
  if(!(innerWidth<=650&&doc&&note&&!note.hidden&&frame.offsetHeight>20)){clear(doc);return;}
  const anchor=doc.querySelector('.ci-player-personal-e-box')||doc.querySelector('.ci-player-owner-instructions');
  if(!anchor){clear(doc);return;}
  let slot=doc.getElementById('ci-shortcut-slot');
  if(!slot){slot=doc.createElement('div');slot.id='ci-shortcut-slot';slot.setAttribute('aria-hidden','true');}
  if(anchor.nextElementSibling!==slot)anchor.after(slot);
  sc.classList.add('ci-in-slot');
  const h=sc.offsetHeight;slot.style.cssText='height:'+(h+8)+'px;margin:0 0 14px';
  // Grow the text-box frame to its new content height so nothing below the slot is cut off.
  const mount=doc.body.firstElementChild;if(mount){const need=Math.ceil(mount.getBoundingClientRect().height);if(Math.abs(frame.offsetHeight-need)>1)frame.style.height=need+'px';}
  const cur=parseFloat(getComputedStyle(sc).marginTop)||0;
  const natural=sc.getBoundingClientRect().top-cur;
  const target=frame.getBoundingClientRect().top+slot.getBoundingClientRect().top;
  sc.style.setProperty('margin-top',Math.round(target-natural)+'px','important');
 }
 frame.addEventListener('load',()=>{queue();try{new MutationObserver(queue).observe(frame.contentDocument.body,{childList:true,subtree:true});}catch(_){}});
 addEventListener('resize',queue);setInterval(queue,1500);
})();
// Scott 6 Nov 2026: blue "i" under the 5 shows / hides the page instructions (admin text box 1). Hidden until tapped.
(()=>{
 const sc=document.querySelector('.orientation .shortcuts'),frame=document.getElementById('header-admin-note-frame'),note=document.getElementById('header-admin-note');
 if(!sc||!frame)return;
 const btn=document.createElement('button');btn.type='button';btn.id='ci-info-trigger';btn.textContent='i';btn.title='Instructions';
 // Scott 13 Nov 2026: overview shows by default on each page until the member presses
 // HIDE OVERVIEW; after that it stays hidden on that page (blue i still opens it).
 const pageKey=()=>'ci_overview_hidden_'+(new URLSearchParams(location.search).get('feature')||'home');
 const hiddenSaved=()=>{try{return localStorage.getItem(pageKey())==='1';}catch(_){return false;}};
 window.ciHideOverview=()=>{try{localStorage.setItem(pageKey(),'1');}catch(_){}open=false;apply();};
 let open=false;   // Scott 19 Nov 2026: overview texts moved to the INSTRUCTIONS page — never shown on the pages
 btn.style.setProperty('display','none','important');
 const apply=()=>{try{frame.contentDocument.documentElement.classList.toggle('ci-hide-instructions',!open);}catch(_){}
  btn.setAttribute('aria-pressed',String(open));btn.setAttribute('aria-label',open?'Hide overview':'Show overview');
  // Scott 13 Nov 2026: the blue i circle now reads HIDE / OVERVIEW (SHOW / OVERVIEW when closed).
  btn.textContent=(open?'HIDE':'SHOW')+' OVERVIEW';btn.title=open?'Hide overview':'Show overview';queue();};
 btn.addEventListener('click',()=>{if(open)window.ciHideOverview();else{open=true;apply();}});
 frame.addEventListener('load',()=>{open=false;apply();});
 let lastKey=pageKey();setInterval(()=>{const k=pageKey();if(k!==lastKey){lastKey=k;open=false;apply();}},400);
 const mount=()=>{const menu=document.getElementById('review-menu-trigger');const anchor=document.getElementById('ci-back-citadel')||menu;if(anchor&&anchor.parentElement&&anchor.nextElementSibling!==btn)anchor.after(btn);};
 mount();new MutationObserver(mount).observe(sc,{childList:true});
 // Phones: text blocks (AB1, PLAYER INSTRUCTION) may sit beside the corner buttons; the first full-width box
 // below them (personal note, icons, carousel) starts under the i, so nothing wide sits beside the buttons.
 let raf=0;function queue(){cancelAnimationFrame(raf);raf=requestAnimationFrame(fit);}
 function fit(){
  let doc;try{doc=frame.contentDocument;}catch(_){return;}const mount=doc&&doc.body&&doc.body.firstElementChild;if(!mount)return;
  const wide=[...mount.children].find(el=>!el.matches('.ci-page-ab1,.ci-player-owner-instructions')&&el.getClientRects().length);
  mount.querySelectorAll('[data-ci-corner-gap]').forEach(el=>{if(el!==wide){el.style.removeProperty('margin-top');delete el.dataset.ciCornerGap;}});
  if(!wide)return;
  if(innerWidth>650||!btn.offsetWidth){if(wide.dataset.ciCornerGap){wide.style.removeProperty('margin-top');delete wide.dataset.ciCornerGap;}return;}
  const cur=parseFloat(wide.style.marginTop)||0,natural=frame.getBoundingClientRect().top+wide.getBoundingClientRect().top-cur,need=btn.getBoundingClientRect().bottom+10;
  const extra=Math.max(0,Math.round(need-natural));
  if(extra){wide.style.setProperty('margin-top',extra+'px','important');wide.dataset.ciCornerGap='1';}
  else if(wide.dataset.ciCornerGap){wide.style.removeProperty('margin-top');delete wide.dataset.ciCornerGap;}
 }
 addEventListener('resize',queue);setInterval(queue,1500);apply();
})();
// Scott 6 Nov 2026: phones get a fixed bottom tab bar with the Big Five (industry-standard primary navigation).
(()=>{
 const keys=['action-plan','goals','daily-habits','meditation','super-viz'];
 const bar=document.createElement('nav');bar.id='ci-tabbar';bar.setAttribute('aria-label','Main');
 for(const k of keys){const q=document.querySelector('#quick-nav [data-quick-nav="'+k+'"]');if(!q)continue;
  const b=document.createElement('button');b.type='button';b.dataset.tab=k;b.setAttribute('style',q.getAttribute('style')||'');b.innerHTML=q.innerHTML;b.setAttribute('aria-label',q.getAttribute('aria-label')||k);
  if(!b.querySelector('span')){const s=document.createElement('span');s.textContent=q.getAttribute('aria-label')||k;b.append(s);}
  b.addEventListener('click',()=>{const t=document.querySelector('#quick-nav [data-quick-nav="'+k+'"]');if(t)t.click();});bar.append(b);}
 if(!bar.children.length)return;
 document.body.append(bar);document.body.classList.add('has-tabbar');
})();
// Scott 2 Jan 2027: blue-hair meditating person (no wordmark) in the upper-left corner, 40×40 (was 80).
(()=>{try{if(document.getElementById('ci-corner-logo'))return;const a=document.createElement('a');a.id='ci-corner-logo';a.href='?';a.title='Citadel';a.setAttribute('aria-label','Citadel');
 a.innerHTML='<img src="/images/ci-logo-person.webp" alt="" width="40" height="40" decoding="async" style="display:block;width:40px;height:40px">';
 a.style.cssText='position:absolute;top:8px;left:8px;width:40px;height:40px;z-index:50;display:block';
 a.addEventListener('click',e=>{if(typeof window.__ciOpenFeature==='function'){e.preventDefault();try{window.__ciOpenFeature('home');}catch(_){location.href='?';}}});
 document.body.append(a);/* Scott 2 Jan 2027: logo measured to sit level with the page title (signed-in pages can push the title down) */const lv=()=>{try{const t=document.getElementById('feature-title');if(!t||!t.offsetParent)return;const r=t.getBoundingClientRect();const top=Math.max(4,Math.round(r.top+scrollY+r.height/2-20));if(a.style.top!==top+'px')a.style.top=top+'px';}catch(_){}};lv();setInterval(lv,1000);addEventListener('resize',lv);/* phones: the title sits in the corner, so the page starts below the logo */const st=document.createElement('style');st.textContent='main{padding-top:0!important}.orientation{padding-top:46px!important}@media (max-width:760px){html body main .orientation{padding-top:4px!important}#feature-title{margin-left:24px!important;margin-top:26px!important}html body .orientation .shortcuts>#review-menu-trigger{top:50px!important}#ci-side-panel{margin-top:62px!important}}'/* Scott 2 Jan 2027: CITADEL level with the logo, everything below moves up; 30px space at the top */;document.head.append(st);}catch(_){}})();

// Scott 2 Jan 2027: top-right toolbar level with the title — [day/night/kids] [full screen] [menu], smaller buttons, menu at the far right.
(()=>{try{if(document.getElementById('ci-top-tools'))return;const mb=document.getElementById('review-menu-trigger');if(!mb)return;
 const bar=document.createElement('div');bar.id='ci-top-tools';
 const st=document.createElement('style');st.textContent='#ci-top-tools{position:absolute;right:12px;top:8px;display:flex;gap:8px;z-index:50}#ci-top-tools button{width:34px;height:34px;border-radius:50%;border:3px solid #0b2a5b;background:#fff;color:#0b2a5b;display:grid;place-items:center;padding:0;cursor:pointer;font:700 15px/1 Arial,sans-serif;box-sizing:border-box}#ci-top-tools svg{width:16px;height:16px}html body .orientation #review-menu-trigger{display:none!important}';document.head.append(st);
 const T=[['dark','☾','Night'],['light','☀','Day'],['kids','★','Kids']];
 const cur=()=>{try{return localStorage.getItem('ci_theme')||'dark';}catch(_){return 'dark';}};
 const th=document.createElement('button');th.type='button';th.id='ci-theme-btn';
 const paint=()=>{const t=T.find(x=>x[0]===cur())||T[0];th.textContent=t[1];th.title=t[2]+' colours — tap for the next';th.setAttribute('aria-label',t[2]+' colours. Tap to change');};
 th.onclick=()=>{const i=T.findIndex(x=>x[0]===cur());const n=T[(i+1)%T.length][0];try{localStorage.setItem('ci_theme',n);}catch(_){}const walk=w=>{try{w.document.documentElement.setAttribute('data-theme',n);}catch(_){return}for(let k=0;k<w.frames.length;k++)walk(w.frames[k]);};walk(window);paint();};
 const fs=document.createElement('button');fs.type='button';fs.title='Full screen';fs.setAttribute('aria-label','Full screen');
 fs.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
 fs.onclick=()=>{if(window.ciToggleFullscreen)window.ciToggleFullscreen();else{const r=document.documentElement;(r.requestFullscreen||r.webkitRequestFullscreen)?.call(r);}};
 const mn=document.createElement('button');mn.type='button';mn.title='Menu';mn.setAttribute('aria-label','Open site menu');
 mn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
 mn.onclick=()=>mb.click();
 bar.append(th,fs,mn);document.body.append(bar);paint();
 /* iPhone / home-screen app: no full screen there, so hide that button */
 if(!(document.fullscreenEnabled||document.webkitFullscreenEnabled)||matchMedia('(display-mode: standalone)').matches)fs.style.display='none';
 /* level with the page title, like the logo */
 const lv=()=>{try{const t=document.getElementById('feature-title');if(!t||!t.offsetParent)return;const r=t.getBoundingClientRect();const top=Math.max(4,Math.round(r.top+scrollY+r.height/2-17));if(bar.style.top!==top+'px')bar.style.top=top+'px';
  /* Scott 2 Jan 2027: centred above the date box (sidebar panel) */const sp=document.getElementById('ci-side-panel');if(innerWidth>650&&sp&&sp.offsetParent){const pr=sp.getBoundingClientRect();const L=Math.round(pr.left+scrollX+pr.width/2-bar.offsetWidth/2)+'px';if(bar.style.left!==L){bar.style.left=L;bar.style.right='auto';}}else{bar.style.left='';bar.style.right='';}}catch(_){}};
 lv();setInterval(lv,500);addEventListener('resize',lv);}catch(_){}})();
// Scott 2 Jan 2027: "What do you want to do?" — only the MENU button stays; the other shortcut circles are removed (still in the page so the card-title icons keep working).
(()=>{try{const st=document.createElement('style');st.id='ci-qn-menu-only';st.textContent='#quick-nav [data-quick-nav]:not([data-quick-nav="menu"]){display:none!important}#quick-nav .qn-row{display:flex!important;justify-content:center!important}';document.head.append(st);}catch(_){}})();
