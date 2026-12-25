(()=>{
const $=id=>document.getElementById(id),E=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),L='ABCDEFGHIJ',cln=h=>DOMPurify.sanitize(h||'');
const POS=[['Bilangan',75,655],['Pola Bilangan',180,610],['Aljabar',285,655],['Peluang',70,400],['Data',180,335],['Fungsi',290,400],['Transformasi Geometri',95,190],['Geometri dan Pengukuran',265,120]],LBL=[['Bilangan'],['Pola Bilangan'],['Aljabar'],['Peluang'],['Data'],['Fungsi'],['Transformasi','Geometri'],['Geometri dan','Pengukuran']];
const AV='<rect x="-7" y="-52" width="14" height="14" fill="#ffd6a5"/><rect x="-7" y="-52" width="14" height="5" fill="#4a2f1b"/><rect x="-4" y="-45" width="2" height="3" fill="#222"/><rect x="2" y="-45" width="2" height="3" fill="#222"/><rect x="-7" y="-38" width="14" height="17" fill="#3a7bd5"/><rect x="-12" y="-38" width="5" height="14" fill="#ffd6a5"/><rect x="7" y="-38" width="5" height="14" fill="#ffd6a5"/><rect x="-7" y="-21" width="6" height="16" fill="#2b2d6e"/><rect x="1" y="-21" width="6" height="16" fill="#2b2d6e"/>';
let gm,best={},cur=+localStorage.zpos||0,uid,nm='',mute=localStorage.zmute==='1',ac,tm;
const guru=()=>$('peran').textContent.includes('admin');
const css=document.createElement('style');css.textContent=`
#gm{position:fixed;inset:0;z-index:90;background:#2a8fd6;color:#fff;font-family:system-ui,sans-serif;overflow:hidden;-webkit-user-select:none;user-select:none}
#gm button{width:auto!important;min-height:40px!important;padding:6px 14px!important;margin:0!important;border-radius:14px!important;font-size:.95rem!important}
#gmap{position:absolute;inset:0;padding-top:56px}#gmap svg{width:100%;height:100%;display:block}
#ghd{position:absolute;top:0;left:0;right:0;height:56px;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;background:linear-gradient(#0b2a5acc,#0b2a5a00)}
.glogo{display:flex;align-items:center;gap:8px;font-weight:800;font-size:clamp(.9rem,3.6vw,1.2rem)}.glogo img{height:40px;width:auto}.gbt{display:flex;gap:6px}
#gcl{position:absolute;inset:0;z-index:7;pointer-events:none}#gcl i{position:absolute;top:0;bottom:0;width:56%;transition:transform 1.8s cubic-bezier(.6,0,.3,1);filter:drop-shadow(0 0 28px #8ac)}
#gcl .cl{left:0;background:radial-gradient(circle at 100% 12%,#fff 0 11%,#fff0 11.5%),radial-gradient(circle at 100% 38%,#fff 0 13%,#fff0 13.5%),radial-gradient(circle at 100% 64%,#fff 0 12%,#fff0 12.5%),radial-gradient(circle at 100% 90%,#fff 0 13%,#fff0 13.5%),linear-gradient(90deg,#fff 0 80%,#fff0)}
#gcl .cr{right:0;background:radial-gradient(circle at 0 25%,#fff 0 12%,#fff0 12.5%),radial-gradient(circle at 0 52%,#fff 0 13%,#fff0 13.5%),radial-gradient(circle at 0 78%,#fff 0 12%,#fff0 12.5%),linear-gradient(270deg,#fff 0 80%,#fff0)}
#gcl.buka .cl{transform:translateX(-108%)}#gcl.buka .cr{transform:translateX(108%)}
#gl{position:absolute;inset:0;z-index:9;display:grid;place-content:center;justify-items:center;gap:14px;background:radial-gradient(circle at 50% 35%,#3a9be0,#0b2a5a);transition:opacity .5s}#gl.off{opacity:0;pointer-events:none}
#gl img{width:min(150px,40vw);height:auto;animation:gb .8s ease-in-out infinite alternate}@keyframes gb{to{transform:translateY(-12px)}}
.gbar{display:block;width:150px;height:6px;border-radius:6px;background:#fff3;overflow:hidden;position:relative}.gbar::after{content:"";position:absolute;inset:0;width:45%;background:linear-gradient(90deg,#ffd54a,#ff7a00);animation:gs 1s ease-in-out infinite}@keyframes gs{from{transform:translateX(-100%)}to{transform:translateX(230%)}}
.nd{cursor:pointer}.nd text{pointer-events:none}
#gq{position:absolute;inset:0;z-index:6;overflow:auto;padding:64px 12px 16px;background:linear-gradient(#2a8fd6,#0b2a5a)}.gqi{max-width:640px;margin:0 auto;display:grid;gap:10px}
.gh{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:700}.tb{height:10px;border-radius:8px;background:#fff3;overflow:hidden}.tb i{display:block;height:100%;width:100%;background:#3ddc97}.tb i.lo{background:#ff6b6b}
.gqt{font-size:clamp(1rem,2.6vw,1.25rem);background:#ffffff1f;border-radius:18px;padding:14px;max-height:34vh;overflow:auto;line-height:1.5}.gqt img,.pr img{max-width:100%}
.blk{position:relative}.gav{position:absolute;left:6px;top:0;width:46px;height:64px}
.bk{display:flex;gap:10px;align-items:center;margin:8px 0 8px 62px;padding:12px 14px;border-radius:14px;background:linear-gradient(#ffd27a,#ff9f1a);color:#3a2100;font-weight:600;box-shadow:0 6px 0 #c76a00;cursor:pointer}.bk.on{outline:3px solid #fff}.bk.ok{background:linear-gradient(#7bf0b0,#1fbf73);box-shadow:0 6px 0 #0d7a47}.bk.no{background:linear-gradient(#ff9a9a,#e04646);box-shadow:0 6px 0 #922}
.gnv{display:flex;gap:10px;justify-content:center}.gnv button{min-width:64px}
.pr{display:flex;gap:10px;align-items:center;margin:8px 0;padding:10px 12px;border-radius:14px;background:#ffffff22}.pr.ok{background:#1fbf7388}.pr.no{background:#e0464688}.pr.on{outline:3px solid #ffd54a}
.ci{width:46px;height:46px;border-radius:50%;border:3px dashed #fff;display:grid;place-items:center;flex:none;cursor:pointer}.ci.s{border-color:#ffd54a}.ci.ok{border:3px solid #3ddc97}
.mb{display:inline-block;width:38px;height:38px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff,var(--c) 45%,#222 150%);cursor:pointer}.mb.s{box-shadow:0 0 0 4px #ffd54a}.mb.ph{opacity:.15;cursor:default}.m0{--c:#ff5a5a}.m1{--c:#4aa8ff}.m2{--c:#ffd54a}.m3{--c:#3ddc97}
.tray{display:flex;gap:16px;justify-content:center;padding:12px;border-radius:18px;background:#0b2a5a88;min-height:62px}
.sp{margin-left:auto;min-width:74px;text-align:center;border:3px dashed #fff8;border-radius:10px;padding:6px;font-weight:800;opacity:.5}.sp.f{opacity:1;border-style:solid;transform:rotate(-8deg)}.sp.c0{color:#3ddc97;border-color:#3ddc97}.sp.c1{color:#ff8a8a;border-color:#ff8a8a}.sp.n{animation:sti .3s}@keyframes sti{from{transform:scale(2.4) rotate(-20deg);opacity:0}}
.stp{display:flex;gap:10px;justify-content:center}.stp button{min-width:120px}
.gres{text-align:center;display:grid;gap:10px;justify-items:center}.gmk{width:min(150px,40vw);height:auto}.gst{font-size:3rem;letter-spacing:6px;color:#ffffff55}.gst .f{color:#ffd54a;animation:sti .5s}
.gmd{position:absolute;inset:0;z-index:20;display:grid;place-items:center;background:#000a;padding:12px}.gcard{background:#0b2a5a;border-radius:20px;padding:16px;width:min(560px,100%);max-height:86vh;overflow:auto;display:grid;gap:10px}.gcard table{width:100%;border-collapse:collapse;font-size:.88rem}.gcard td,.gcard th{padding:6px;border-bottom:1px solid #fff3;text-align:left}
.gcard select{width:100%;padding:10px;border-radius:12px}.gts{position:absolute;left:50%;bottom:20px;transform:translateX(-50%);z-index:30;background:#000c;padding:10px 16px;border-radius:14px;max-width:90vw}
@media(prefers-reduced-motion:reduce){#gl img,.gbar::after{animation:none}#gcl i{transition-duration:.01s}}`;document.head.append(css);

const A=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}return ac};
const tn=(f,d=.15,t='sine',v=.25,w=0,f2)=>{if(mute)return;const c=A();if(!c)return;const o=c.createOscillator(),g=c.createGain(),s=c.currentTime+w;o.type=t;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.01);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(c.destination);o.start(s);o.stop(s+d+.02)};
const S={klik:()=>tn(660,.07,'triangle',.22),awan:()=>{tn(180,1.4,'sawtooth',.08,0,420);tn(240,1.4,'sine',.12,.1,520)},lompat:()=>tn(380,.14,'square',.12,0,720),benar:()=>[523,659,784,1047].forEach((f,i)=>tn(f,.16,'triangle',.3,i*.08)),salah:()=>tn(300,.3,'sine',.28,0,190),warn:()=>tn(1000,.08,'square',.15),habis:()=>[500,400,300].forEach((f,i)=>tn(f,.22,'sawtooth',.2,i*.14)),bintang:i=>[0,1,2].forEach(k=>tn(784+i*220+k*4,.3,'triangle',.3,k?.05:0)),menang:()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>tn(f,.22,'triangle',.3,i*.12)),stamp:()=>{tn(140,.12,'square',.3,0,90);tn(520,.1,'triangle',.2,.05)}};
const ts=m=>{if(!gm)return;const d=document.createElement('div');d.className='gts';d.textContent=m;gm.append(d);setTimeout(()=>d.remove(),3400)};
const tex=r=>{if(window.katex)r.querySelectorAll('.tex').forEach(e=>{try{katex.render(e.dataset.tex||'',e,{throwOnError:false,displayMode:e.dataset.mode==='d'})}catch(x){}})};

async function muat(){try{const{data:{user}}=await db.auth.getUser();uid=user?.id;nm=(user?.email||'').split('@')[0];const p=await db.from('profiles').select('nama').eq('id',uid).maybeSingle();if(p.data?.nama)nm=p.data.nama}catch(e){}
 try{const r=await db.from('game_hasil').select('*').eq('uid',uid);best={};(r.data||[]).forEach(x=>best[x.pos]=x)}catch(e){}}

window.bukaGame=async()=>{if($('gm'))return;A();S.klik();try{document.documentElement.requestFullscreen?.()}catch(e){}
 gm=document.createElement('div');gm.id='gm';
 gm.innerHTML=`<div id="gmap"></div><div id="ghd"><div class="glogo"><img src="maskot.png" alt=""><span>Zenova Game Mode</span></div><div class="gbt"><button id="gb-lb" aria-label="Leaderboard">🏆</button>${guru()?'<button id="gb-gr" aria-label="Dasbor guru">📊</button>':''}<button id="gb-mu" aria-label="Suara">${mute?'🔇':'🔊'}</button><button id="gb-x" aria-label="Keluar dari Game Mode">✕ Keluar</button></div></div><div id="gcl"><i class="cl"></i><i class="cr"></i></div><div id="gl"><img src="maskot.png" alt=""><b>Zenova Game Mode</b><span class="gbar"></span></div>`;
 document.body.append(gm);
 $('gb-x').onclick=keluar;$('gb-lb').onclick=()=>{S.klik();papan()};if($('gb-gr'))$('gb-gr').onclick=()=>{S.klik();dasbor()};
 $('gb-mu').onclick=e=>{mute=!mute;localStorage.zmute=mute?'1':'0';e.currentTarget.textContent=mute?'🔇':'🔊';S.klik()};
 await Promise.all([muat(),new Promise(r=>setTimeout(r,1600))]);if(!gm)return;
 peta();$('gl').classList.add('off');setTimeout(()=>{if(!gm)return;S.awan();$('gcl').classList.add('buka');setTimeout(()=>$('gcl')?.remove(),2000)},350)};

function keluar(){S.klik();clearInterval(tm);if(document.fullscreenElement)document.exitFullscreen?.();gm?.remove();gm=null;[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Beranda')?.click()}

function peta(){const b=i=>best[POS[i][0]]?.bintang||0,cl=i=>i<3?'#3a7bd5':i<6?'#e8833a':'#c04ad8',T='paint-order="stroke" stroke="#0b2a5a" stroke-width="3" stroke-linejoin="round"';
 let s=`<svg viewBox="0 0 360 760" preserveAspectRatio="xMidYMid meet"><defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8be6f7"/><stop offset="1" stop-color="#2a8fd6"/></linearGradient></defs><rect width="360" height="760" fill="url(#sea)"/>
<text x="20" y="76" font-size="30" opacity=".85">☁️</text><text x="300" y="52" font-size="26" opacity=".7">☁️</text><text x="30" y="530" font-size="24">⛵</text><text x="322" y="572" font-size="22">🐬</text>
<ellipse cx="180" cy="654" rx="168" ry="80" fill="#f3d9a0"/><ellipse cx="180" cy="647" rx="154" ry="68" fill="#8fd16a"/>
<ellipse cx="180" cy="387" rx="172" ry="102" fill="#f3d9a0"/><ellipse cx="180" cy="380" rx="158" ry="90" fill="#4fbf7f"/>
<ellipse cx="185" cy="172" rx="176" ry="112" fill="#f3d9a0"/><ellipse cx="185" cy="165" rx="162" ry="100" fill="#2ec4b6"/>
<text x="62" y="312" font-size="20">🌳</text><text x="300" y="312" font-size="20">🌳</text><text x="22" y="632" font-size="20">🌳</text><text x="326" y="628" font-size="22">🌴</text><text x="18" y="258" font-size="24">🌴</text><text x="314" y="236" font-size="24">🌴</text><text x="188" y="238" font-size="18">🌺</text>
<polyline points="${POS.map(p=>p[1]+','+p[2]).join(' ')}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="1 9" stroke-linecap="round"/>`;
 POS.forEach((p,i)=>{const st=b(i),x=p[1],y=p[2];s+=`<g class="nd" data-i="${i}"><circle cx="${x}" cy="${y}" r="26" fill="#fff" opacity=".35"/><circle cx="${x}" cy="${y}" r="20" fill="${cl(i)}" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">${i+1}</text><text x="${x}" y="${y+41}" text-anchor="middle" font-size="14" fill="#ffd54a" ${T}>${'★'.repeat(st)}<tspan fill="#fff">${'☆'.repeat(3-st)}</tspan></text><text text-anchor="middle" font-size="10" font-weight="700" fill="#fff" ${T}>${LBL[i].map((t,k)=>`<tspan x="${x}" y="${y+56+k*12}">${E(t)}</tspan>`).join('')}</text></g>`});
 s+=`<g font-weight="700" fill="#fff" text-anchor="middle"><rect x="105" y="8" width="160" height="24" rx="12" fill="#0b2a5acc"/><text x="185" y="25" font-size="12">Level 3 · Pulau Tropis</text><rect x="236" y="490" width="118" height="36" rx="12" fill="#0b2a5acc"/><text x="295" y="505" font-size="10">Level 2</text><text x="295" y="519" font-size="10">Pulau Lumayan Besar</text><rect x="8" y="716" width="104" height="36" rx="12" fill="#0b2a5acc"/><text x="60" y="731" font-size="10">Level 1</text><text x="60" y="745" font-size="10">Pulau Kecil</text></g><g id="av" transform="translate(${POS[cur][1]} ${POS[cur][2]-8})">${AV}</g></svg>`;
 $('gmap').innerHTML=s;$('gmap').querySelectorAll('.nd').forEach(g=>g.onclick=async()=>{if(busy)return;busy=1;S.klik();await pindah(+g.dataset.i);busy=0;sheet(+g.dataset.i)})}
let busy=0;
const hop=(a,b)=>new Promise(r=>{S.lompat();const[x0,y0]=[POS[a][1],POS[a][2]],[x1,y1]=[POS[b][1],POS[b][2]],t0=performance.now(),av=$('av');const f=t=>{if(!av){r();return}const k=Math.min(1,(t-t0)/420);av.setAttribute('transform',`translate(${x0+(x1-x0)*k} ${y0+(y1-y0)*k-8-Math.sin(Math.PI*k)*26})`);k<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)});
async function pindah(t){while(cur!==t&&gm){const n=cur+(t>cur?1:-1);await hop(cur,n);cur=n}localStorage.zpos=cur}
function mdl(h){const d=document.createElement('div');d.className='gmd';d.innerHTML=`<div class="gcard">${h}<button class="gx">Tutup</button></div>`;gm.append(d);d.querySelector('.gx').onclick=()=>{S.klik();d.remove()};return d}
function sheet(i){const n=POS[i][0],b=best[n],d=mdl(`<h2 style="margin:0">Pos ${i+1}: ${E(n)}</h2><div style="font-size:2rem;color:#ffd54a">${'★'.repeat(b?.bintang||0)}<span style="color:#fff6">${'☆'.repeat(3-(b?.bintang||0))}</span></div><p style="margin:0">${b?`Terbaik: ${b.benar} benar · poin kecepatan ${b.poin}`:'Belum pernah dimainkan.'}</p><p style="margin:0;opacity:.85">Maksimal 15 soal, batas sesi 40 menit.</p><button id="gmu">▶ Mulai</button>`);d.querySelector('#gmu').onclick=()=>{S.klik();d.remove();kuis(i)}}

async function kuis(i){const nama=POS[i][0],{data,error}=await db.rpc('game_soal',{p:nama});if(error){ts('Soal Game belum siap: '+error.message);return}
 let q=(data||[]).filter(x=>['pg','pgk','kat'].includes(x.type)&&x.opts?.length>=2);if(!q.length){ts('Belum ada soal pada pos ini. Guru dapat menambah lewat Bank soal › Game.');return}
 q=q.sort(()=>Math.random()-.5).slice(0,15);ronde({i,q,n:0,benar:0,detik:0,mulai:Date.now()})}

function ronde(st){clearInterval(tm);$('gq')?.remove();if(st.n>=st.q.length||Date.now()-st.mulai>=2400000)return selesai(st);
 const s=st.q[st.n],T=Math.max(5,+s.waktu||60),sisa=Math.max(0,2400-(Date.now()-st.mulai)/1000),q=document.createElement('div');q.id='gq';
 q.innerHTML=`<div class="gqi"><div class="gh"><span>Soal ${st.n+1}/${st.q.length}</span><span>⏱ <b id="tt">${T}</b> dtk</span><span>Sesi ${Math.floor(sisa/60)} mnt</span></div><div class="tb"><i id="tbar"></i></div><div class="gqt">${cln(s.text)}</div><div id="ga"></div></div>`;gm.append(q);
 let dn=0;const t0=Date.now(),fin=(ok,rev,habis)=>{if(dn)return;dn=1;clearInterval(tm);st.detik+=Math.min(T,(Date.now()-t0)/1000);if(ok)st.benar++;habis?S.habis():ok?S.benar():S.salah();rev?.();if(habis)ts('Waktu habis, soal ini bernilai 0 poin.');setTimeout(()=>{st.n++;ronde(st)},habis?1500:1300)};
 s.type==='pg'?pg(s,fin):s.type==='pgk'?pgk(s,fin):pk(s,fin);tex(q);
 let lastW=99;tm=setInterval(()=>{const l=T-(Date.now()-t0)/1000;$('tbar').style.width=Math.max(0,l/T*100)+'%';$('tt').textContent=Math.max(0,Math.ceil(l));if(l<=5){$('tbar').className='lo';const c=Math.ceil(l);if(c!==lastW&&c>0){lastW=c;S.warn()}}if(l<=0)fin(false,()=>{},true)},100)}

function pg(s,fin){const a=$('ga'),O=s.opts.slice(0,6);let k=0;
 a.innerHTML=`<div class="blk">${O.map((o,j)=>`<div class="bk" data-j="${j}"><b>${L[j]}</b><span>${cln(o)}</span></div>`).join('')}<svg class="gav" viewBox="-14 -56 28 56">${AV}</svg></div><div class="gnv"><button id="gp">‹</button><button id="gj">Jawab</button><button id="gn">›</button></div>`;
 const rows=[...a.querySelectorAll('.bk')],av=a.querySelector('.gav');let y0=null;
 const go=j=>{k=Math.max(0,Math.min(O.length-1,j));rows.forEach((r,n)=>r.classList.toggle('on',n===k));const y=rows[k].offsetTop+rows[k].offsetHeight/2-32;if(y0!==null&&y0!==y){S.lompat();av.animate([{transform:`translateY(${y0}px)`},{transform:`translateY(${Math.min(y0,y)-26}px)`},{transform:`translateY(${y}px)`}],{duration:320,easing:'ease-out'})}av.style.transform=`translateY(${y}px)`;y0=y};
 tex(a);go(0);rows.forEach((r,j)=>r.onclick=()=>go(j));$('gp').onclick=()=>go(k-1);$('gn').onclick=()=>go(k+1);
 $('gj').onclick=()=>{const key=+s.key[0];fin(k===key,()=>{rows[key].classList.add('ok');if(k!==key)rows[k].classList.add('no')})}}

function pgk(s,fin){const a=$('ga'),O=s.opts.slice(0,8),M=[null,null,null,null],key=new Set((s.key||[]).map(Number));let sel=null;
 const R=()=>{a.innerHTML=`<div>${O.map((o,j)=>{const m=M.indexOf(j);return`<div class="pr"><i class="ci${m>=0&&sel===m?' s':''}" data-c="${j}">${m>=0?`<u class="mb m${m}${sel===m?' s':''}"></u>`:''}</i><span>${cln(o)}</span></div>`}).join('')}</div><div class="tray" data-t>${M.map((v,m)=>v===null?`<u class="mb m${m}${sel===m?' s':''}" data-m="${m}"></u>`:'<u class="mb ph"></u>').join('')}</div><div class="gnv"><button id="gj">Jawab</button></div>`;tex(a);
  a.querySelectorAll('[data-m]').forEach(e=>e.onclick=ev=>{ev.stopPropagation();S.klik();const m=+e.dataset.m;sel=sel===m?null:m;R()});
  a.querySelectorAll('[data-c]').forEach(e=>e.onclick=()=>{const j=+e.dataset.c,m=M.indexOf(j);if(m>=0){S.klik();sel=sel===m?null:m}else if(sel!==null){S.lompat();M[sel]=j;sel=null}R()});
  a.querySelector('[data-t]').onclick=()=>{if(sel!==null&&M[sel]!==null){S.klik();M[sel]=null;sel=null;R()}};
  $('gj').onclick=()=>{const pil=new Set(M.filter(v=>v!==null));fin(pil.size===key.size&&[...pil].every(v=>key.has(v)),()=>a.querySelectorAll('[data-c]').forEach(e=>{const j=+e.dataset.c;e.parentNode.classList.add(key.has(j)?'ok':pil.has(j)?'no':'x')}))}};R()}

function pk(s,fin){const a=$('ga'),C=s.cats||['Benar','Salah'],O=s.opts.slice(0,8),A2=[];let cu=0,nw=-1;
 const R=()=>{const lengkap=O.every((_,j)=>A2[j]!==undefined);a.innerHTML=`<div>${O.map((o,j)=>`<div class="pr${cu===j?' on':''}" data-r="${j}"><b>${L[j]}</b><span>${cln(o)}</span><i class="sp${A2[j]!==undefined?' f c'+A2[j]:''}${nw===j?' n':''}">${A2[j]!==undefined?E(C[A2[j]]):'—'}</i></div>`).join('')}</div><div class="stp"><button data-s="0">🟢 ${E(C[0])}</button><button data-s="1">🔴 ${E(C[1])}</button></div><div class="gnv"><button id="gj" ${lengkap?'':'disabled'}>Jawab</button></div>`;tex(a);
  a.querySelectorAll('[data-r]').forEach(e=>e.onclick=()=>{S.klik();cu=+e.dataset.r;nw=-1;R()});
  a.querySelectorAll('[data-s]').forEach(e=>e.onclick=()=>{S.stamp();A2[cu]=+e.dataset.s;nw=cu;let n=O.findIndex((_,j)=>j>cu&&A2[j]===undefined);if(n<0)n=O.findIndex((_,j)=>A2[j]===undefined);if(n>=0)cu=n;R()});
  $('gj').onclick=()=>fin(O.every((_,j)=>String(A2[j])===String(s.key[j])),()=>a.querySelectorAll('[data-r]').forEach(e=>{const j=+e.dataset.r;e.classList.add(String(A2[j])===String(s.key[j])?'ok':'no')}))};R()}

async function selesai(st){clearInterval(tm);const nama=POS[st.i][0],n=st.q.length,b15=Math.floor(st.benar*15/n+1e-9),bint=b15>=15?3:b15>=10?2:b15>=5?1:0,d=Math.round(st.detik),poin=bint?(d<900?12.5:d<1200?10:d<=1800?8:6):0;
 const q=document.createElement('div');q.id='gq';q.innerHTML=`<div class="gqi gres"><img class="gmk" src="maskot.png" alt="Maskot Zenova"><h2 style="margin:0">${bint?'Hebat!':'Ayo coba lagi!'}</h2><div class="gst">${[0,1,2].map(k=>`<span class="${k<bint?'f':''}">★</span>`).join('')}</div><p>${st.benar} dari ${n} benar · waktu ${Math.floor(d/60)}:${String(d%60).padStart(2,'0')} · poin kecepatan ${poin}</p><button id="gr">Main lagi</button><button id="gk">Kembali ke peta</button></div>`;
 $('gq')?.remove();gm.append(q);bint?S.menang():S.salah();for(let k=0;k<bint;k++)setTimeout(()=>S.bintang(k),500+k*450);
 $('gr').onclick=()=>{S.klik();q.remove();kuis(st.i)};$('gk').onclick=()=>{S.klik();q.remove();peta()};
 const lama=best[nama],lebih=!lama||bint>lama.bintang||(bint===lama.bintang&&(poin>lama.poin||(poin===lama.poin&&st.benar>lama.benar)));
 if(lebih&&uid){const row={uid,nama:nm,pos:nama,benar:st.benar,bintang:bint,detik:d,poin};const{error}=await db.from('game_hasil').upsert(row,{onConflict:'uid,pos'});if(error)ts('Skor belum tersimpan: '+error.message);else best[nama]=row}}

async function papan(){const d=mdl('<h2 style="margin:0">🏆 Leaderboard</h2><p>Memuat…</p>'),{data,error}=await db.from('game_hasil').select('uid,nama,pos,bintang,poin,benar');
 if(error){d.querySelector('p').textContent='Belum dapat dimuat: '+error.message;return}
 const m={};(data||[]).forEach(x=>{const r=m[x.uid]||(m[x.uid]={nama:x.nama||'Siswa',poin:0,bintang:0,pos:0});r.poin+=+x.poin;r.bintang+=x.bintang;r.pos++});
 const L2=Object.values(m).sort((a,b)=>b.poin-a.poin||b.bintang-a.bintang||b.pos-a.pos).slice(0,50);
 d.querySelector('p').outerHTML=L2.length?`<table><tr><th>#</th><th>Nama</th><th>Poin</th><th>★</th><th>Pos</th></tr>${L2.map((r,i)=>`<tr><td>${['🥇','🥈','🥉'][i]||i+1}</td><td>${E(r.nama)}</td><td>${r.poin}</td><td>${r.bintang}</td><td>${r.pos}/8</td></tr>`).join('')}</table>`:'<p>Belum ada yang bermain.</p>'}

async function dasbor(){const d=mdl('<h2 style="margin:0">📊 Dasbor Guru</h2><p>Memuat…</p>'),{data,error}=await db.from('game_hasil').select('*').order('dibuat',{ascending:false}).limit(2000);
 if(error){d.querySelector('p').textContent='Belum dapat dimuat: '+error.message;return}
 const M={};(data||[]).forEach(x=>{const r=M[x.uid]||(M[x.uid]={nama:x.nama||'Siswa',pos:{}});r.pos[x.pos]=x});
 const U=Object.entries(M).sort((a,b)=>a[1].nama.localeCompare(b[1].nama)),jm=(r,f)=>Object.values(r.pos).reduce((s,x)=>s+(+x[f]||0),0),wk=x=>Math.floor(x.detik/60)+':'+String(x.detik%60).padStart(2,'0');
 const LV=[[0,3],[3,6],[6,8]],ring=r=>LV.map(([a,b])=>{const v=POS.slice(a,b).map(p=>r.pos[p[0]]).filter(Boolean);return v.length+'/'+(b-a)+' ('+v.reduce((s,x)=>s+x.bintang,0)+'★)'}).join(' · ');
 const semua=()=>U.length?`<table><tr><th>Nama</th><th>Pos</th><th>★</th><th>Poin</th><th>Level 1 · 2 · 3</th></tr>${U.map(([id,r])=>`<tr data-u="${id}" style="cursor:pointer"><td>${E(r.nama)}</td><td>${Object.keys(r.pos).length}/8</td><td>${jm(r,'bintang')}</td><td>${jm(r,'poin')}</td><td>${ring(r)}</td></tr>`).join('')}</table>`:'<p>Belum ada data.</p>',
 detail=id=>{const r=M[id];return`<table><tr><th>Level</th><th>Pos</th><th>Benar</th><th>★</th><th>Waktu</th><th>Poin</th></tr>${POS.map((p,i)=>{const x=r.pos[p[0]];return`<tr><td>${i<3?1:i<6?2:3}</td><td>${E(p[0])}</td>${x?`<td>${x.benar}</td><td>${x.bintang}</td><td>${wk(x)}</td><td>${x.poin}</td>`:'<td colspan="4" style="opacity:.6">belum dimainkan</td>'}</tr>`}).join('')}</table>`};
 d.querySelector('p').outerHTML=`<button id="gks">Kelola soal Game (Bank soal)</button><select id="gfs"><option value="">Semua siswa</option>${U.map(([id,r])=>`<option value="${id}">${E(r.nama)}</option>`).join('')}</select><div id="gfa"></div>`;
 const isi=()=>{const v=$('gfs').value;$('gfa').innerHTML=v?detail(v):semua();$('gfa').querySelectorAll('[data-u]').forEach(t=>t.onclick=()=>{$('gfs').value=t.dataset.u;isi()})};
 $('gfs').onchange=isi;isi();
 d.querySelector('#gks').onclick=()=>{localStorage.zkat='Game · Bilangan';keluar();setTimeout(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Bank soal')?.click(),300)}}
})();
