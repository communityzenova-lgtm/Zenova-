(()=>{
const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),L='ABCDEFGHIJ',bs=h=>DOMPurify.sanitize(h||'');
const css=document.createElement('style');css.textContent=`.c,.k,.t,#auth,#fm,details{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;animation:none!important}
.kw{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:8px 0}.kt{width:100%;min-width:540px;border-collapse:collapse}.kt td,.kt th{overflow-wrap:normal;word-break:normal}.kt td:nth-child(2){min-width:260px}.kt th{border-bottom:2px solid #ffffff66;padding:10px 8px}.kt td{border-bottom:1px solid #ffffff33;padding:10px 8px;vertical-align:middle}.kt td:first-child,.kt th:first-child{width:2.4em;text-align:center}.kt td:nth-child(n+3),.kt th:nth-child(n+3){text-align:center;width:clamp(58px,15%,120px)}.kt input[type=radio]{width:22px;height:22px;margin:0}.kt tbody tr:has(input:checked){background:#2b8cff26}@media(max-width:480px){.kt th,.kt td{padding:8px 4px;font-size:.92em}}
#zg{position:fixed;inset:0;z-index:2147483000;background:#000e;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:12px}#zg img{max-width:96vw;max-height:calc(100dvh - 96px);object-fit:contain;border-radius:8px;background:#fff}#zg button{width:auto;min-width:150px}
#ep>.c{position:fixed;inset:0;z-index:60;margin:0!important;border-radius:0!important;overflow:auto;-webkit-overflow-scrolling:touch;background:#07172d!important;padding:16px 16px 96px!important}#ep>.c #es,#ep>.c #et{position:sticky;bottom:8px;z-index:2}
.gr{display:grid;gap:8px;margin:10px 0}.gb{display:grid;grid-template-columns:minmax(70px,30%) 1fr 2.4em;gap:8px;align-items:center}.gb span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.9em}.gb i{height:14px;border-radius:8px;background:linear-gradient(90deg,var(--c) var(--w),#ffffff22 var(--w))}
.dn{width:104px;height:104px;border-radius:50%;margin:6px auto;display:grid;place-items:center;background:conic-gradient(#4fb4ff calc(var(--p)*1%),#ffffff22 0)}.dn::after{content:attr(data-n);width:74px;height:74px;border-radius:50%;background:#0b2250;display:grid;place-content:center;font-weight:700;font-size:1.3rem}
#mapel{display:none!important}#bank:not(.ws)>:not(#fd){display:none!important}#bank.ws>#fd{display:none}
.fg{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}.fk{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:16px;text-align:left;min-height:110px}.fk .fi{font-size:2rem}.fk small{opacity:.85}
#bank.ws:not([hidden]){position:fixed;inset:0;z-index:55;display:flex;flex-direction:column;gap:8px;padding:10px;background:#07172d;overflow:hidden}#bank.ws #ed{flex:1;height:auto!important;min-height:0}
#wb{display:flex;flex-wrap:wrap;gap:6px;align-items:center}#wb button,#wb select{width:auto;flex:1 1 auto}#wb b{flex:2 1 160px}#zp{display:flex;gap:6px;flex:1 1 100%}#zp[hidden]{display:none}
.fp{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:8px 0 14px}
#bank.ws.fsx{padding:0}#bank.ws.fsx>:not(#ed){display:none!important}#bank.ws{gap:6px!important}#bank.ws #status{margin:0!important;min-height:0!important;padding:0!important}#bank.ws #status:empty{display:none!important}#bank.ws #wb,#bank.ws #unduh{gap:6px;margin:0!important}#bank.ws #wb button,#bank.ws #unduh button{min-height:34px!important;padding:5px 10px!important;font-size:.8rem!important;border-radius:14px!important;margin:0!important;flex:1 1 120px;width:auto!important}#bank.ws #wb b{font-size:.95rem}#bank.ws #ed{min-height:55vh}#bank.ws details{margin:0}
body.ujian{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}body.ujian input,body.ujian textarea{-webkit-user-select:text;user-select:text}@media print{body *{display:none!important}}
.hs{display:flex;gap:12px;align-items:center}.mk{width:min(150px,38vw);height:auto;object-fit:contain;flex:none;filter:drop-shadow(0 6px 10px #0005);animation:lay 3.2s ease-in-out infinite alternate}@keyframes lay{to{transform:translateY(-6px)}}
.jl{margin:14px 4px 6px}.ak{display:grid;gap:4px;width:100%;text-align:left;padding:14px 16px!important;margin:8px 0;border-radius:20px;position:relative;min-height:0!important}.ak small{letter-spacing:.08em;text-transform:uppercase;opacity:.8;font-size:.72rem}.ak b{font-size:1.02rem;line-height:1.3;padding-right:7.5rem}.ak .mt{font-size:.82rem;opacity:.85}.bd{position:absolute;right:12px;top:12px;font-size:.74rem;font-weight:700;padding:4px 10px;border-radius:999px;background:#ffffff22}.bd.ok{background:#1f9d6a;color:#fff}.bd.tk{background:#5b6aa8}.bd.jd{background:#3a7bd5}.bd.bk{background:#d98a1f}
#sh{position:fixed;inset:0;z-index:70;overflow:auto;-webkit-overflow-scrolling:touch;background:#07172d;padding:12px}.shi{max-width:640px;margin:0 auto;display:grid;gap:12px;padding-bottom:24px}.kb{width:auto!important;justify-self:start}.gt{display:flex;flex-wrap:wrap;gap:6px 18px;opacity:.9}
.pie{width:min(190px,52vw);aspect-ratio:1;border-radius:50%;margin:6px auto;background:conic-gradient(#3ddc97 calc(var(--n)*1%),#ff6b6b 0)}.lg{display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:center}.lg i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:5px;vertical-align:-1px}
.bx{text-align:center;border:1px solid #3ddc9755!important}.st{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;text-align:center}.st b{display:block;font-size:1.7rem}.cd{text-align:center}.big{font-size:2.2rem;font-weight:800}@media(prefers-reduced-motion:reduce){.mk{animation:none}}
.mk.sm{width:84px}#zhero{text-align:center;display:grid;justify-items:center;gap:4px;margin:6px 0}#zhero h1{margin:0;font-size:1.7rem}#zhero p{margin:0 0 6px;opacity:.85;max-width:34ch}#zhero .mk{width:min(150px,40vw)}#pb{display:none!important}
html{-webkit-text-size-adjust:100%}body{line-height:1.55;-webkit-tap-highlight-color:transparent}button,input,select,textarea{touch-action:manipulation}input,select,textarea{font-size:16px}
button{transition:transform .12s,filter .12s}button:active{transform:scale(.975)}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible{outline:3px solid #ffd54a;outline-offset:2px}
*{scrollbar-width:thin;scrollbar-color:#ffffff40 transparent}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-thumb{background:#ffffff40;border-radius:8px}
#zlb{position:fixed;top:0;left:0;height:3px;width:100%;z-index:2147483600;background:linear-gradient(90deg,transparent,#ffd54a,#ff7a00,transparent);transform:translateX(-100%);opacity:0;pointer-events:none}#zlb.on{opacity:1;animation:lbr 1.1s linear infinite}@keyframes lbr{to{transform:translateX(100%)}}
@media(prefers-reduced-motion:reduce){#zlb.on,#zsp img,#zsp i::after{animation:none}button{transition:none}}
#unduh{display:flex;flex-wrap:wrap;gap:6px}#unduh button{flex:1 1 200px}#ev .f{display:grid;gap:4px}`;document.head.append(css);

const u=document.createElement('div');u.id='unduh';u.innerHTML='<button id="ud1">PDF tanpa jawaban</button><button id="ud2">PDF dengan jawaban</button>';$('status').after(u);
const tbl='<table border="1" cellspacing="0" cellpadding="6" style="border-collapse:collapse;width:100%">';
function butir(q,i){let h=`<p><b>${i+1}.</b> ${bs(q.text)}</p>`,k='dinilai oleh guru';
 if(q.type==='pg'||q.type==='pgk'){h+=q.opts.map((o,j)=>`<p>${L[j]}. ${bs(o)}</p>`).join('');k=q.key.map(j=>L[j]).join(', ')}
 else if(q.type==='kat'){h+=`${tbl}<tr><th>#</th><th>Pernyataan</th>${q.cats.map(t=>`<th>${esc(t)}</th>`).join('')}</tr>${q.opts.map((o,j)=>`<tr><td>${L[j]}</td><td>${bs(o)}</td>${q.cats.map(()=>'<td align="center">○</td>').join('')}</tr>`).join('')}</table>`;k=q.opts.map((o,j)=>L[j]+': '+esc(q.cats[q.key[j]]??'-')).join('; ')}
 else if(q.type==='pasang'){const o=q.right.map((_,j)=>j).sort(()=>Math.random()-.5);h+=`${tbl}<tr><th>Pernyataan</th><th>Pasangan</th></tr>${q.opts.map((a,j)=>`<tr><td>${j+1}. ${bs(a)}</td><td>${o[j]!==undefined?L[j]+'. '+bs(q.right[o[j]]):''}</td></tr>`).join('')}</table>`;k=q.opts.map((a,j)=>(j+1)+' - '+L[o.indexOf(j)]).join('; ')}
 else h+='<p>Jawaban: ........................................</p>';
 return[h,`<p>${i+1}. ${k||'-'}</p>`]}
async function unduh(kunci,btn){const tx=btn.textContent;btn.disabled=true;btn.textContent='Menyiapkan…';try{await tn();
 const m=$('mapel').value,{data,error}=await db.from('bank_soal').select('isi').eq('mapel',m).maybeSingle();
 if(error||!data?.isi?.length){say(error?error.message:'Folder ini masih kosong.');return}
 const ttl=`Bank Soal ${m} (${kunci?'dengan':'tanpa'} jawaban)`,b=data.isi.map(butir),
 d=`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${esc(ttl)}</title><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css"><style>@page{size:A4;margin:16mm}body{font:12pt/1.5 "Times New Roman",serif;color:#000}h2{font-size:15pt;margin:0 0 8mm}.s{break-inside:avoid-page;margin-bottom:6mm}img{max-width:100%;max-height:95mm;height:auto}table{border-collapse:collapse;width:100%}td,th{border:1px solid #000;padding:4px 6px}</style></head><body><h2>${esc(ttl)}</h2>${b.map(x=>`<div class="s">${x[0]}</div>`).join('')}${kunci?`<div style="break-before:page"><h2>Kunci Jawaban</h2>${b.map(x=>x[1]).join('')}</div>`:''}</body></html>`,
 f=document.createElement('iframe');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.append(f);
 await new Promise(ok=>{f.onload=ok;f.srcdoc=d});const w=f.contentWindow;
 f.contentDocument.querySelectorAll('.tex').forEach(e=>{try{katex.render(e.dataset.tex||'',e,{throwOnError:false,displayMode:e.dataset.mode==='d'})}catch(x){e.textContent=e.dataset.tex}});await Promise.race([f.contentDocument.fonts?.ready,new Promise(ok=>setTimeout(ok,2500))]);
 await Promise.all([...f.contentDocument.images].map(i=>i.complete?0:new Promise(ok=>{i.onload=i.onerror=ok})));
 say('Pilih "Simpan sebagai PDF" pada layar cetak.');w.focus();w.print();setTimeout(()=>f.remove(),120000)}finally{btn.disabled=false;btn.textContent=tx}}
$('ud1').onclick=()=>unduh(false,$('ud1'));$('ud2').onclick=()=>unduh(true,$('ud2'));

const ev=document.createElement('section');ev.id='ev';ev.style.display='none';document.querySelector('main').append(ev);
let sibuk=false;
async function muatEvent(){if(sibuk)return;sibuk=true;
 const{data,error}=await db.from('event').select('*').gte('mulai',new Date(Date.now()-864e5).toISOString()).order('mulai');sibuk=false;
 const g=$('peran').textContent.includes('admin');
 const isi=error?`<p>Event belum dapat dimuat: ${esc(error.message)}</p>`:data.length?data.map(e=>{const t=+new Date(e.mulai);return`<article class="c"><h3>${esc(e.nama)}</h3><p>${new Date(e.mulai).toLocaleString('id-ID',{dateStyle:'full',timeStyle:'short'})}${e.lokasi?'<br>'+esc(e.lokasi):''}</p>${e.deskripsi?`<p style="white-space:pre-wrap">${esc(e.deskripsi)}</p>`:''}<p>${t>Date.now()?`Dimulai dalam <b data-hitung="${t}" data-habis="Sedang berlangsung"></b>`:'Sedang berlangsung'}</p>${g?`<button data-h="${e.id}">Hapus</button>`:''}</article>`}).join(''):'<div class="hs"><img class="mk sm" src="maskot.png" alt="Maskot Zenova"><p>Belum ada event yang akan datang.</p></div>';
 const f=g?'<div class="c f"><h3>Tambah event</h3><input id="en1" placeholder="Nama event" maxlength="120"><label>Waktu mulai<input type="datetime-local" id="en2"></label><input id="en3" placeholder="Tempat atau tautan (opsional)" maxlength="200"><textarea id="en4" rows="3" placeholder="Deskripsi singkat"></textarea><button id="en5">Terbitkan event</button></div>':'';
 ev.innerHTML=`<h2>Event Mendatang</h2>${isi}${f}`;
 if(!g)return;
 $('en5').onclick=async()=>{const nama=$('en1').value.trim(),w=$('en2').value;if(!nama||!w){say('Isi nama dan waktu mulai event.');return}
  const{error}=await db.from('event').insert({nama,mulai:new Date(w).toISOString(),lokasi:$('en3').value.trim(),deskripsi:$('en4').value.trim()});say(error?error.message:'Event diterbitkan.');if(!error)muatEvent()};
 ev.querySelectorAll('[data-h]').forEach(b=>{let y=0;b.onclick=async()=>{if(!y){y=1;b.textContent='Tekan lagi untuk menghapus';return}const{error}=await db.from('event').delete().eq('id',b.dataset.h);say(error?error.message:'');muatEvent()}})}
window.muatEvent=muatEvent;
window.bankKeList=async()=>{if(bk.classList.contains('ws')){await tn();bk.classList.remove('ws');mode(false);$('ed').srcdoc=''}await muatFolder()};
window.bukaFolder=bukaFolder;
window.buatFolder=async(root,n)=>{const k=root+' / '+n;if(semua.some(r=>r.mapel===k)){say('Nama folder sudah ada.');return}const{error}=await db.from('bank_soal').insert({mapel:k,isi:[]});if(error){say('Folder belum dibuat: '+error.message);return}say('Folder "'+n+'" dibuat.');await muatFolder();bukaFolder(k)};
const evt=document.createElement('section');evt.id='evt';evt.className='c';evt.style.display='none';$('auth').before(evt);let tgl=0;
async function tamu(){const{data,error}=await db.from('event').select('*').gte('mulai',new Date(Date.now()-864e5).toISOString()).order('mulai').limit(5);
 evt.innerHTML='<h2>Event Mendatang</h2>'+(error||!data.length?'<div class="hs"><img class="mk sm" src="maskot.png" alt="Maskot Zenova"><p>Belum ada event yang akan datang.</p></div>':data.map(e=>{const t=+new Date(e.mulai);return`<p><b>${esc(e.nama)}</b><br>${new Date(e.mulai).toLocaleString('id-ID',{dateStyle:'full',timeStyle:'short'})}${e.lokasi?'<br>'+esc(e.lokasi):''}<br>${t>Date.now()?`Dimulai dalam <b data-hitung="${t}" data-habis="Sedang berlangsung"></b>`:'Sedang berlangsung'}</p>`}).join(''))}
setInterval(()=>{const t=!$('auth').hidden;evt.style.display=t?'':'none';zh.style.display=t?'':'none';if(t&&!tgl){tgl=1;tamu()}if(!t)tgl=0},1000);

const bk=$('bank'),fd=document.createElement('div');fd.id='fd';bk.prepend(fd);
const wb=document.createElement('div');wb.id='wb';wb.innerHTML='<button id="wt">← Tutup folder</button><b id="wn"></b><button id="wr">Ubah nama</button><button id="wp">Pilih beberapa</button><span id="zp" hidden><select id="wf"></select><button id="zk">Pindahkan soal</button></span>';$('status').before(wb);
let semua=[],pil=new Set(),modePil=false,lp;const D=()=>$('ed').contentDocument,tn=async()=>{if(typeof tunda!=='undefined'&&tunda)await tunda()};
const KAT=[...$('mapel').options].map(o=>o.value),JJ=[...new Set(KAT.map(k=>k.split(' · ')[0]))];window.KAT=KAT.filter(k=>!k.startsWith('Game · '));let kat=localStorage.getItem('zkat');if(!KAT.includes(kat))kat=KAT[0];
const lab=k=>k===kat?'Folder utama':k.slice(kat.length+3);
let tg=0,mfNo=0;
function gambar(){tg=Date.now();const jn=kat.split(' · ')[0],rows=semua.filter(r=>r.mapel===kat||r.mapel.startsWith(kat+' / '));
 fd.innerHTML=`<h2>Bank soal</h2><div class="fp"><label>Jenjang<select id="zj">${JJ.map(j=>`<option${j===jn?' selected':''}>${esc(j)}</option>`).join('')}</select></label><label>Mata pelajaran<select id="zm">${KAT.filter(k=>k.startsWith(jn+' · ')).map(k=>`<option value="${esc(k)}"${k===kat?' selected':''}>${esc(k.split(' · ')[1])}</option>`).join('')}</select></label></div>${rows.length?'':'<p>Belum ada folder untuk mata pelajaran ini. Tekan tanda + untuk menambah folder.</p>'}<div class="fg">`+rows.map(r=>{const q=r.isi||[],t=q.reduce((a,x)=>a+(+x.point||0),0);return`<button class="fk" data-f="${esc(r.mapel)}"><span class="fi">📁</span><b>${esc(lab(r.mapel))}</b><small>Total poin: ${t} dari ${q.length} soal${t===100?' ✓':''}</small></button>`}).join('')+'<button class="fk" id="zt"><span class="fi">+</span><b>Tambah folder</b></button></div>';
 $('zj').onchange=e=>{kat=KAT.find(k=>k.startsWith(e.target.value+' · '));localStorage.setItem('zkat',kat);gambar()};$('zm').onchange=e=>{kat=e.target.value;localStorage.setItem('zkat',kat);gambar()};
 fd.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{if(Date.now()-tg>700)bukaFolder(b.dataset.f)});$('zt').onclick=()=>{if(Date.now()-tg>700)tambahFolder()}}
async function muatFolder(){const my=++mfNo,{data,error}=await db.from('bank_soal').select('mapel,isi').order('mapel');if(my!==mfNo)return;if(error){fd.innerHTML='<p>'+esc(error.message)+'</p>';return}semua=data||[];setMapel(semua.map(r=>r.mapel));gambar();window.refreshPM?.()}
async function tambahFolder(){const n=(prompt('Nama folder soal (contoh: Try Out 1):')||'').trim();if(!n)return;if(n.includes('/')){say('Nama folder tidak boleh memakai tanda /');return}const k=kat+' / '+n;if(semua.some(r=>r.mapel===k)){say('Nama folder sudah ada.');return}const{error}=await db.from('bank_soal').insert({mapel:k,isi:[]});if(error){say('Folder belum dibuat: '+error.message);return}say('Folder "'+n+'" dibuat.');await muatFolder();bukaFolder(k)}
async function bukaFolder(k){const s=$('mapel'),ed=$('ed');ed.style.visibility='hidden';setTimeout(()=>{ed.style.visibility=''},1200);if(![...s.options].some(o=>o.value===k))s.add(new Option(k));s.value=k;bk.classList.add('ws');$('wn').textContent=kat+' › '+lab(k);mode(false);await s.onchange?.()}
$('ed').addEventListener('load',()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{$('ed').style.visibility=''})));
function setMapel(list){const s=$('mapel'),cur=s.value,ks=[...new Set(list)];if(cur&&!ks.includes(cur))ks.push(cur);s.innerHTML=ks.map(m=>`<option>${esc(m)}</option>`).join('');if(cur)s.value=cur}
async function muatNama(){const{data,error}=await db.from('bank_soal').select('mapel').order('mapel');if(error||!data)return;setMapel(data.map(r=>r.mapel))}
$('wt').onclick=async()=>{await tn();bk.classList.remove('ws');mode(false);try{D().getElementById('tools').classList.remove('on')}catch(e){}$('ed').srcdoc='';await muatFolder()};
$('wr').onclick=async()=>{const lama=$('mapel').value,pre=lama.split(' / ')[0],n=(prompt('Nama baru folder:',lab(lama))||'').trim();if(!n)return;if(n.includes('/')){say('Nama folder tidak boleh memakai tanda /');return}const baru=pre+' / '+n;if(baru===lama)return;if(semua.some(r=>r.mapel===baru)){say('Nama folder sudah ada.');return}await tn();const{error}=await db.from('bank_soal').update({mapel:baru}).eq('mapel',lama);if(error){say(error.message);return}await db.from('paket').update({mapel:baru}).eq('mapel',lama);if(![...$('mapel').options].some(o=>o.value===baru))$('mapel').add(new Option(baru));$('mapel').value=baru;await muatFolder();$('wn').textContent=kat+' › '+lab(baru);await $('mapel').onchange?.()};
function suntik(){if(!modePil)return;try{D().querySelectorAll('.q').forEach((c,i)=>{if(c.querySelector('.pil'))return;const x=D().createElement('input');x.type='checkbox';x.className='pil';x.checked=pil.has(i);x.style.cssText='width:26px;height:26px;margin:4px';x.onchange=()=>{x.checked?pil.add(i):pil.delete(i)};c.prepend(x)})}catch(e){}}
function mode(on){modePil=on;if(!on)pil.clear();$('wp').textContent=on?'Batal pilih':'Pilih beberapa';$('zp').hidden=!on;if(on)$('wf').innerHTML=semua.filter(r=>r.mapel!==$('mapel').value).map(r=>`<option>${esc(r.mapel)}</option>`).join('');try{if(!on)D().querySelectorAll('.pil').forEach(x=>x.remove())}catch(e){}suntik()}
$('wp').onclick=()=>mode(!modePil);
$('ed').addEventListener('load',()=>{pil.clear();try{const d=D(),st=d.createElement('style');st.textContent='.q.tutup>.pil{display:block!important}';d.head.append(st);new MutationObserver(suntik).observe(d.getElementById('list'),{childList:true});
 d.addEventListener('pointerdown',e=>{const c=e.target.closest('.q');if(!c||modePil)return;clearTimeout(lp);lp=setTimeout(()=>{const i=[...d.querySelectorAll('.q')].indexOf(c);mode(true);pil.add(i);const x=d.querySelectorAll('.pil')[i];if(x)x.checked=true},650)});
 ['pointerup','pointermove','pointercancel'].forEach(t=>d.addEventListener(t,()=>clearTimeout(lp)))}catch(e){}});
$('zk').onclick=async()=>{const t=$('wf').value,ix=[...pil].sort((a,b)=>a-b);if(!t||!ix.length){say('Pilih soal dan folder tujuan.');return}
 const w=$('ed').contentWindow,d=w.eval('data'),ambil=JSON.parse(JSON.stringify(ix.map(i=>d[i])));await tn();
 const{data:tg,error:e1}=await db.from('bank_soal').select('isi').eq('mapel',t).maybeSingle();if(e1){say(e1.message);return}
 const{error}=await db.from('bank_soal').upsert({mapel:t,isi:[...(tg?.isi||[]),...ambil]});if(error){say(error.message);return}
 ix.reverse().forEach(i=>d.splice(i,1));w.eval('save();draw()');mode(false);say(ambil.length+' soal dipindahkan ke folder '+t);const r=await db.from('bank_soal').select('mapel,isi');if(r.data)semua=r.data};
let ok=0;setInterval(()=>{if($('dash').hidden){ok=0;return}const vis=bk.getClientRects().length>0;if(!ok){ok=1;muatNama()}if(vis&&!bk.classList.contains('ws')&&!bk._v){bk._v=1;muatFolder()}if(!vis)bk._v=0},1500);

const uj=()=>document.body.classList.contains('ujian')&&typeof ex!=='undefined'&&ex;
const blok=e=>{if(uj()&&!e.target.closest?.('input,textarea,[contenteditable]'))e.preventDefault()};
['contextmenu','copy','cut','dragstart','selectstart'].forEach(t=>document.addEventListener(t,blok,true));
document.addEventListener('keydown',e=>{if(!uj())return;const k=e.key.toLowerCase(),c=e.ctrlKey||e.metaKey;if(k==='f12'||k==='printscreen'||(c&&['u','s','p','c','i','j'].includes(k))||(c&&e.shiftKey)){e.preventDefault();if(k==='printscreen')navigator.clipboard?.writeText('').catch(()=>{});if(k==='f12'||(c&&(e.shiftKey||k==='u')))langgar('Mencoba membuka alat pengembang')}},true);
const tabId=Math.random().toString(36).slice(2);setInterval(()=>{if(uj())try{localStorage.setItem('zuj',tabId+':'+Date.now())}catch(e){}},2000);addEventListener('storage',e=>{if(e.key==='zuj'&&uj()&&e.newValue&&!e.newValue.startsWith(tabId))langgar('Membuka ujian di tab lain')});
addEventListener('beforeprint',()=>{if(uj())langgar('Mencoba mencetak soal')});
setInterval(()=>{if(uj()&&!matchMedia('(max-width:1000px)').matches&&Math.max(outerWidth-innerWidth,outerHeight-innerHeight)>220)langgar('Alat pengembang terbuka')},3000);

const sp=$('zsp'),tup=()=>{sp?.classList.add('off');setTimeout(()=>sp?.remove(),500)};if(document.readyState==='complete')setTimeout(tup,400);else addEventListener('load',()=>setTimeout(tup,400));setTimeout(tup,7000);
const lb=document.createElement('div');lb.id='zlb';document.body.append(lb);let nf=0,tb;const ofe=window.fetch;if(ofe)window.fetch=function(){nf++;clearTimeout(tb);tb=setTimeout(()=>lb.classList.add('on'),250);return ofe.apply(this,arguments).finally(()=>{if(--nf<=0){nf=0;clearTimeout(tb);lb.classList.remove('on')}})};
const EP=Element.prototype;if(!EP.requestFullscreen&&EP.webkitRequestFullscreen)EP.requestFullscreen=function(){return Promise.resolve(this.webkitRequestFullscreen())};
if(!document.exitFullscreen&&document.webkitExitFullscreen)document.exitFullscreen=()=>Promise.resolve(document.webkitExitFullscreen());
if(!('fullscreenElement' in document))Object.defineProperty(document,'fullscreenElement',{get:()=>document.webkitFullscreenElement});
document.addEventListener('webkitfullscreenchange',()=>document.dispatchEvent(new Event('fullscreenchange')));
document.addEventListener('paste',e=>{if(uj())e.preventDefault()},true);
addEventListener('beforeunload',e=>{if(uj()){e.preventDefault();e.returnValue=''}});
const cpb=window.cekPeramban;if(typeof cpb==='function')window.cekPeramban=function(){return navigator.webdriver?'Peramban otomatis tidak diizinkan.':cpb.apply(this,arguments)};

const zh=document.createElement('section');zh.id='zhero';zh.innerHTML='<img class="mk" src="maskot.png" alt="Maskot Zenova" width="150" height="217"><h1>Zenova CBT</h1><p>Platform try out dan latihan soal TKA yang rapi, aman, dan menyenangkan.</p>';zh.style.display='none';evt.before(zh);
let bf=0,tm=0;setInterval(()=>{if(!uj()||ex.kunci){bf=0;return}if(!document.hasFocus()){if(++bf>=2){bf=-2;langgar('Meninggalkan halaman ujian')}}else bf=0;if(screen.isExtended&&!tm){tm=1;langgar('Terdeteksi lebih dari satu layar')}},1000);
document.addEventListener('keydown',e=>{if(uj()&&(e.key==='Meta'||e.key==='OS'||e.key==='ContextMenu'))langgar('Menekan tombol sistem')},true);
})();
