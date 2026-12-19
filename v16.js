(()=>{
const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),L='ABCDEFGHIJ',bs=h=>DOMPurify.sanitize(h||'');
const css=document.createElement('style');css.textContent=`.c,.k,.t,#auth,#fm,details{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;animation:none!important}
.kw{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:8px 0}.kt{width:100%;min-width:540px;border-collapse:collapse}.kt td,.kt th{overflow-wrap:normal;word-break:normal}.kt td:nth-child(2){min-width:260px}.kt th{border-bottom:2px solid #ffffff66;padding:10px 8px}.kt td{border-bottom:1px solid #ffffff33;padding:10px 8px;vertical-align:middle}.kt td:first-child,.kt th:first-child{width:2.4em;text-align:center}.kt td:nth-child(n+3),.kt th:nth-child(n+3){text-align:center;width:clamp(58px,15%,120px)}.kt input[type=radio]{width:22px;height:22px;margin:0}.kt tbody tr:has(input:checked){background:#2b8cff26}@media(max-width:480px){.kt th,.kt td{padding:8px 4px;font-size:.92em}}
#zg{position:fixed;inset:0;z-index:2147483000;background:#000e;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:12px}#zg img{max-width:96vw;max-height:calc(100dvh - 96px);object-fit:contain;border-radius:8px;background:#fff}#zg button{width:auto;min-width:150px}
#ep>.c{position:fixed;inset:0;z-index:60;margin:0!important;border-radius:0!important;overflow:auto;-webkit-overflow-scrolling:touch;background:#07172d!important;padding:16px 16px 96px!important}#ep>.c #es,#ep>.c #et{position:sticky;bottom:8px;z-index:2}
.gr{display:grid;gap:8px;margin:10px 0}.gb{display:grid;grid-template-columns:minmax(70px,30%) 1fr 2.4em;gap:8px;align-items:center}.gb span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.9em}.gb i{height:14px;border-radius:8px;background:linear-gradient(90deg,var(--c) var(--w),#ffffff22 var(--w))}
.dn{width:104px;height:104px;border-radius:50%;margin:6px auto;display:grid;place-items:center;background:conic-gradient(#4fb4ff calc(var(--p)*1%),#ffffff22 0)}.dn::after{content:attr(data-n);width:74px;height:74px;border-radius:50%;background:#0b2250;display:grid;place-content:center;font-weight:700;font-size:1.3rem}
#unduh{display:flex;flex-wrap:wrap;gap:6px}#unduh button{flex:1 1 200px}#ev .f{display:grid;gap:4px}`;document.head.append(css);

const u=document.createElement('div');u.id='unduh';u.innerHTML='<button id="ud1">Unduh tanpa jawaban</button><button id="ud2">Unduh dengan jawaban</button>';$('status').after(u);
const tbl='<table border="1" cellspacing="0" cellpadding="6" style="border-collapse:collapse;width:100%">';
function butir(q,i){let h=`<p><b>${i+1}.</b> ${bs(q.text)}</p>`,k='dinilai oleh guru';
 if(q.type==='pg'||q.type==='pgk'){h+=q.opts.map((o,j)=>`<p>${L[j]}. ${bs(o)}</p>`).join('');k=q.key.map(j=>L[j]).join(', ')}
 else if(q.type==='kat'){h+=`${tbl}<tr><th>#</th><th>Pernyataan</th>${q.cats.map(t=>`<th>${esc(t)}</th>`).join('')}</tr>${q.opts.map((o,j)=>`<tr><td>${L[j]}</td><td>${bs(o)}</td>${q.cats.map(()=>'<td align="center">○</td>').join('')}</tr>`).join('')}</table>`;k=q.opts.map((o,j)=>L[j]+': '+esc(q.cats[q.key[j]]??'-')).join('; ')}
 else if(q.type==='pasang'){const o=q.right.map((_,j)=>j).sort(()=>Math.random()-.5);h+=`${tbl}<tr><th>Pernyataan</th><th>Pasangan</th></tr>${q.opts.map((a,j)=>`<tr><td>${j+1}. ${bs(a)}</td><td>${o[j]!==undefined?L[j]+'. '+bs(q.right[o[j]]):''}</td></tr>`).join('')}</table>`;k=q.opts.map((a,j)=>(j+1)+' - '+L[o.indexOf(j)]).join('; ')}
 else h+='<p>Jawaban: ........................................</p>';
 return[h,`<p>${i+1}. ${k||'-'}</p>`]}
async function mht(html){const parts=[];
 for(const s of new Set([...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map(m=>m[1]))){try{const b=await(await fetch(s)).blob(),d=await new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.readAsDataURL(b)});parts.push(`--B\r\nContent-Type: ${b.type||'image/jpeg'}\r\nContent-Transfer-Encoding: base64\r\nContent-Location: ${s}\r\n\r\n${d.replace(/.{76}/g,'$&\r\n')}\r\n`)}catch(e){}}
 return`MIME-Version: 1.0\r\nContent-Type: multipart/related; boundary="B"; type="text/html"\r\n\r\n--B\r\nContent-Type: text/html; charset="utf-8"\r\nContent-Transfer-Encoding: 8bit\r\nContent-Location: file:///soal.html\r\n\r\n${html}\r\n${parts.join('')}--B--`}
async function unduh(kunci){
 if(typeof tunda!=='undefined'&&tunda)await tunda();
 const m=$('mapel').value,{data,error}=await db.from('bank_soal').select('isi').eq('mapel',m).maybeSingle();
 if(error||!data?.isi?.length){say(error?error.message:'Bank soal masih kosong.');return}
 const b=data.isi.map(butir),d=`<html><head><meta charset="utf-8"><title>Bank Soal ${esc(m)}</title><style>img{max-width:450px;height:auto}</style></head><body style="font-family:Arial;font-size:12pt"><h2>Bank Soal ${esc(m)}</h2>${b.map(x=>x[0]).join('')}${kunci?`<br style="page-break-before:always"><h2>Kunci Jawaban</h2>${b.map(x=>x[1]).join('')}`:''}</body></html>`,
 a=document.createElement('a');a.href=URL.createObjectURL(new Blob([await mht(d)],{type:'application/msword'}));a.download=`Bank Soal ${m.replace(/[\/\\:]/g,'-')} (${kunci?'dengan':'tanpa'} jawaban).doc`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
$('ud1').onclick=()=>unduh(false);$('ud2').onclick=()=>unduh(true);

const ev=document.createElement('section');ev.id='ev';ev.style.display='none';document.querySelector('main').append(ev);
let sibuk=false;
async function muatEvent(){if(sibuk)return;sibuk=true;
 const{data,error}=await db.from('event').select('*').gte('mulai',new Date(Date.now()-864e5).toISOString()).order('mulai');sibuk=false;
 const g=$('peran').textContent.includes('admin');
 const isi=error?`<p>Event belum dapat dimuat: ${esc(error.message)}</p>`:data.length?data.map(e=>{const t=+new Date(e.mulai);return`<article class="c"><h3>${esc(e.nama)}</h3><p>${new Date(e.mulai).toLocaleString('id-ID',{dateStyle:'full',timeStyle:'short'})}${e.lokasi?'<br>'+esc(e.lokasi):''}</p>${e.deskripsi?`<p style="white-space:pre-wrap">${esc(e.deskripsi)}</p>`:''}<p>${t>Date.now()?`Dimulai dalam <b data-hitung="${t}" data-habis="Sedang berlangsung"></b>`:'Sedang berlangsung'}</p>${g?`<button data-h="${e.id}">Hapus</button>`:''}</article>`}).join(''):'<p>Belum ada event yang akan datang.</p>';
 const f=g?'<div class="c f"><h3>Tambah event</h3><input id="en1" placeholder="Nama event" maxlength="120"><label>Waktu mulai<input type="datetime-local" id="en2"></label><input id="en3" placeholder="Tempat atau tautan (opsional)" maxlength="200"><textarea id="en4" rows="3" placeholder="Deskripsi singkat"></textarea><button id="en5">Terbitkan event</button></div>':'';
 ev.innerHTML=`<h2>Event Mendatang</h2>${isi}${f}`;
 if(!g)return;
 $('en5').onclick=async()=>{const nama=$('en1').value.trim(),w=$('en2').value;if(!nama||!w){say('Isi nama dan waktu mulai event.');return}
  const{error}=await db.from('event').insert({nama,mulai:new Date(w).toISOString(),lokasi:$('en3').value.trim(),deskripsi:$('en4').value.trim()});say(error?error.message:'Event diterbitkan.');if(!error)muatEvent()};
 ev.querySelectorAll('[data-h]').forEach(b=>{let y=0;b.onclick=async()=>{if(!y){y=1;b.textContent='Tekan lagi untuk menghapus';return}const{error}=await db.from('event').delete().eq('id',b.dataset.h);say(error?error.message:'');muatEvent()}})}
window.muatEvent=muatEvent;
const evt=document.createElement('section');evt.id='evt';evt.className='c';evt.style.display='none';$('auth').before(evt);let tgl=0;
async function tamu(){const{data,error}=await db.from('event').select('*').gte('mulai',new Date(Date.now()-864e5).toISOString()).order('mulai').limit(5);
 evt.innerHTML='<h2>Event Mendatang</h2>'+(error||!data.length?'<p>Belum ada event yang akan datang.</p>':data.map(e=>{const t=+new Date(e.mulai);return`<p><b>${esc(e.nama)}</b><br>${new Date(e.mulai).toLocaleString('id-ID',{dateStyle:'full',timeStyle:'short'})}${e.lokasi?'<br>'+esc(e.lokasi):''}<br>${t>Date.now()?`Dimulai dalam <b data-hitung="${t}" data-habis="Sedang berlangsung"></b>`:'Sedang berlangsung'}</p>`}).join(''))}
setInterval(()=>{const t=!$('auth').hidden;evt.style.display=t?'':'none';if(t&&!tgl){tgl=1;tamu()}if(!t)tgl=0},1000);
})();
