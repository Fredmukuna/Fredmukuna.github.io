/* Puts the saved words, photos and videos in place, then starts the page.
   Notes, likes and comments are here too. If the saved copy cannot be reached, the page starts with what is written in index.html. */
(()=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),okLink=u=>/^(https?:|mailto:)/i.test(u||'')?u:'#',okSrc=u=>/^(https:\/\/[^"'\s]+|[\w.-]+\.(jpg|jpeg|png|webp|gif|mp4|webm|mov))$/i.test(u||'')?u:'';
/* ---------- words: [name, size, where]. "ME." means the list at the top of index.html ---------- */
const star=ME.skills.flatMap((k,i)=>[[`k${i}t`,'h2',`ME.skills.${i}.title`],[`k${i}x`,'p',`ME.skills.${i}.text`],...k.stars.flatMap((s,j)=>s[0]?[[`k${i}s${j}`,'s',`ME.skills.${i}.stars.${j}.0`],[`k${i}n${j}`,'p',`ME.skills.${i}.stars.${j}.3`]]:[]),...k.links.flatMap((l,j)=>[[`k${i}l${j}`,'s',`ME.skills.${i}.links.${j}.0`],[`k${i}u${j}`,'p',`ME.skills.${i}.links.${j}.1`]])]);
const SPEC=[
 {id:'top',n:'Name and small photo',box:'.head',keep:1,w:[['name','h2','ME.name'],['place','p','ME.place']],help:'Your name, your town and country, and the small photo at the top.',m:'img',at:'.logo img',photo:1},
 {id:'menu',n:'Menu and buttons',box:'.head',keep:1,w:[['c','s','.head .pill'],...$$('.side a').map((_,i)=>[`m${i}`,'s',`.side a@${i}`]),['f','s','.film .pill'],['r','s','#run'],['x','s','#wipe']],help:'The small words people press.'},
 {id:'home',n:'First page',box:'.hero',keep:1,w:[['h','h','hero'],['p','p','.hero h1 small']]},
 {id:'cards',n:'Photo cards',box:'.strip',w:[['p','p','.strip .note'],...ME.fields.map((_,i)=>[`t${i}`,'s',`ME.fields.${i}.title`])],m:'cards',photo:1,help:'These photos move across under the first page.'},
 {id:'tools',n:'What I build with',box:'.tools',w:[['p','p','.tools .m'],['l','p','list ME.tools']],help:'Put a comma between the names.'},
 {id:'intro',n:'Introduction',box:'.intro',w:[['a','h2','.intro .big@0'],['b','h2','.intro .big@1'],['c','p','.intro .m@0/last'],['d','p','.intro .m@1/last']]},
 {id:'wide',n:'Wide photo',box:'.wide',m:'figs',one:1},
 {id:'real',n:'V2 board',box:'.real',w:[['h','h2','.real h2'],['p','p','.real p']],m:'figs'},
 {id:'robot',n:'Robot video',box:'.film',m:'film',one:1,help:'One video that plays by itself. The words show under it on phones.'},
 {id:'bench',n:'On the bench',box:'.bench',w:[['h','h','.bench h2']],m:'figs'},
 {id:'play',n:'Drive my robot',box:'.play',w:[['h','h','.play h2'],['p','p','.play .how2']]},
 {id:'sites',n:'Websites',box:'.sites',m:'sites',photo:1,links:1,help:'Each picture is one website.'},
 {id:'skills',n:'Skills',box:'.sky',w:[['h','p','.sky h2/first'],...star],help:'Leave a skill’s name empty to take its star away.'},
 {id:'trip',n:'Lusaka',box:'.trip',w:[['h','h','.tp h2'],['w','h','.wt h3'],['p','p','.wt p']],m:'figs',sel:'figure:not(.won)'},
 {id:'win',n:'Winner photo',box:'.trip',inside:1,m:'figs',sel:'.won',one:1,photo:1},
 {id:'fly',n:'The flight',box:'.fly',w:[['a','h','fly 0'],['b','h','fly 1'],['c','h','fly 2']],help:'You can change the names or hide this part. The plane keeps flying the same way.'},
 {id:'gen',n:'Geneva',box:'.gen',w:[['h','h','#gw']],m:'figs',sel:'#r6 figure'},
 {id:'award',n:'Award',box:'.award',w:[['h','h','.award h2'],['t','h2','.award h3'],['p','p','.award .tx p']],m:'figs',one:1},
 {id:'quote',n:'Quote',box:'.quote',w:[['h','h2','ME.statement']]},
 {id:'me',n:'About me',box:'.ab.me',late:1,w:[['h','h2','ME.about.0.title'],['p','p','ME.about.0.text']],m:'about 0',one:1,photo:1},
 {id:'free',n:'Robotics',box:'.ab.free',late:1,w:[['h','h2','ME.about.1.title'],['p','p','ME.about.1.text']],m:'about 1',one:1,photo:1},
 {id:'notes',n:'Words above the notes',box:'.ab.notes',late:1,w:[['h','h','ME.about.2.title'],['p','p','ME.about.2.text']]},
 {id:'orbit',n:'Space and Earth',box:'.ab.orbit',late:1,w:[['h','h','ME.about.3.title'],['p','p','ME.about.3.text']]},
 {id:'end',n:'Contact',box:'.end',keep:1,w:[['h','h','.end h2'],['e','p','ME.email'],['gn','s','ME.socials.0.0'],['g','p','ME.socials.0.1'],['bn','s','ME.socials.1.0'],['b','p','ME.socials.1.1'],...ME.icons.flatMap((_,i)=>[[`i${i}n`,'s',`ME.icons.${i}.0`],[`i${i}`,'p',`ME.icons.${i}.1`]])],help:'Your email, the links at the bottom of the page, then the four icons. Paste each link under its name.'},
 {id:'faces',n:'Changing faces',box:'.foot',keep:1,m:'faces',photo:1,face:1,help:'Add a photo and move it until the face fills the oval. It is turned into dots for you.'}];
/* ---------- read and write one piece of words ---------- */
const lines=e=>{let t='';for(const n of e.childNodes)t+=n.nodeName=='BR'?'\n':n.textContent;return t.trim()},put=(e,t)=>{e.textContent='';t.split('\n').forEach((x,i)=>{if(i)e.append(document.createElement('br'));e.append(x)})};
const path=p=>{const k=p.slice(3).split('.'),l=k.pop();return[k.reduce((o,x)=>o[x],ME),l]};
const node=t=>{const[q,part]=t.split('/'),[s,i]=q.split('@'),e=$$(s)[+i||0];if(!e)return[];if(!part)return[e];const l=[...e.childNodes].filter(n=>n.nodeType==3&&n.textContent.trim());return[e,part=='last'?l.at(-1):l[0]]};
function get(t){if(t.startsWith('fly '))return $$('.fp h2')[+t.slice(4)].textContent;if(t=='hero')return $$('.hero h1 b').map(b=>b.textContent.trim()).join(' ');if(t.startsWith('list ')){const[o,k]=path(t.slice(5));return o[k].join(', ')}if(t.startsWith('ME.')){const[o,k]=path(t);return o[k]}const[e,n]=node(t);return n?n.textContent.trim():e?lines(e):''}
function set(t,v){v=String(v);if(t.startsWith('fly ')){const i=+t.slice(4);$$('.fp h2')[i].textContent=$$('.legs span')[i].textContent=v;return}if(t=='hero'){const b=$$('.hero h1 b span'),w=v.split(/\s+/).filter(Boolean),n=b.length;b.forEach((s,i)=>{const x=i<n-1?w[i]||'':w.slice(n-1).join(' ');s.textContent=x;s.parentElement.style.display=x?'':'none'});return}
 if(t.startsWith('list ')){const[o,k]=path(t.slice(5));o[k]=v.split(',').map(x=>x.trim()).filter(Boolean);if(!o[k].length)o[k]=[' '];return}if(t.startsWith('ME.')){const[o,k]=path(t);if(/icons\.\d+\.0$/.test(t))return;if(/(socials|links|icons)\.\d+\.1$/.test(t)){if(v)o[k]=okLink(v)}else if(!/^ME\.(socials|email|name|place)/.test(t)||v)o[k]=v;return}
 const[e,n]=node(t);if(!e)return;if(n)n.textContent=v?v+' ':'';else put(e,v);if(!v.trim()&&!n)e.style.display='none'}
/* ---------- read and write photos and videos ---------- */
const figsOf=s=>$$(s.sel||'figure',$(s.box)),cut=x=>x.replace(location.href.replace(/[^/]*$/,''),'');
const from=(img,c)=>({src:img.getAttribute('src'),c:c||'',alt:img.alt||'',a:+(img.naturalWidth/img.naturalHeight||1).toFixed(3)});
const READ={figs:s=>figsOf(s).map(f=>from($('img',f),$('figcaption',f)?.textContent)),img:s=>[from($(s.at),'')],
 cards:()=>ME.fields.flatMap(f=>(f.photos||[]).map(([src,c])=>({src,c}))),film:()=>[{src:'film60.mp4',v:1,c:'The Wheel-Leg film',a:1.778,poster:'scene0.jpg'}],
 sites:()=>ME.projects.filter(p=>p.site).map(p=>({src:p.image,c:p.title,t:p.text,u:p.url,k:p.kind,p:p.part,w:p.with,r:p.repo||'',b:p.site})),about:(s,i)=>[{src:ME.about[i].image,c:''}],faces:()=>Array.from({length:10},(_,i)=>({src:`face${i}.webp`,c:'',f:i}))};
let videos=0;
function media(f,m,s){const old=$('img,video',f);let e;if(m.v){videos=1;e=document.createElement('video');e.src=okSrc(m.src);e.muted=e.loop=e.playsInline=true;e.setAttribute('muted','');e.preload='metadata';e.setAttribute('aria-label',m.c||'Video')}else{e=document.createElement('img');e.src=okSrc(m.src);e.alt=m.alt||m.c||'';e.loading='lazy'}old.replaceWith(e);
 let c=$('figcaption',f);if(c){c.textContent=m.c||'';if(!m.c)c.style.visibility='hidden'}const z=+m.s||1;if(m.a&&(f.style.getPropertyValue('--a')||s.id=='trip'))f.style.setProperty('--a',Math.min(2,Math.max(.6,m.a))*(s.id=='trip'?z:1));if(s.id=='gen'&&z!=1)f.style.zoom=z;if(f.classList.contains('ph')){if(m.cut)e.style.aspectRatio=m.a;if(z<1)f.style.width=z*100+'%'}}
const WRITE={figs:(s,l)=>{const o=figsOf(s);if(s.one){if(!l.length)o[0].style.display='none';else media(o[0],l[0],s);return}const mark=document.createComment('');o.at(-1).after(mark);const made=l.map((m,i)=>{const f=o[i%o.length].cloneNode(true);media(f,m,s);return f});o.forEach(f=>f.remove());mark.before(...made);if(!calm){if(s.id=='trip')$('.trip').style.height=l.length*75+140+'vh';if(s.id=='gen')$('.gen').style.height=l.length*85+110+'vh'}},
 img:(s,l)=>{if(l[0])$(s.at).src=okSrc(l[0].src);else $(s.at).style.display='none'},
 cards:(s,l)=>{const f=ME.fields.filter(x=>!x.map);if(!l.length)return;f.forEach(x=>x.photos=[]);for(let i=0;i<Math.max(l.length,f.length);i++){const m=l[i%l.length];f[i%f.length].photos.push([okSrc(m.src),m.c||''])}},
 film:(s,l)=>{const m=l[0];if(!m)return $('.film').classList.add('off');if(m.src=='film60.mp4')return;window.FILM=okSrc(m.src);ME.film=[{title:m.c||'',a:0,b:1e9,x:50,text:''}];$('#still').style.display='none'},
 sites:(s,l)=>{const old=ME.projects.filter(p=>p.site),rest=ME.projects.filter(p=>!p.site),col=[['#f2ae1e',1],['#0f3b2f'],['#2dd4bf',1],['#16267a'],['#70384e'],['#cf7a2b',1]];if(!l.length)return $('.sites').classList.add('off');ME.projects=[...l.map((m,i)=>{const b=old.find(p=>p.image==m.src)||old.find(p=>p.url&&p.url==m.u)||{kind:'Website',part:'',with:'',site:col[i%6][0],dark:col[i%6][1]};const bg=/^#[0-9a-f]{6}$/i.test(m.b||'')?m.b:b.site,L=[1,3,5].reduce((q,j,x)=>q+parseInt(bg.slice(j,j+2),16)*[.3,.59,.11][x],0);return{...b,title:m.c||'',text:m.t||'',url:okLink(m.u),image:okSrc(m.src),kind:m.k??b.kind,part:m.p??b.part,with:m.w??b.with,repo:m.r==null?b.repo:m.r?okLink(m.r):'',site:bg,dark:bg==b.site?b.dark:L>135}}),...rest]},
 about:(s,l,i)=>{if(l[0])ME.about[i].image=okSrc(l[0].src)},faces:(s,l)=>{if(l.length)window.FACE_ORDER=l.map(m=>m.d?[m.d,.5]:m.f).filter(n=>n!=null)}};
const run=(T,s,...a)=>{const[k,i]=s.m.split(' ');return T[k](s,...a,...(i?[+i]:[]))};
/* how far down the page someone went: the parts, top to bottom */
const ORDER=['home','cards','intro','real','robot','bench','play','sites','skills','trip','gen','award','me','notes','end'];
/* the first version of every part */
window.EDIT={read:()=>SPEC.map(s=>({id:s.id,n:s.n,help:s.help||'',keep:s.keep||s.inside||0,one:s.one||0,photo:s.photo||0,links:s.links||0,face:s.face||0,g:ORDER.indexOf(s.id)+1,w:(s.w||[]).map(([k,z,t])=>[k,z,get(t)]),m:s.m?run(READ,s):null}))};
const off=s=>{const e=$(s.box);if(e){e.classList.add('off');e.setAttribute('aria-hidden','true')}};
function apply(page){const S=page&&page.s||{};for(const s of SPEC){const d=S[s.id];if(!d)continue;try{if(d.w)for(const[k,,t]of s.w||[])if(k in d.w)set(t,d.w[k]);if(d.m&&s.m)run(WRITE,s,d.m);if(d.off&&!s.keep&&!s.late)off(s);if(d.x?.length&&!s.late){const e=document.createElement('section');e.className='more';e.innerHTML=d.x.filter(Boolean).map(t=>`<p>${esc(t)}</p>`).join('');$(s.box).after(e)}}catch(e){console.warn('Could not change',s.id,e)}}return S}
function after(S){for(const s of SPEC)if(s.late&&S[s.id]){if(S[s.id].off)off(s);const x=S[s.id].x;if(x?.length)for(const t of x)if(t)$(s.box+' p').append(document.createElement('br'),document.createElement('br'),t)}
 if(videos||$('.nr video')){/* give videos the same size rules as photos */for(const sh of document.styleSheets){let R;try{R=sh.cssRules}catch{continue}const go=(o,l)=>{for(let i=l.length-1;i>=0;i--){const r=l[i];if(r.cssRules&&r.media)go(r,r.cssRules);else if(r.selectorText&&/(figure|\.ph|\.tp|\.reel6|\.nr|\.won)[^,]* img/.test(r.selectorText))o.insertRule(r.cssText.replace(r.selectorText,r.selectorText.replace(/ img/g,' video')),i+1)}};go(sh,R)}
  const io=new IntersectionObserver(v=>v.forEach(x=>x.isIntersecting?x.target.play().catch(()=>{}):x.target.pause()),{rootMargin:'20%'});$$('figure video').forEach(v=>io.observe(v))}}
/* ---------- notes, likes and comments ---------- */
let NOTES=null,me=window.VISITOR||'',you='';try{me=localStorage.fredVisitor||(localStorage.fredVisitor=crypto.randomUUID());you=localStorage.fredName||''}catch{me=crypto.randomUUID()}
const ask=(fn,b,ms=9000)=>{const c=new AbortController,t=setTimeout(()=>c.abort(),ms);return fetch(SB.url+'/rest/v1/rpc/'+fn,{method:'POST',signal:c.signal,headers:{apikey:SB.key,'Content-Type':'application/json'},body:JSON.stringify(b)}).then(async r=>{const j=await r.json();if(!r.ok)throw j;return j}).finally(()=>clearTimeout(t))};
const day=d=>d?new Date(d+(d.length==10?'T12:00':'')).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):'';
const heart='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.6 2.5 12 2.5 8.6 2.5 5.8 4.7 4 7 4c2 0 3.8 1.1 5 3 1.200-1.900 3-3 5-3 2.300 0 4.500 1.800 4.500 4.600 0 3.400-2.500 7-9.500 11.900z"/></svg>',bub='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4.500h16v11.500H11l-5 4v-4H4z"/></svg>';
const who=n=>{const s=n.names,o=n.likes-s.length;return!n.likes?'Be the first to like this':!s.length?n.likes+(n.likes==1?' person likes this':' people like this'):'Liked by '+s.map(x=>`<b>${esc(x)}</b>`).join(', ')+(o>0?` and ${o} more`:'')};
const acts=n=>{const c=n.comments.filter(c=>c.ok).length;return`<div class="act"><button class="${n.liked?'liked':''}" data-like="${n.id}" aria-pressed="${n.liked}" aria-label="Like this note, ${n.likes} so far">${heart}${n.likes}</button><button data-talk="${n.id}">${bub}${c?c+(c==1?' comment':' comments'):'Comment'}</button></div><p class="who">${who(n)}</p>`};
const pic=n=>n.kind=='video'?`<video src="${esc(okSrc(n.media))}" muted loop playsinline preload="metadata" aria-label="${esc(n.words)}"></video>`:`<img src="${esc(okSrc(n.media))}" alt="${esc(n.words)}" loading="lazy">`;
window.noteList=()=>NOTES&&NOTES.map(n=>{const w=[n.place,day(n.date)].filter(Boolean).join(', ');return`<figure style="--a:${Math.min(1.7,Math.max(.6,n.ratio))}">${pic(n)}<figcaption>${esc(n.words)}${w?`<small>${esc(w)}</small>`:''}</figcaption><div class="ax" id="n${n.id}">${acts(n)}</div></figure>`}).join('');
const redo=n=>{const e=$('#n'+CSS.escape(n.id));if(e)e.innerHTML=acts(n)},find=id=>NOTES.find(n=>n.id==id);
const remember=n=>{you=n;try{localStorage.fredName=n}catch{}};let open_,liking;
const sorry=e=>e&&e.hint=='slow_down'?'That was a lot at once. Please wait a few minutes and try again.':'That did not go through. Please check your internet and try again.';
function talk(){const n=open_,b=$('#talk .tk'),t=$('textarea',b)?.value||'';b.innerHTML=`<header><h2>Comments</h2><button class="pill" data-shut>Close</button></header>${pic(n)}<p>${esc(n.words)}</p><ul>${n.comments.map(c=>`<li class="${c.ok?'':'wait'}"><b>${esc(c.name)}</b> <time>${esc(day(c.at))}</time><p>${esc(c.body)}</p>${c.ok?'':`<small>${esc(ME.name.split(' ')[0])} will check this before others see it</small>`}</li>`).join('')||'<li>No comments yet. Write the first one.</li>'}</ul><form><label>Your name<input name="n" required maxlength="30" autocomplete="given-name" value="${esc(you)}"></label><label>Your comment<textarea name="t" required maxlength="300">${esc(t)}</textarea></label><label class="trap" aria-hidden="true">Website<input name="s" tabindex="-1" autocomplete="off"></label><p class="bad" role="alert"></p><button class="pill">Send comment</button></form>`}
async function like(n,name){const on=!n.liked,was={...n,names:[...n.names]};n.liked=on;n.likes+=on?1:-1;if(on&&name)n.names=[name,...n.names].slice(0,3);if(!on&&you)n.names=n.names.filter(x=>x!=you);redo(n);try{n.likes=await ask('like_note',{p_note:n.id,p_visitor:me,p_name:name||'',p_on:on});redo(n)}catch(e){Object.assign(n,was);redo(n);$('#n'+CSS.escape(n.id)+' .who').textContent=sorry(e)}}
function social(){document.body.insertAdjacentHTML('beforeend',`<dialog id="talk" aria-label="Comments"><div class="tk"></div></dialog><dialog id="hi" aria-label="Like this note"><form method="dialog"><h2>Add your name?</h2><p>It will show under the note.</p><label>Your name<input name="n" maxlength="30" autocomplete="given-name"></label><div><button class="pill" value="name">Like with my name</button><button class="pill" value="no">Like without it</button></div></form></dialog>`);
 document.addEventListener('click',e=>{const q=k=>e.target.closest(k);let b;if(b=q('[data-like]')){const n=find(b.dataset.like);if(n.liked||you)like(n,you);else{liking=n;$('#hi').returnValue='';$('#hi').showModal()}}else if(b=q('[data-talk]')){open_=find(b.dataset.talk);$('#talk .tk').innerHTML='';talk();$('#talk').showModal()}else if(q('[data-shut]')||e.target.id=='talk')$('#talk').close()});
 $('#hi').addEventListener('close',()=>{const v=$('#hi').returnValue,i=$('#hi input'),n=i.value.trim();if(!v||!liking)return;if(v=='name'&&n)remember(n);like(liking,v=='name'?n:'')});
 $('#talk').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,d=new FormData(f),nm=d.get('n').trim(),t=d.get('t').trim(),n=open_;if(!nm||!t)return;const b=$('button',f);b.disabled=true;try{const ok=await ask('add_comment',{p_note:n.id,p_visitor:me,p_name:nm,p_body:t,p_site:d.get('s')||''});remember(nm);n.comments.push({name:nm,body:t,at:new Date().toISOString(),ok});$('textarea',f).value='';talk();redo(n);$('#talk li:last-child').scrollIntoView({block:'center'})}catch(x){b.disabled=false;$('.bad',f).textContent=sorry(x)}})}
/* ---------- count visits: no names, no exact places ---------- */
function count(){let ls;try{ls=localStorage;if(location.hash=='#notme'){ls.fredNotMe=1;history.replaceState(0,'','./');const n=document.createElement('p');n.textContent='Visits from this phone or computer are not counted any more.';n.style.cssText='position:fixed;z-index:99;left:50%;bottom:30px;transform:translateX(-50%);margin:0;background:#f8f7f4;color:#000;padding:14px 22px;border-radius:14px;font-size:17px;line-height:1.3';document.body.append(n);setTimeout(()=>n.remove(),7000)}if(ls.fredNotMe)return}catch{return}
 if(navigator.webdriver||navigator.globalPrivacyControl||navigator.doNotTrack=='1')return;const day=new Date().toDateString(),back=!!ls.fredSeen&&ls.fredSeen!=day;ls.fredSeen=ls.fredSeen||day;
 const id=crypto.randomUUID(),boxes=ORDER.map(i=>$(SPEC.find(s=>s.id==i).box));let from='',far=0,sent=-1,t;try{const u=new URL(document.referrer);if(u.host!=location.host)from=u.host}catch{}const q=new URLSearchParams(location.search).get('from');if(q)from=q;
 const look=()=>boxes.forEach((b,i)=>{if(b&&i>=far&&!b.classList.contains('off')&&b.getBoundingClientRect().top<innerHeight*.6)far=i+1}),send=()=>{look();if(far==sent)return;sent=far;fetch(SB.url+'/rest/v1/rpc/visit',{method:'POST',keepalive:true,headers:{apikey:SB.key,'Content-Type':'application/json'},body:JSON.stringify({p_id:id,p_visitor:me,p_device:matchMedia('(pointer:coarse)').matches?'phone':'computer',p_source:from,p_back:back,p_depth:far})}).catch(()=>{})};
 setTimeout(send,2500);addEventListener('scroll',()=>{t=t||setTimeout(()=>{t=0;look();if(far-sent>1)send()},3000)},{passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden&&sent>=0)send()})}
/* ---------- start ---------- */
let begun=0;function begin(d,save){if(begun)return;begun=1;let S={};if(d){NOTES=d.notes||null;S=apply(d.page)}
 document.body.append(Object.assign(document.createElement('script'),{textContent:$('#main').textContent}));window.BLOCKS&&BLOCKS();after(S);if(NOTES)social();if(window.SB)count();const f=document.createElement('script');f.src='footer.js?v=23';document.body.append(f)}
if(window.HOLD)return;
let old=null;try{old=JSON.parse(localStorage.fredSite||'null')}catch{}
const go=window.EARLY||(window.SB?ask('get_site',{p_visitor:me},6000):Promise.reject());
go.then(d=>{try{localStorage.fredSite=JSON.stringify(d)}catch{}begin(d)}).catch(()=>begin(old));
setTimeout(()=>begin(old),old?1500:3000);
})();
