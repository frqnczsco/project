{
const ITEMS=[],BY={};
U.forEach((u,n)=>['w','s'].forEach(k=>{u[k]=u[k].map((x,i)=>{const o={id:n+k+i,u:n,k,la:x[0],am:x[1],it:x[2]};ITEMS.push(o);BY[o.id]=o;return o})}));
const FAM=[['l',0x1208],['m',0x1218],['s',0x1230],['b',0x1260],['n',0x1290],['t',0x1270],['r',0x1228],['k',0x12A8],['d',0x12F0],['g',0x1308],['f',0x1348],['w',0x12C8],['y',0x12E8],['z',0x12D8],['h',0x1200],['sh',0x1238],['ch',0x1278],['ñ',0x1298],['j',0x1300],['q',0x1240],['ṭ',0x1320],["ch'",0x1328],["ts'",0x1338],['p',0x1350],['v',0x1268],['',0x12A0]];
const VOW=['ä','u','i','a','e','ə','o'];
const syl=(f,v)=>[String.fromCharCode(f[1]+v),f[0]+(v==0&&(f[0]==''||f[0]=='h')?'a':VOW[v])];


// ---------- Utilità
const $=s=>document.querySelector(s),main=$('#main'),box=$('#lesson');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const cap=s=>s[0].toUpperCase()+s.slice(1);
const num=(x,d=0)=>Number.isFinite(+x)?+x:d;

// ---------- Progressi: copia nel browser + account. items[id] = [livello, giorno del ripasso, errori]
const KEY='amarico-v1',SET={goal:30,am:true,name:'Marco',f:false,voice:'auto',hear:true,at:0};
const blank=(ep=0)=>({ep,days:{},done:{},items:{},best:0,set:{...SET}});
const clean=r=>{const s=blank(num(r?.ep));s.best=num(r?.best);for(const k of['days','done'])for(const i in r?.[k]||{})s[k][i]=num(r[k][i]);
  for(const k in r?.items||{})if(BY[k])s.items[k]=[0,1,2].map(i=>num(r.items[k]?.[i]));
  const t=r?.set;if(t)s.set={goal:num(t.goal,30),am:t.am!==false,name:String(t.name||'Marco').slice(0,20),f:!!t.f,voice:String(t.voice||'auto'),hear:t.hear!==false,at:num(t.at)};return s};
const merge=(a,b)=>{if(a.ep!=b.ep)return a.ep>b.ep?a:b;const m=blank(a.ep);m.best=Math.max(a.best,b.best);
  for(const k of['days','done'])for(const i of new Set([...Object.keys(a[k]),...Object.keys(b[k])]))m[k][i]=Math.max(a[k][i]||0,b[k][i]||0);
  for(const i of new Set([...Object.keys(a.items),...Object.keys(b.items)])){const x=a.items[i],y=b.items[i];m.items[i]=!x?y:!y?x:x[1]>=y[1]?x:y}
  m.set=a.set.at>=b.set.at?a.set:b.set;return m};
const canon=o=>Array.isArray(o)?'['+o.map(canon)+']':o&&typeof o=='object'?'{'+Object.keys(o).sort().map(k=>k+':'+canon(o[k]))+'}':String(o);
let S=blank();try{S=clean(JSON.parse(localStorage.getItem(KEY)))}catch{}
let ref=null,ready=false,busy=false,again=false,saveMsg='I progressi sono salvati in questo browser.';
const push=async()=>{if(!ref||!ready)return;if(busy){again=true;return}busy=true;
  try{await ref.set(JSON.parse(JSON.stringify(S)));saveMsg='I progressi sono salvati nel tuo account.'}catch{saveMsg='Non riesco a salvare nel tuo account: per ora i progressi restano in questo browser.'}
  busy=false;note();if(again){again=false;push()}};
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const save=()=>{local();push()};
const setOpt=o=>{S.set={...S.set,...o,at:Date.now()};save()};
const note=()=>{const e=$('#savemsg');if(e)e.textContent=saveMsg};
const xp=()=>Object.values(S.days).reduce((a,b)=>a+b,0);
const streak=()=>{let d=today(),n=0;if(!S.days[d])d--;while(S.days[d--])n++;return n};
const seen=()=>ITEMS.filter(o=>S.items[o.id]);
const due=()=>seen().filter(o=>S.items[o.id][1]<=today());
const hard=()=>seen().filter(o=>S.items[o.id][2]>1&&S.items[o.id][0]<4).sort((a,b)=>S.items[b.id][2]-S.items[a.id][2]);
const GAP=[0,1,2,4,8,16,30];
const grade=(id,ok)=>{const x=S.items[id]||[0,0,0],b=ok?Math.min(6,x[0]+1):0;S.items[id]=[b,today()+GAP[b],x[2]+(ok?0:1)]};

// ---------- Voce: telefono (se ha una voce amarica), clip naturali (voce.mp3), clip precise (audio.mp3), voce di Claude
let tts=null,sys=null,player=null,turn=0;const SETS={},urls={};
const hasN=t=>t.includes('{N}');
const N=t=>t.replace('{N}',S.set.name),NA=t=>t.replace('{N}',toFidel(S.set.name)||'ማርኮ');
const voices=()=>({dev:!!sys,nat:!!SETS.nat,clip:!!SETS.clip,claude:!!tts});
const voice=()=>{const v=voices(),w=S.set.voice;return v[w]?w:v.dev?'dev':v.nat?'nat':v.clip?'clip':v.claude?'claude':null},isClip=()=>['nat','clip'].includes(voice());
const voiceUi=()=>document.body.classList.toggle('nospk',!voice());
const findVoice=()=>{try{sys=speechSynthesis.getVoices().find(v=>/^am/i.test(v.lang))||null}catch{}voiceUi()};
const hush=()=>{turn++;player?.pause();try{speechSynthesis.cancel()}catch{}if(voice()=='claude')try{tts.stop()}catch{}};
const playClip=(v,k,slow,me)=>new Promise(r=>{const s=SETS[v]?.ix[k]?SETS[v]:SETS.clip,c=s?.ix[k];if(!c||me!=turn)return r();const a=new Audio(urls[v+k]??=URL.createObjectURL(new Blob([s.by.slice(c[0],c[0]+c[1])],{type:'audio/mpeg'})));
  player=a;a.preservesPitch=true;a.playbackRate=slow?.65:1;a.onended=a.onerror=a.onpause=()=>r();a.play().catch(()=>r())});
// la: una stringa o un elenco di pezzi (ognuno con la sua clip)
const say=async(la,am,slow,use)=>{hush();const me=turn,v=use||voice();
  if(v=='dev'){const u=new SpeechSynthesisUtterance(am);u.voice=sys;u.lang=sys.lang;u.rate=slow?.5:.85;speechSynthesis.speak(u)}
  else if(v=='nat'||v=='clip'){for(const k of[].concat(la))await playClip(v,k,slow,me)}
  else if(v=='claude')try{await tts.speak(am,{language:'am',rate:slow?.7:.9})}catch(e){if(e?.code=='not_granted'){tts=null;voiceUi()}}};
const ICO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>';
const spk=(la,am,slow)=>{const d=`data-say="${esc([].concat(la).join('|'))}" data-am="${esc(am)}"`;return hasN(''+la)&&isClip()&&S.set.name!='Marco'?'':`<button class="spk" ${d} aria-label="Ascolta">${ICO}</button>`+(slow?`<button class="slow" ${d} data-slow="1">Lento</button>`:'')};
const auto=(la,am)=>{if(voice())say(la,am)};

// ---------- Registrazione: resta nella pagina, non viene salvata
let rec=null,mine=null,recMsg='';
const recUi=()=>`<div class="seg"><button class="rec${rec?' on':''}" id="rec">${rec?'Ferma':'Registrati'}</button>${mine&&!rec?'<button class="rec" id="playme">Riascoltati</button>':''}</div>${recMsg?`<p class="ask">${recMsg}</p>`:''}`;
const toggleRec=async()=>{if(rec){rec.stop();return}
  try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),r=new MediaRecorder(st),b=[];hush();rec=r;recMsg='';r.ondataavailable=e=>b.push(e.data);
   r.onstop=()=>{st.getTracks().forEach(t=>t.stop());rec=null;if(mine)URL.revokeObjectURL(mine);mine=URL.createObjectURL(new Blob(b,{type:r.mimeType}));if(L)stage()};r.start();setTimeout(()=>r.state=='recording'&&r.stop(),15000)}
  catch{rec=null;recMsg='Il microfono qui non è disponibile. Ripeti ad alta voce e confrontati con l’audio.'}
  if(L)stage()};
const dropRec=()=>{if(rec)rec.stop();mine=null;recMsg=''};

// ---------- Disegni
const PAL=[['#c8193c','#f7c21a','#0b6b40'],['#1f4fa3','#f08a1c','var(--thread)'],['#0b6b40','#f7c21a','#c8193c'],['#8a1c5c','#f08a1c','#1f4fa3'],['#c8193c','var(--thread)','#f7c21a']];
const motif=(u,x,y)=>{const a=Math.abs(x-10),b=Math.abs(y-4);switch(u%5){
  case 0:{const d=a+b*2;return d>10?(y%8==0?0:-1):d%5<2?0:d%5<4?1:2}
  case 1:{const d=Math.abs((x%10)-5)+b;return d<2?1:d<4?0:d==5?2:-1}
  case 2:{const d=Math.max(a,b*2);return a==b*2||a==b*2+1?2:d<10&&d%4<2?0:d>8?1:-1}
  case 3:{const d=(x+(y<4?y:8-y))%5;return b==4?2:d<2?0:d==2?1:-1}
  default:{return a<2||b<1?0:a+b<6?1:a+b<8?2:(x+y)%4==0?0:-1}}};
const weave=(u,on)=>{const p=['','',''];for(let y=0;y<9;y++)for(let x=0;x<20;x++){const c=motif(u,x,y);if(c>=0)p[c]+=`M${x} ${y}h1v1h-1z`}
  const f=on?PAL[u%5]:['var(--line)','var(--ghost)','var(--line)'];return `<svg viewBox="0 0 20 9" shape-rendering="crispEdges" aria-hidden="true">${p.map((d,i)=>`<path d="${d}" fill="${f[i]}"/>`).join('')}</svg>`};
const WV='url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="36" height="18" shape-rendering="crispEdges"><path fill="#c8193c" d="M0 0h36v18H0z"/><path fill="#f7c21a" d="M15 0h6v3h3v3h3v6h-3v3h-3v3h-6v-3h-3v-3H9V6h3V3h3z"/><path fill="#0b6b40" d="M15 6h6v6h-6zM0 6h3v6H0zM33 6h3v6h-3z"/></svg>')+'")';
const pot=(sad)=>`<svg viewBox="0 0 260 270" role="img" aria-label="Una jebena, la caffettiera etiope, con una faccia ${sad?'incoraggiante':'sorridente'}">
<path d="M196 214h52l-6 34q-20 8-40 0z" fill="#fff" stroke="#4d262c" stroke-width="2"/><path d="M196 214h52l-2 10h-48z" fill="#c8193c"/><ellipse cx="222" cy="214" rx="26" ry="6" fill="#5a2a18"/>
<path class="steam" d="M214 198q-9-11 0-21t0-21M231 200q-8-10 0-18t0-18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
<path d="M92 70C32 62 22 128 52 156" fill="none" stroke="#3b1c22" stroke-width="15" stroke-linecap="round"/>
<path d="M168 140q20-10 28-42l14 5q-4 44-34 66z" fill="#3b1c22"/>
<circle cx="116" cy="178" r="74" fill="#4d262c"/><path d="M116 252a74 74 0 0 0 60-117 82 82 0 0 1-116 91q22 26 56 26z" fill="#3b1c22"/>
<path d="M92 120 98 52h36l6 68z" fill="#4d262c"/><path d="M122 52h12l6 68h-14z" fill="#3b1c22"/><path d="M90 98h52v11H90z" fill="#f7c21a"/><path d="M94 98h8v11h-8zM110 98h8v11h-8zM126 98h8v11h-8z" fill="#c8193c"/>
<path d="M92 52h48l-8-20h-32z" fill="#e2a33d"/><path d="M96 43h40M100 36h32" stroke="#a96a1b" stroke-width="3"/><circle cx="116" cy="26" r="9" fill="#c8193c"/>
<path d="M60 144q14-16 30-20" fill="none" stroke="#87555a" stroke-width="7" stroke-linecap="round"/>
<circle cx="90" cy="172" r="14" fill="#fff"/><circle cx="138" cy="172" r="14" fill="#fff"/><circle cx="93" cy="174" r="7" fill="#2a0f2e"/><circle cx="141" cy="174" r="7" fill="#2a0f2e"/>
<path d="${sad?'M100 206q14-8 28 0':'M94 198q20 26 42 0z'}" fill="${sad?'none':'#fff'}" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="72" cy="194" r="8" fill="#c8193c"/><circle cx="157" cy="194" r="8" fill="#c8193c"/>
<ellipse cx="116" cy="256" rx="50" ry="8" fill="#e2a33d"/></svg>`;


// ---------- Percorso
const ORD=[0,1,2,4,3],LN=['Lezione 1','Lezione 2','Lezione 3','Prova','Dialogo'],SH=['1','2','3','Prova','Dialogo'];
const nextL=()=>{for(let t=0;t<TAPPE.length;t++){for(const u of TAPPE[t].u)for(const l of ORD)if(!S.done[u+'-'+l])return{k:u+'-'+l,n:`${U[u].t}, ${LN[l].toLowerCase()}`};if(!S.done['T'+t])return{k:'T'+t,n:`${TAPPE[t].t}, conversazione di prova`}}return null};
const TABS=[['oggi','Oggi','M4 11 12 4l8 7M6 10v10h12V10M10 20v-6h4v6'],['percorso','Percorso','M4 6h16M4 18h16M12 8l4 4-4 4-4-4z'],['frasi','Frasi','M4 5h16v11H11l-4 4v-4H4zM8 9h8M8 12h5'],['parole','Parole','M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11'],['suoni','Suoni','M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6']];
const OLD={lezioni:'percorso',ripasso:'oggi',alfabeto:'suoni'};
let tab='oggi',fam=0,q='',nm='Marco',B={p:0,v:0,t:'now',o:1,neg:false};
const pct=t=>{const n=t.u.length*5+1;let d=S.done['T'+TAPPE.indexOf(t)]?1:0;t.u.forEach(u=>ORD.forEach(l=>d+=S.done[u+'-'+l]?1:0));return d/n*100};
const bar=(v,l)=>`<div class="bar" role="progressbar" aria-label="${l}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(v)}"><i style="width:${v}%"></i></div>`;
const optn=(id,opts,v)=>`<select id="${id}">${opts.map(([a,b])=>`<option value="${a}"${String(a)==String(v)?' selected':''}>${b}</option>`).join('')}</select>`;
const pages={
oggi(){const n=nextL(),g=S.set.goal,t=S.days[today()]||0,st=streak(),d=due().length,sn=seen().length,rev=d>=10||!n,h=hard().slice(0,6),v=voices(),nv=Object.values(v).filter(Boolean).length;
 return `<div class="wrap"><div class="hero"><div><h1>${sn?'Oggi tocca a te':'Impara l’amarico'}</h1>
 <p>${!sn?'Dalle prime parole alla prima conversazione, in lettere latine.':rev?(d?`${d} parole e frasi da ripassare prima di andare avanti.`:'Hai finito il percorso. Tieni vivo quello che sai.'):n.n+'.'}</p>
 <button class="go" ${rev?'data-q="review"':`data-l="${n.k}"`}>${!sn?'Inizia':rev?'Ripassa ora':'Continua'}</button>
 ${rev&&n?`<button class="plain" data-l="${n.k}">Vai alla lezione nuova</button>`:''}
 <div class="goal">${bar(Math.min(100,t/g*100),'Obiettivo di oggi')}<p>${t>=g?'Obiettivo di oggi raggiunto':`${t} punti su ${g}`}${st?`, ${st} ${st==1?'giorno':'giorni'} di fila`:''}</p></div></div>${pot()}</div>
 <div class="quick">${[['speed','Velocità',sn<8?'Si apre dopo le prime due lezioni':S.best?`60 secondi. Record: ${S.best}`:'60 secondi, più risposte che puoi'],['speak','Parla','Dillo ad alta voce, poi confronta'],['listen','Ascolta',voice()?'Capire senza leggere':'Serve l’audio, qui non disponibile'],['review','Ripasso',d?`${d} in scadenza oggi`:'Niente in scadenza, ma puoi allenarti']].map(([k,a,b])=>`<button data-q="${k}" ${sn<8||k=='listen'&&!voice()?'disabled':''}><b>${a}</b><span>${sn<8&&k!='speed'?'Si apre dopo le prime due lezioni':b}</span></button>`).join('')}</div>
 <div class="two"><section><h2>Cosa sai fare</h2><ul class="can">${TAPPE.map(t=>`<li>${t.d}${bar(pct(t),t.t)}</li>`).join('')}</ul></section>
 <section><h2>${h.length?'Quelle che ti sfuggono':'Le tue parole'}</h2>${h.length?`<ul class="can">${h.map(o=>`<li><b>${o.la}</b>, ${o.it}</li>`).join('')}</ul><button class="go" data-q="hard" style="margin-top:16px">Lavora su queste</button>`:`<p>Ne hai incontrate ${sn} su ${ITEMS.length}${sn?`, e ${ITEMS.filter(o=>S.items[o.id]?.[0]>3).length} sono ben fissate`:''}. Quelle che sbagli più volte compariranno qui.</p>`}</section></div>
 <div class="foot"><h2 style="margin-bottom:18px">Impostazioni</h2><div class="set">
 <label>Il tuo nome nei dialoghi<input type="text" id="myname" maxlength="20" autocomplete="off" value="${esc(S.set.name)}"></label>
 <label>In amarico ti parlano come a${optn('myf',[['0','un uomo'],['1','una donna']],S.set.f?1:0)}</label>
 <label>Obiettivo al giorno${optn('goal',[15,30,50,80].map(v=>[v,v+' punti']),g)}</label>
 <fieldset>${nv?`<label for="voice">Voce</label>${optn('voice',[['auto','Scelta automatica'],...[['dev','Quella del dispositivo'],['nat','Naturale'],['clip','Precisa, un po’ robotica'],['claude','Claude']].filter(x=>v[x[0]])],S.set.voice)}<button class="plain" id="tryv" style="justify-self:start">Prova la voce</button>`:'<p>Qui non c’è una voce disponibile: il corso funziona anche senza.</p>'}</fieldset>
 <label class="ck"><input type="checkbox" id="showam"${S.set.am?' checked':''}>Mostra anche la scrittura etiope</label>
 <label class="ck"><input type="checkbox" id="hear"${S.set.hear?' checked':''}>Esercizi di ascolto nelle lezioni</label></div>
 <p id="savemsg" style="margin-top:20px">${saveMsg}</p><button class="plain" id="reset">Azzera i progressi</button></div></div>`},
percorso(){const n=nextL();return `<div class="wrap"><div class="page" style="padding-bottom:24px"><h1>Percorso</h1><p>Ogni lezione tesse un pezzo del bordo. Segui l’ordine consigliato, oppure entra dove vuoi: è tutto aperto.</p></div>
 <div class="cloth">${TAPPE.map((t,i)=>`<div class="stagehd"><h2>${t.t}</h2><p>${t.d}</p></div>${t.u.map(u=>`<section class="unit"><header><h3>${U[u].t}</h3><p>${U[u].d}</p></header>
 <div class="band">${ORD.map(l=>{const k=u+'-'+l,d=S.done[k],x=n?.k==k;return `<button data-l="${k}" class="${x?'next':''}" aria-label="${U[u].t}, ${LN[l]}${d?', completata':''}">${weave(u,d)}<span>${SH[l]}</span></button>`}).join('')}</div></section>`).join('')}
 <button class="go check" data-l="T${i}">${S.done['T'+i]?'Ripeti la':'Fai la'} conversazione di prova</button>`).join('')}</div><div class="foot"></div></div>`},
frasi(){return `<div class="wrap page"><h1>Costruisci frasi</h1><p>Cambia una cosa alla volta e guarda quale pezzo del verbo si muove.</p><div class="panel build" id="bld"></div>
 <button class="go" data-q="conj" style="justify-self:start">Mettiti alla prova: 10 frasi</button>
 <h2 style="margin-top:20px">Le regole, tutte insieme</h2><div class="panel">${TAPPE.map(t=>t.u.map(u=>`<details class="th"><summary>${U[u].t}</summary>${U[u].tip.map(p=>`<p>${p}</p>`).join('')}</details>`).join('')).join('')}</div></div>`},
parole(){return `<div class="wrap page"><h1>Parole e frasi</h1><input class="inp" id="q" type="search" aria-label="Cerca in italiano o amarico" placeholder="Cerca in italiano o amarico" value="${esc(q)}"><div class="panel" id="list"></div></div>`},
suoni(){return `<div class="wrap page"><h1>Suoni e alfabeto</h1><p>Pochi suoni in amarico sono davvero nuovi per un italiano. Ascoltali, ripetili ad alta voce e poi prova a distinguerli.</p>
 ${isClip()?'<p>Le voci sono sintetiche. Quella naturale scorre meglio; quella precisa è più robotica, ma rende le doppie e i suoni esplosivi come sono scritti qui. Per l’accento vero serve ascoltare una persona.</p>':''}
 <div class="panel snd">${SUONI.map(x=>`<div><h3><b>${x[0]}</b>${x[1]}</h3><p>${x[2]}</p><div class="said">${spk(x[3],x[4],1)}<p>${x[3]}, <span class="ask">${x[5]}</span></p></div></div>`).join('')}</div>
 <h2>Coppie che cambiano per un suono</h2><div class="panel">${COPPIE.map(c=>`<p class="ask" style="margin-top:12px">${c[2]}</p>${c.slice(0,2).map(x=>`<div class="said">${SETS.clip?`<button class="spk" data-say="${x[0]}" data-am="${x[1]}" data-clip="1" aria-label="Ascolta">${ICO}</button>`:''}<p><b>${x[0]}</b>, ${x[2]}</p></div>`).join('')}`).join('')}
 <button class="go" data-q="pairs" style="margin-top:20px" ${SETS.clip?'':'disabled'}>Allena l’orecchio</button></div>
 <h2>L’alfabeto etiope</h2><p>Si chiama <b>fidel</b>. Ogni segno è una sillaba: la consonante resta riconoscibile e un piccolo cambiamento dice quale vocale la segue. Non ti serve per il corso, ma aiuta a leggere un’insegna.</p>
 <div class="panel"><div class="fam">${FAM.map((f,i)=>`<button class="am" data-f="${i}" aria-pressed="${i==fam}" aria-label="${f[0]||'solo vocale'}">${String.fromCharCode(f[1])}</button>`).join('')}</div>
 <div class="seven">${VOW.map((_,v)=>{const x=syl(FAM[fam],v);return `<div><b class="am">${x[0]}</b><span>${x[1]}</span></div>`}).join('')}</div>
 <button class="go" id="sylq" style="margin-top:14px">Allenati con ${FAM[fam][0]?`la ${FAM[fam][0]}`:'le vocali'}</button></div>
 <h2>Scrivi un nome in fidel</h2><div class="panel"><label for="name">Nome, letto all’italiana</label><input class="inp" id="name" maxlength="30" autocomplete="off" value="${esc(nm)}"><p id="nameout" class="am" aria-live="polite"></p><p>È una trascrizione a orecchio: per alcuni nomi esiste una grafia tradizionale diversa.</p></div></div>`}};
const lv=o=>{const b=S.items[o.id]?.[0];return b==null?'':`<span class="lv" role="img" aria-label="Livello ${Math.min(4,b)} su 4">${[1,2,3,4].map(i=>`<i class="${b>=i?'on':''}"></i>`).join('')}</span>`};
const fold=s=>s.toLowerCase().replace(/ə/g,'e').normalize('NFD').replace(/[\u0300-\u036f']/g,'');
let openTh=new Set();
const list=()=>{const f=fold(q.trim()),h=TAPPE.flatMap(t=>t.u).map(i=>{const u=U[i],r=[...u.w,...u.s].filter(o=>!f||fold(o.la).includes(f)||fold(o.it).includes(f)||o.am.includes(q.trim())),s=r.filter(o=>S.items[o.id]).length;
 return r.length?`<details class="th" data-th="${i}"${f||openTh.has(i)?' open':''}><summary><span>${u.t} <span class="ask" style="font-weight:400;font-size:16px">${f?r.length+(r.length==1?' risultato':' risultati'):`${s} su ${r.length}`}</span></span></summary>${f?'':`<button class="go" data-th-go="${i}">Allena queste parole</button>`}${r.map(o=>`<div class="row">${spk(o.la,o.am)}<div>${o.la}${lv(o)}<span class="am">${o.am}</span></div><div>${o.it}</div></div>`).join('')}</details>`:''}).join('');
 $('#list').innerHTML=h||'<p>Nessun risultato. Prova con una parola più corta.</p>'};
const toFidel=s=>s.trim().split(/\s+/).map(w=>{w=w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]/g,'');
 w=w.replace(/gli(?=[aeou])/g,'ly').replace(/gn/g,'ñ').replace(/sci(?=[aou])/g,'S').replace(/sc(?=[ei])/g,'S').replace(/sh/g,'S').replace(/cci(?=[aou])|ci(?=[aou])/g,'C').replace(/c?c(?=[ei])/g,'C').replace(/ggi(?=[aou])|gi(?=[aou])/g,'J').replace(/g?g(?=[ei])/g,'J').replace(/ch/g,'k').replace(/gh/g,'g').replace(/qu/g,'kw').replace(/ph/g,'f').replace(/th/g,'t').replace(/[cq]/g,'k').replace(/x/g,'ks').replace(/j/g,'J').replace(/h/g,'').replace(/i(?=[aeou])/g,'iy').replace(/([^aeiou])\1/g,'$1');
 const M={S:'sh',C:'ch',J:'j'},V={a:3,e:4,i:2,o:6,u:1};let o='';for(let i=0;i<w.length;i++){const c=w[i];if(c in V){o+=String.fromCharCode(0x12A0+(c=='a'?0:V[c]));continue}
 const f=FAM.find(f=>f[0]==(M[c]||c));if(!f)continue;const v=V[w[i+1]];o+=String.fromCharCode(f[1]+(v??5));if(v!=null)i++}return o}).join(' ');

// ---------- Costruisci frasi
const AUX=['ho','hai','ha','abbiamo','avete','hanno'],ESS=['sono','sei','è','siamo','siete','sono'],WHO=['io','tu','tu','lui','lei','noi','voi','loro'],TM={now:['','',''],nägä:['nägä','ነገ','domani'],tənant:['tənant','ትናንት','ieri']};
const frase=b=>{const v=VERBI[b.v],past=b.t=='tənant',c=coniuga(v,b.p,past?'past':'pres',b.neg),per=PERS[b.p][3],o=v.o[b.o-1],T=TM[b.t],og=o&&OGG[o];
 const ver=past?(v.ess?`${ESS[per]} ${v.pp}${per>2?'i':b.p==2||b.p==4?'a':'o'}`:`${AUX[per]} ${v.pp}`):v.pr[per];
 return{c,la:[T[0],o,c.la].filter(Boolean).join(' '),parts:[T[0],o,c.la].filter(Boolean),am:[T[1],og?.[0],c.am].filter(Boolean).join(' '),
  html:[T[0],o].filter(Boolean).map(x=>x+' ').join('')+`${c.pre?`<i class="pre">${c.pre}</i>`:''}${c.stem}<i class="suf">${c.suf}</i>`,
  it:cap([T[2],WHO[b.p],b.neg?'non':'',ver,og?.[1]].filter(Boolean).join(' '))+(b.p==1?' (uomo)':b.p==2?' (donna)':'')}};
const bld=()=>{const v=VERBI[B.v];if(B.o>v.o.length)B.o=0;const f=frase(B),seg=(k,a)=>`<div class="seg">${a.map(([x,l])=>`<button data-b="${k}:${x}" aria-pressed="${String(B[k])==String(x)}">${l}</button>`).join('')}</div>`;
 $('#bld').innerHTML=`<div class="res" aria-live="polite"><div class="said">${spk(f.parts,f.am)}<div><p class="big">${f.html}</p>${S.set.am?`<span class="am">${f.am}</span>`:''}</div></div><p style="font-size:20px;margin-top:8px">${f.it}</p>
 <p class="key" style="margin-top:10px"><span class="pre">inizio</span> e <span class="suf">fine</span> del verbo dicono chi, quando e se è un no. Il soggetto (${PERS[B.p][1]}) si può aggiungere davanti.</p></div><div><h3>Chi</h3>${seg('p',PERS.map((p,i)=>[i,p[0]]))}</div><div><h3>Verbo</h3>${seg('v',VERBI.map((v,i)=>[i,v.it]))}</div><div><h3>Quando</h3>${seg('t',[['now','adesso'],['nägä','domani'],['tənant','ieri']])}</div>
 ${v.o.length?`<div><h3>${v.ess?'Dove':'Che cosa'}</h3>${seg('o',[[0,'niente'],...v.o.map((o,i)=>[i+1,OGG[o][1]])])}</div>`:''}<div><h3>Sì o no</h3>${seg('neg',[[false,'sì'],[true,'no']])}</div>`;voiceUi()};
const conjStep=()=>{const r=()=>{const v=Math.random()*VERBI.length|0;return{v,p:Math.random()*8|0,t:pick(['now','now','nägä','tənant']),o:Math.random()*(VERBI[v].o.length+1)|0,neg:Math.random()<.35}};
 const b=r(),a=frase(b),out=[a.la];for(let i=0;i<60&&out.length<4;i++){const x={...b};const k=pick(['p','p','neg','t']);if(k=='p')x.p=Math.random()*8|0;if(k=='neg')x.neg=!x.neg;if(k=='t')x.t=pick(['now','nägä','tənant']);const f=frase(x).la;if(!out.includes(f))out.push(f)}
 return{t:'conj',q:a.it,a:a.la,o:shuf(out),parts:a.parts,am:a.am}};

const draw=()=>{$('#tabs').innerHTML=TABS.map(([k,n,d])=>`<button data-tab="${k}"${k==tab?' aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${n}</button>`).join('');main.innerHTML=pages[tab]();if(tab=='parole')list();if(tab=='frasi')bld();if(tab=='suoni')$('#nameout').textContent=toFidel(nm);voiceUi()};
const goTab=t=>{hush();tab=t;if(location.hash.slice(1)!=t)location.hash=t;draw();scrollTo(0,0)};
addEventListener('hashchange',()=>{let h=location.hash.slice(1);h=OLD[h]||h;if(pages[h]&&h!=tab){tab=h;draw()}});

// ---------- Costruzione degli esercizi
const near=(o,f)=>{const same=x=>x.id!=o.id&&x[f]!=o[f]&&x.it!=o.it,out=[];
 for(const x of[...shuf(U[o.u][o.k]),...shuf(ITEMS.filter(x=>x.k==o.k))])if(same(x)&&!out.some(y=>y[f]==x[f]||y.it==x.it)&&out.length<3)out.push(x);return out.map(x=>x.id)};
const toks=s=>s.replace(/[?,.!]/g,'').split(' ');
const mk=(t,o)=>{if(t=='hear'&&!(S.set.hear&&voice()))t='toIt';
 if(t=='toIt'||t=='toAm'||t=='hear')return{t,id:o.id,o:shuf([o.id,...near(o,t=='toAm'?'la':'it')])};
 if(t=='build'){const have=toks(o.la),ex=[];for(const x of shuf([...U[o.u].s,...U[o.u].w]))for(const w of toks(x.la))if(!have.includes(w)&&!ex.includes(w)&&ex.length<3)ex.push(w);return{t,id:o.id,o:shuf([...have,...ex])}}
 return{t,id:o.id}};
const match=a=>{const p=[];for(const o of shuf(a))if(p.length<5&&!p.some(x=>x.it==o.it||x.la==o.la))p.push(o);return{t:'match',a:shuf(p).map(o=>o.id),b:shuf(p).map(o=>o.id)}};
const multi=o=>toks(o.la).length>1;
// Più una parola è fissata, più l'esercizio chiede di ricordarla da zero.
const mixed=o=>{const b=S.items[o.id]?.[0]||0;return mk(multi(o)&&o.k=='s'?pick(b<2?['build','toIt','hear']:['build','say','hear']):pick(b<2?['toIt','toAm','hear','type']:['type','say','type','hear']),o)};
const dlgT=u=>DLG[u][1].map((l,i)=>l[0]=='T'?i:-1).filter(i=>i>=0);
const reps=(u,t)=>dlgT(u).map(i=>{const st={t,u,i};if(t=='rep'){const me=DLG[u][1][i],ot=[];for(const l of shuf(Object.values(DLG).flatMap(d=>d[1]).filter(l=>l[0]=='T')))if(l[1]!=me[1]&&l[3]!=me[3]&&!ot.includes(l[1])&&!hasN(l[1])&&ot.length<2)ot.push(l[1]);st.a=me[1];st.o=shuf([me[1],...ot])}return st});
const lesson=k=>{
 if(k[0]=='T'){const T=TAPPE[+k[1]],W=T.u.flatMap(u=>U[u].w),Z=T.u.flatMap(u=>U[u].s),[a,b]=shuf(T.u);return[...shuf([...shuf(W).slice(0,8).map(o=>mk(pick(['type','toAm','hear']),o)),...shuf(Z).slice(0,5).map(o=>mk(multi(o)?'build':'type',o))]),...reps(a,'resay'),...reps(b,'resay')]}
 const[u,l]=k.split('-').map(Number),W=U[u].w,Z=U[u].s;
 if(l==3)return[match(W),...shuf([...shuf(W).slice(0,8).map(o=>mk(pick(['type','toIt','toAm','hear']),o)),...shuf(Z).slice(0,5).map(o=>mk(multi(o)?pick(['build','build','say']):'type',o))]),match([...W,...Z])];
 if(l==4)return[{t:'dlg',u},...reps(u,'rep'),...reps(u,'resay')];
 const w=W.filter((_,i)=>i%3==l),z=Z.filter((_,i)=>i>=Math.round(Z.length*l/3)&&i<Math.round(Z.length*(l+1)/3)),st=[];
 if(l==0)st.push({t:'dlg',u});
 for(let i=0;i<w.length;i+=2){const p=w.slice(i,i+2);p.forEach(o=>st.push(mk('new',o)));shuf(p).forEach((o,j)=>st.push(mk(j%2?'toAm':'toIt',o)))}
 if(l<2)st.push({t:'rule',u,i:l});
 z.forEach(o=>st.push(mk('new',o),mk(multi(o)?'build':'toAm',o)));st.push(match([...w,...z]));
 shuf(w).slice(0,3).forEach(o=>st.push(mk('type',o)));z.forEach((o,i)=>st.push(mk(i%2||l==2?'say':'hear',o)));return st};
const QUICK={
 review(){let a=shuf(due());if(a.length<12)a=[...a,...shuf(seen().filter(o=>!a.includes(o))).sort((x,y)=>S.items[x.id][0]-S.items[y.id][0])];return a.slice(0,12).map(mixed)},
 hard:()=>{const a=hard().slice(0,6);return[...a.map(o=>mk('new',o)),...shuf(a).map(o=>mk('toAm',o)),...shuf(a).map(o=>mk(multi(o)&&o.k=='s'?'build':'type',o))]},
 speak:()=>shuf(seen()).sort((a,b)=>(b.k=='s')-(a.k=='s')).slice(0,20).sort(()=>Math.random()-.5).slice(0,10).map(o=>mk('say',o)),
 listen:()=>shuf(seen()).slice(0,12).map(o=>({t:'hear',id:o.id,o:shuf([o.id,...near(o,'it')])})),
 conj:()=>Array.from({length:10},conjStep),
 pairs:()=>shuf([...COPPIE,...COPPIE]).map(c=>{const a=pick([0,1]);return{t:'pair',a:c[a][0],am:c[a][1],o:[c[0][0],c[1][0]],m:[c[0][2],c[1][2]]}})};

// Confronto tollerante: vocali speciali, doppie e apostrofi non contano, le consonanti sì.
const uni=s=>s.toLowerCase().normalize('NFC').replace(/’/g,"'").replace(/ts'?/g,'ʦ').replace(/ch/g,'č').replace(/sh/g,'š').replace(/gn/g,'ñ').replace(/[^a-zäəñṭčšʦ]/g,'');
const norm=s=>uni(s).replace(/(.)\1+/g,'$1');
const alike=(a,b)=>a==b||({ä:'aeə',ə:'eiuaä',ñ:'n',ṭ:'t',q:'k',e:'ä',a:'ä'}[a]||'').includes(b);
const isV=c=>'aeiouäə'.includes(c);
const okType=(ans,la)=>{const a=norm(la),b=norm(ans);if(!b)return false;const D=[];for(let i=0;i<=a.length;i++){D[i]=[];for(let j=0;j<=b.length;j++){if(!i&&!j){D[0][0]=0;continue}
 let m=99;if(i)m=Math.min(m,D[i-1][j]+(a[i-1]=='ə'?0:isV(a[i-1])?1:9));if(j)m=Math.min(m,D[i][j-1]+(isV(b[j-1])?1:9));
 if(i&&j)m=Math.min(m,D[i-1][j-1]+(alike(a[i-1],b[j-1])?0:isV(a[i-1])&&isV(b[j-1])?1:9));D[i][j]=m}}return D[a.length][b.length]<=(a.length>6?1:0)};
const show=c=>({č:'ch',š:'sh',ʦ:"ts'"}[c]||c);
// Dopo una risposta accettata, fa notare doppie ed esplosive mancate.
const hint=(ans,la)=>{const out=[],a=uni(la),b=uni(ans),d=s=>[...s.matchAll(/([^aeiouäə])\1/g)].map(m=>m[1].replace('ṭ','t'));const got=d(b),mis=[...a.matchAll(/([^aeiouäə])\1/g)].map(m=>m[1]).filter(c=>{const i=got.indexOf(c.replace('ṭ','t'));if(i<0)return true;got.splice(i,1);return false});
 if(mis.length)out.push(`Attento alla doppia: ${[...new Set(mis)].map(c=>`“${show(c)}”`).join(' e ')} va tenuta più a lungo.`);
 const e=['ṭ','q'].filter(c=>a.includes(c)&&!b.includes(c));if(e.length)out.push(`${e.map(c=>`“${c}”`).join(' e ')} ${e.length>1?'sono esplosive':'è esplosiva'}: trattieni il fiato e fai uno schiocco.`);return out.join(' ')};

// ---------- Lezione in corso (oggetto semplice: si può ripristinare)
let L=null,tick=null;
const start=(key,steps)=>{if(!steps.length)return;L={key,steps,i:0,miss:0,tried:0,bad:{},st:{}};open()};
const lock=v=>{main.inert=v;$('nav').inert=v;box.hidden=!v};
const open=()=>{lock(true);box.innerHTML=`<div class="wrap top"><button id="quit" aria-label="Esci dalla lezione">×</button><div class="weave" role="progressbar" aria-label="Avanzamento" aria-valuemin="0"><i style="background:${WV.replace(/"/g,'&quot;')} left/auto 18px"></i></div><b id="clock"></b></div><div class="stage"><div></div></div><div class="end"></div>`;paint(true)};
const close=()=>{hush();dropRec();clearInterval(tick);L=null;lock(false);draw()};
const line=(u,i)=>{const l=DLG[u][1][i],f=S.set.f&&l[4];return{who:l[0],la:f?l[4]:l[1],am:f?l[5]:l[2],it:l[3]}};
const msg=(u,i,tr)=>{const l=line(u,i);return `<div class="msg ${l.who=='T'?'me':''}">${spk(l.la,NA(l.am))}<button class="tx" data-tr="${i}" aria-label="Mostra la traduzione">${esc(N(l.la))}${S.set.am&&tr?`<span class="am">${esc(NA(l.am))}</span>`:''}${tr?`<small>${esc(N(l.it))}</small>`:''}</button></div>`};
const SPEAK=['say','resay'],FREE=['new','rule','dlg'],CH=['toIt','toAm','hear','syl','rep','conj','pair'];
const sol=s=>s.a??s.id;
const stage=(fresh)=>{const s=L.steps[L.i],o=BY[s.id],t=L.st,done=t.res!=null;let h='';
 const am=S.set.am&&o?`<span class="am" lang="am">${o.am}</span>`:'',said=o&&`<div class="said">${spk(o.la,o.am,1)}<div><p class="big">${o.la}</p>${am}</div></div>`;
 const opts=f=>`<div class="opts">${s.o.map((x,i)=>`<button data-o="${i}" ${done?'disabled':''} class="${done?(x==sol(s)?'good':t.p===i?'bad':''):t.p===i?'sel':''}" aria-pressed="${t.p===i}">${f(x,i)}<small>${i+1}</small></button>`).join('')}</div>`;
 const chat=n=>`<div class="chat">${Array.from({length:n},(_,i)=>msg(s.u,i,t.tr?.includes(i))).join('')}`;
 switch(s.t){
 case'new':h=`<p class="ask">${s.re?'Rivediamola':o.k=='w'?'Parola nuova':'Frase nuova'}</p><div class="new"><span class="am" lang="am">${o.am}</span><div class="said">${spk(o.la,o.am,1)}<p class="big">${o.la}</p></div></div><p style="font-size:22px">${cap(o.it)}</p>${voice()?'<p class="ask">Ascolta e ripeti ad alta voce.</p>':'<p class="ask">Leggila ad alta voce.</p>'}`;break;
 case'rule':h=`<p class="ask">Come funziona</p><p class="rule">${U[s.u].tip[s.i]}</p>`;break;
 case'dlg':h=`<p class="ask">${L.key.endsWith('-4')?'Rileggi il dialogo: tra poco tocca a te.':'Prova a intuire. Tocca una frase per la traduzione.'}</p><h2>${DLG[s.u][0]}</h2>${chat(DLG[s.u][1].length)}</div><div class="seg"><button class="plain" id="trall">Mostra tutte le traduzioni</button>${voice()?'<button class="plain" id="playall">Ascolta tutto</button>':''}</div>`;break;
 case'toIt':h=`<p class="ask">Che cosa vuol dire?</p>${said}${opts(x=>BY[x].it)}`;break;
 case'hear':h=`<p class="ask">Che cosa senti?</p><div class="ear">${spk(o.la,o.am,1)}</div>${done?said:''}${opts(x=>BY[x].it)}`;break;
 case'toAm':h=`<p class="ask">Come si dice in amarico?</p><p class="big">${cap(o.it)}</p>${opts(x=>BY[x].la)}`;break;
 case'syl':h=`<p class="ask">Che sillaba è?</p><p class="big am" lang="am" style="font-size:96px">${s.c}</p>${opts(esc)}`;break;
 case'conj':h=`<p class="ask">Scegli la frase giusta</p><p class="big">${s.q}</p>${opts(x=>x)}${done?`<div class="said">${spk(s.parts,s.am,1)}<span class="am">${s.am}</span></div>`:''}`;break;
 case'pair':h=`<p class="ask">Quale delle due senti?</p><div class="ear"><button class="spk" data-say="${esc(s.a)}" data-am="${s.am}" data-clip="1" aria-label="Ascolta">${ICO}</button><button class="slow" data-say="${esc(s.a)}" data-am="${s.am}" data-clip="1" data-slow="1">Lento</button></div>${opts((x,i)=>`${x}, ${s.m[i]}`)}`;break;
 case'rep':h=`<p class="ask">${DLG[s.u][0]}</p>${chat(s.i)}<div class="cue">${esc(N(line(s.u,s.i).it))}</div></div>${opts(x=>esc(N(x)))}`;break;
 case'resay':{const l=line(s.u,s.i);h=`<p class="ask">Rispondi ad alta voce, poi controlla</p>${chat(s.i)}${t.open?msg(s.u,s.i,true):`<div class="cue">${esc(N(l.it))}</div>`}</div>${recUi()}`;break}
 case'say':h=`<p class="ask">Dillo ad alta voce, poi controlla</p><p class="big">${cap(o.it)}</p>${t.open?said:''}${recUi()}`;break;
 case'build':t.w??=[];h=`<p class="ask">Componi la frase in amarico</p><p class="big">${cap(o.it)}</p><div class="line" aria-label="La tua frase">${t.w.map((x,i)=>`<button class="tile" data-un="${i}" ${done?'disabled style="opacity:1"':''}>${s.o[x]}</button>`).join('')}</div><div class="bank">${s.o.map((w,i)=>`<button class="tile" data-w="${i}" ${done||t.w.includes(i)?'disabled':''}>${w}</button>`).join('')}</div>`;break;
 case'type':h=`<p class="ask">Scrivi in amarico, con le lettere latine</p><p class="big">${cap(o.it)}</p><input class="inp" id="ans" aria-label="La tua risposta" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${done?'disabled':''} value="${esc(t.v||'')}"><div class="keys">${['ä','ə','ñ','ṭ'].map(c=>`<button data-c="${c}" ${done?'disabled':''}>${c}</button>`).join('')}</div><p class="ask">Puoi scrivere anche a, e, gn e t.</p>`;break;
 case'match':{t.ok??=[];const col=(k,f)=>`<div class="opts">${s[k].map(id=>`<button data-m="${k}${id}" ${t.ok.includes(id)?'disabled':''} class="${t.sel==k+id?'sel':t.err?.includes(k+id)?'bad':''}">${BY[id][f]}</button>`).join('')}</div>`;h=`<p class="ask">Unisci le coppie</p><div class="pair">${col('a','la')}${col('b','it')}</div>`}}
 const e=box.querySelector('.stage>div');e.innerHTML=h;if(fresh){e.classList.remove('in');void e.offsetWidth;e.classList.add('in');e.parentNode.scrollTop=0}
 voiceUi()};
const foot=()=>{const s=L.steps[L.i],o=BY[s.id],t=L.st,done=t.res!=null,e=box.querySelector('.end'),can=done||FREE.includes(s.t)||(s.t=='type'?norm(t.v||''):s.t=='build'?t.w?.length:s.t=='match'?false:t.p!=null);
 e.className='end '+(done&&!SPEAK.includes(s.t)?(t.res?'ok':'no'):'');
 if(t.ask){e.innerHTML=`<div><p><strong>Vuoi uscire?</strong>Questa lezione non verrà salvata.</p><button class="plain" id="stay">Resta</button><button class="go" id="leave">Esci</button></div>`;return $('#stay').focus()}
 if(SPEAK.includes(s.t)&&!done){e.innerHTML=t.open?`<div><p><strong>Com’è andata?</strong></p><button class="plain" data-self="0">Da rivedere</button><button class="go" data-self="1">L’ho detta</button></div>`:`<div><p></p><button class="go end-b" id="reveal">Mostra la risposta</button></div>`;return}
 let m='';if(done){const r=['toIt','hear'].includes(s.t)?cap(o.it):s.t=='rep'?N(s.a):s.a??o?.la,k=s.t=='type'&&t.res?hint(t.v,o.la):'';
  m=`<strong>${t.res?'Giusto':'Non ancora'}</strong>${s.t=='match'?'Tutte le coppie sono a posto.':!t.res?`La risposta è: ${esc(r)}`:s.t=='type'&&uni(t.v)!=uni(o.la)?`Si scrive: ${esc(o.la)}`:''}${k?`<span class="note">${k}</span>`:''}`}
 e.innerHTML=`<div><p aria-live="polite">${m}</p><button class="go end-b" id="next" ${can?'':'disabled'}>${done||FREE.includes(s.t)?'Continua':'Controlla'}</button></div>`};
const paint=fresh=>{const s=L.steps[L.i];if(!s)return finish();const w=box.querySelector('.weave');w.setAttribute('aria-valuemax',L.steps.length);w.setAttribute('aria-valuenow',L.i);w.firstChild.style.width=(L.i+(L.st.res!=null?1:0))/L.steps.length*100+'%';
 stage(fresh);foot();const f=$('#ans');if(f&&L.st.res==null&&!L.st.ask){f.focus();f.setSelectionRange(f.value.length,f.value.length)}else if(!L.st.ask&&$('#next:enabled'))$('#next').focus({preventScroll:true});
 if(fresh){const o=BY[s.id];if(['new','hear','toIt'].includes(s.t))auto(o.la,o.am);if(s.t=='pair')say(s.a,s.am,0,'clip');if(['rep','resay'].includes(s.t)&&s.i){const l=line(s.u,s.i-1);if(l.who=='A')auto(l.la,NA(l.am));const e=box.querySelector('.stage');e.scrollTop=e.scrollHeight}}};
const settle=ok=>{const s=L.steps[L.i];L.st.res=ok;if(!s.re)L.tried++;
 if(!ok){if(!s.re)L.miss++;if(s.id)L.bad[s.id]=1;L.steps.push({...s,re:1,...(s.o&&s.t!='pair'?{o:shuf(s.o)}:{})})}
 paint();const o=BY[s.id];if(o&&['toAm','build','type'].includes(s.t))auto(o.la,o.am);if(s.t=='rep'){const l=line(s.u,s.i);if(!hasN(l.la)||S.set.name=='Marco'||!isClip())auto(l.la,NA(l.am))}if(s.t=='conj')auto(s.parts,s.am)};
const check=()=>{const s=L.steps[L.i],t=L.st,o=BY[s.id];settle(s.t=='type'?okType(t.v,o.la):s.t=='build'?t.w.map(i=>s.o[i]).join(' ')==toks(o.la).join(' '):s.o[t.p]==sol(s))};
const next=()=>{const s=L.steps[L.i];if(L.st.res==null&&!FREE.includes(s.t))return check();step()};
const step=()=>{hush();dropRec();L.i++;L.st={};paint(true)};
const award=(p)=>{L.pts=p;S.days[today()]=(S.days[today()]||0)+p;save()};
const finish=()=>{if(!L.saved){L.saved=true;new Set(L.steps.filter(s=>s.id).map(s=>s.id)).forEach(id=>grade(id,!L.bad[id]));
  if(/^(\d+-\d|T\d)$/.test(L.key))S.done[L.key]=(S.done[L.key]||0)+1;award((L.key=='syl'||L.key=='pairs'?5:L.key[0]=='T'?20:10)+(L.miss?0:5))}
 const m=L.key.match(/^(\d+)-(\d)$/),pc=L.tried?Math.round((L.tried-L.miss)/L.tried*100):100;
 end(`<h2>${L.key[0]=='T'?'Conversazione superata':L.miss?'Fatta':'Nessun errore'}</h2><p>${L.pts} punti, ${pc}% giuste al primo colpo.${L.key[0]=='T'?` Ora sai: ${TAPPE[+L.key[1]].d.toLowerCase()}.`:m?' Hai tessuto un altro pezzo dello scialle.':''}</p>${m?`<div class="sew" style="width:min(100%,360px)">${weave(+m[1],1)}</div>`:''}`,pc<50)};
const end=(h,sad)=>{box.querySelector('.stage>div').className='done';box.querySelector('.stage>div').innerHTML=pot(sad).replace('<svg ','<svg class="pot" ')+h;const e=box.querySelector('.end');e.className='end';const n=nextL();e.innerHTML=`<div><p></p>${/^(\d|T)/.test(L.key)&&n?`<button class="plain" id="fin">Basta così</button><button class="go" data-l="${n.k}">Prossima lezione</button>`:'<button class="go end-b" id="fin">Continua</button>'}</div>`;box.querySelector('.end .go').focus()};

// ---------- Velocità: 60 secondi
const speed=()=>{const pool=seen().filter(o=>o.la.length<24);L={key:'speed',steps:[],i:0,st:{},n:0,left:60,pool:pool.map(o=>o.id)};lock(true);
 box.innerHTML=`<div class="wrap top"><button id="quit" aria-label="Esci">×</button><div class="weave"><i style="width:100%;background:${WV.replace(/"/g,'&quot;')} left/auto 18px"></i></div><b id="clock" role="timer">60</b></div><div class="stage"><div></div></div><div class="end"><div><p id="pts">0 giuste</p></div></div>`;
 speedQ();const t0=Date.now();clearInterval(tick);tick=setInterval(()=>{if(!L)return clearInterval(tick);L.left=Math.max(0,60-(Date.now()-t0)/1000);$('#clock').textContent=Math.ceil(L.left);box.querySelector('.weave i').style.width=L.left/60*100+'%';
  if(!L.left){clearInterval(tick);const r=L.n>S.best;S.best=Math.max(S.best,L.n);L.saved=true;award(Math.min(15,L.n));end(`<h2>${L.n} risposte giuste</h2><p>${r?'È il tuo nuovo record.':`Il tuo record è ${S.best}.`} ${L.pts} punti.</p>`,false)}},200)};
const speedQ=()=>{let id;do id=pick(L.pool);while(id==L.q&&L.pool.length>1);L.q=id;const o=BY[id],w=pick(L.pool.filter(x=>BY[x].it!=o.it));L.o=shuf([id,w]);
 box.querySelector('.stage>div').innerHTML=`<p class="ask">Veloce: che cosa vuol dire?</p><p class="big">${o.la}</p><div class="opts">${L.o.map((x,i)=>`<button data-sp="${i}" style="min-height:72px;font-size:20px">${BY[x].it}<small>${i+1}</small></button>`).join('')}</div>`};

// ---------- Eventi
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,s=L&&L.steps[L.i],t=L&&L.st;
 if(d.say!=null)return void say(d.say.split('|').map(x=>x),d.am,d.slow,d.clip&&'clip');
 if(d.tab)return goTab(d.tab);
 if(d.l)return start(d.l,lesson(d.l));
 if(d.q=='speed')return speed();
 if(d.q)return start(d.q,QUICK[d.q]());
 if(d.thGo){const u=U[d.thGo],a=shuf(u.w).slice(0,8);return start('theme',[match(u.w),...a.map(o=>mk(S.items[o.id]?'toIt':'new',o)),...shuf(a).map(o=>mk('toAm',o)),...shuf(a).slice(0,5).map(o=>mk('type',o))])}
 if(d.b){const i=d.b.indexOf(':'),k=d.b.slice(0,i),v=d.b.slice(i+1);B[k]=k=='t'?v:k=='neg'?v=='true':+v;bld();$(`[data-b="${d.b}"]`)?.focus({preventScroll:true});return}
 if(d.f){fam=+d.f;const y=scrollY;draw();scrollTo(0,y);return $(`[data-f="${fam}"]`).focus({preventScroll:true})}
 if(b.id=='sylq'){const f=FAM[fam],a=VOW.map((_,v)=>syl(f,v)).filter((x,i)=>i||f[0]&&f[0]!='h');return start('syl',shuf(a).map(x=>({t:'syl',c:x[0],a:x[1],o:shuf([x[1],...shuf(a.filter(y=>y!=x)).slice(0,3).map(y=>y[1])])})))}
 if(b.id=='tryv')return void say('dähna näñ, amäsäggənallähu','ደህና ነኝ፣ አመሰግናለሁ');
 if(b.id=='reset'){if(d.sure){S=blank(S.ep+1);save();draw();scrollTo(0,0)}else{d.sure=1;b.textContent='Tocca di nuovo per cancellare tutto'}return}
 if(!L)return;
 if(b.id=='quit'){if(L.saved||L.key=='speed'||L.i==0)return close();t.ask=1;return foot()}
 if(b.id=='stay'){t.ask=0;return paint()}
 if(b.id=='leave'||b.id=='fin')return close();
 if(b.id=='next')return next();
 if(d.sp){if(L.saved)return;const ok=L.o[d.sp]==L.q;if(ok){L.n++;$('#pts').textContent=L.n+(L.n==1?' giusta':' giuste');return speedQ()}b.className='bad';b.disabled=true;L.left&&setTimeout(()=>L&&!L.saved&&L.key=='speed'&&speedQ(),500);return}
 if(b.id=='reveal'){t.open=1;stage();foot();const l=s.id?BY[s.id]:line(s.u,s.i);auto(l.la,NA(l.am));const g=box.querySelector('.stage');g.scrollTop=g.scrollHeight;return $('[data-self="1"]').focus({preventScroll:true})}
 if(d.self){const ok=d.self=='1';if(!s.re)L.tried++;if(!ok){if(!s.re)L.miss++;if(s.id)L.bad[s.id]=1;if(!s.re)L.steps.push({...s,re:1})}return step()}
 if(b.id=='rec')return void toggleRec();
 if(b.id=='playme'){hush();player=new Audio(mine);return void player.play().catch(()=>{})}
 if(d.tr!=null){const i=+d.tr;t.tr=t.tr?.includes(i)?t.tr.filter(x=>x!=i):[...t.tr||[],i];stage();return $(`[data-tr="${i}"]`)?.focus({preventScroll:true})}
 if(b.id=='trall'){t.tr=DLG[s.u][1].map((_,i)=>i);return stage()}
 if(b.id=='playall'){const n=DLG[s.u][1].map((_,i)=>line(s.u,i)).filter(l=>!hasN(l.la)||S.set.name=='Marco'||!isClip());return void say(n.map(l=>l.la),n.map(l=>NA(l.am)).join('። '))}
 if(d.o){if(t.res!=null)return;t.p=+d.o;stage();foot();return $('#next').focus({preventScroll:true})}
 if(d.w){t.w.push(+d.w);stage();return foot()}
 if(d.un){t.w.splice(+d.un,1);stage();return foot()}
 if(d.c){const f=$('#ans');f.setRangeText(d.c,f.selectionStart,f.selectionEnd,'end');t.v=f.value;f.focus();return $('#next').disabled=!norm(t.v)}
 if(d.m){t.err=null;const k=d.m[0],id=d.m.slice(1);if(k=='a')auto(BY[id].la,BY[id].am);if(!t.sel||t.sel[0]==k)t.sel=t.sel==d.m?null:d.m;
  else{const o=t.sel.slice(1);if(o==id){t.ok.push(id);t.sel=null;if(t.ok.length==s.a.length)return settle(true)}else{t.err=[t.sel,d.m];L.bad[id]=L.bad[o]=1;t.sel=null}}stage();$(`[data-m="${d.m}"]:enabled`)?.focus()}
});
document.addEventListener('toggle',e=>{const i=e.target.dataset?.th;if(i!=null&&!q)e.target.open?openTh.add(+i):openTh.delete(+i)},true);
document.addEventListener('input',e=>{const i=e.target;if(i.id=='ans'){L.st.v=i.value;$('#next').disabled=!norm(i.value)}
 if(i.id=='q'){q=i.value;list()}if(i.id=='name'){nm=i.value;$('#nameout').textContent=toFidel(nm)}if(i.id=='myname')setOpt({name:i.value.trim()||'Marco'})});
document.addEventListener('change',e=>{const i=e.target,m={goal:()=>({goal:+i.value}),myf:()=>({f:i.value=='1'}),voice:()=>({voice:i.value}),showam:()=>({am:i.checked}),hear:()=>({hear:i.checked})}[i.id];if(m){setOpt(m());voiceUi();if(i.id=='goal'){const y=scrollY;draw();scrollTo(0,y);$('#goal').focus()}}});
document.addEventListener('keydown',e=>{if(!L||L.saved)return;if(e.key=='Escape')return $('#quit')?.click();
 if(L.key=='speed'){if(e.key=='1'||e.key=='2')$(`[data-sp="${e.key-1}"]:enabled`)?.click();return}
 const s=L.steps[L.i],t=L.st;
 if(e.key=='Enter'&&(e.target.id=='ans'||e.target==document.body)){e.preventDefault();$('#next:enabled,#reveal')?.click()}
 if(/^[1-4]$/.test(e.key)&&CH.includes(s.t)&&t.res==null&&!t.ask)$(`[data-o="${e.key-1}"]`)?.click()});

// ---------- Avvio
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({L:L?.key=='speed'?null:L,q,nm,fam,B}));
const boot=d=>{let h=location.hash.slice(1);h=OLD[h]||h;if(pages[h])tab=h;if(d?.q)q=d.q;if(typeof d?.nm=='string')nm=d.nm;if(FAM[d?.fam])fam=d.fam;if(VERBI[d?.B?.v])B=d.B;draw();
 if(d?.L?.steps&&!d.L.saved&&d.L.steps.every(s=>(!s.id||BY[s.id])&&(s.u==null||DLG[s.u]))){L=d.L;open()}};
if(hot?.ready)hot.ready(boot);else boot(hot?.data);
const calm=()=>!L&&!/^(name|q|myname)$/.test(document.activeElement?.id);
const refresh=()=>{voiceUi();if(calm()){const y=scrollY;draw();scrollTo(0,y)}};
findVoice();try{speechSynthesis.addEventListener('voiceschanged',()=>{const b=!!sys;findVoice();if(b!=!!sys)refresh()})}catch{}
for(const[k,f]of[['nat','voce'],['clip','audio']])Promise.all([fetch(f+'.json').then(r=>r.ok?r.json():Promise.reject()),fetch(f+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject())]).then(([ix,by])=>{SETS[k]={ix,by};refresh()}).catch(()=>{});
const use=async n=>{try{return await window.claude?.use?.(n)||null}catch{return null}};
use('tts').then(t=>{if(t){tts=t;refresh()}});
(async()=>{const[db,user]=await Promise.all([use('db'),use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;ref=db.doc('data/users/'+id+'/progress');
 ref.onSnapshot(sn=>{if(sn.exists){const r=clean(sn.data()),m=merge(S,r),chg=canon(m)!=canon(S);S=m;local();
   if(!sn.metadata?.fromCache){ready=true;saveMsg='I progressi sono salvati nel tuo account.';note();if(canon(S)!=canon(r))push()}
   if(chg)refresh()}
  else if(!sn.metadata?.fromCache){ready=true;if(xp())push()}},()=>{saveMsg='Non riesco a leggere i progressi dal tuo account: per ora restano in questo browser.';note()})})();
}
