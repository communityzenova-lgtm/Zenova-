(()=>{
const box=document.createElement('div');box.id='ub';document.querySelector('main').append(box);
window.segar=()=>{if(!ex&&q$('#tk'))siswa()};
const tutup=document.createElement('div');tutup.style.cssText='position:fixed;inset:0;background:#07172d;color:#fff;z-index:9;display:none;place-content:center;text-align:center;padding:24px';tutup.innerHTML='<p>Ujian hanya bisa dikerjakan dalam layar penuh.</p><button>Masuk layar penuh</button>';document.body.append(tutup);
tutup.querySelector('button').onclick=()=>document.documentElement.requestFullscreen().catch(()=>{});
let fokus=true;
setInterval(()=>{tutup.style.display=ex&&!ex.kunci&&document.fullscreenEnabled&&!document.fullscreenElement?'grid':'none';const f=document.hasFocus();if(ex&&fokus&&!f)langgar('Layar tertutup aplikasi lain');fokus=f},500);
const dlg=document.createElement('dialog');dlg.style.cssText='max-width:92%;border-radius:14px';document.body.append(dlg);
const css=document.createElement('style');css.textContent='.c{border:1px solid #e2c06a;border-radius:12px;padding:12px;margin:10px 0;overflow-wrap:anywhere}.c img{max-width:100%}.c input[type=checkbox],.c input[type=radio]{width:auto}textarea,select{box-sizing:border-box;width:100%;padding:10px;font:inherit}#wm{position:fixed;inset:0;pointer-events:none;display:flex;flex-wrap:wrap;justify-content:space-around;align-content:space-around;opacity:.13}';document.head.append(css);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),q$=s=>box.querySelector(s);
let ex=null,n=0,end=0,timer,user,last=0,ukuran=+localStorage.getItem('zuk')||17,ac,wl,base=null,rot=0,rz,lc=0;
const rpc=async(f,a)=>{const{data,error}=await db.rpc(f,a);if(error){say(error.message);throw error}return data};
const grafik=r=>{const a=r.filter(x=>x.nilai!=null);if(!a.length)return'';const rt=Math.round(a.reduce((s,x)=>s+ +x.nilai,0)/a.length);return`<div class="gr"><div class="dn" style="--p:${Math.min(100,rt)}" data-n="${rt}"></div><p style="text-align:center;margin:0">Rata-rata nilai</p>${a.map(x=>`<div class="gb"><span>${esc(x.paket)}</span><i style="--w:${Math.min(100,+x.nilai)}%;--c:${x.nilai>=75?'#3ddc97':x.nilai>=60?'#ffd24a':'#ff6b6b'}"></i><b>${x.nilai}</b></div>`).join('')}</div>`};
const tokenBaris=(p,tj)=>{const t=(tj||[]).find(x=>x.nama===p.nama&&+new Date(x.mulai)===+new Date(p.mulai));return p.selesai||!t?'':'<br>Token: <b>'+(t.token?esc(t.token):'-')+'</b>'};
async function siswa(){const[r,{data:jd},{data:tj}]=await Promise.all([rpc('rapor'),db.rpc('jadwal'),db.rpc('token_jadwal')]),sk=Date.now(),hit=(t,h,s)=>`<b data-hitung="${t}" data-habis="${h}" data-seg="${s?1:0}"></b>`;
 const bahasHtml=d=>d.soal.map((q,i)=>{const b=typeof bersih==='function'?bersih:s=>s,k=q.type==='pg'||q.type==='pgk'?q.key.map(j=>b(q.opts[j])).join(', '):q.type==='kat'?q.opts.map((o,j)=>b(o)+': '+esc(q.cats[q.key[j]])).join('<br>'):q.type==='pasang'?q.opts.map((o,j)=>b(o)+' ↔ '+b(q.right[j])).join('<br>'):'Dinilai guru';return`<div class="c">${i+1}. ${b(q.text)}<p><b>Kunci:</b> ${k}</p>${q.penjelasan?'<p><b>Pembahasan:</b> '+esc(q.penjelasan)+'</p>':''}</div>`}).join('');
 const J=jd||[],R=r||[],tgl=t=>new Date(t).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'}),jam=t=>new Date(t).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}).replace('.',':')+' WIB';
 const info=p=>{const x=R.find(y=>y.paket===p.nama),m=+new Date(p.mulai),ada=!!x&&x.nilai!=null;return{x,m,ada,st:p.selesai?(ada?['Hasil Tersedia','ok']:['Terkumpul','tk']):m>sk?['Terjadwal','jd']:['Sedang Dibuka','bk']}};
 const urut=[...J].sort((a,b)=>(!!a.selesai-!!b.selesai)||(a.selesai?+new Date(b.mulai)-+new Date(a.mulai):+new Date(a.mulai)-+new Date(b.mulai)));
 const kartu=p=>{const{m,st}=info(p);return`<button class="ak" data-n="${J.indexOf(p)}"><small>${esc(p.mapel||'')}</small><b>${esc(p.nama)}</b><span class="mt">⏱ ${p.durasi} menit · 📅 ${tgl(m)}</span><span class="bd ${st[1]}">${st[0]}</span></button>`};
 function sheet(p){const{x,m,ada}=info(p),now=Date.now();document.getElementById('sh')?.remove();const o=document.createElement('div');o.id='sh';
  const dk=typeof p.selesai==='string'&&!isNaN(new Date(p.selesai))?new Date(p.selesai):null,tk=(tj||[]).find(y=>y.nama===p.nama&&+new Date(y.mulai)===m)?.token;
  const kum=`<div class="c bx"><b>${dk?'Dikumpulkan pada '+tgl(dk)+', '+jam(dk):'Jawaban sudah dikumpulkan'}</b></div>`;let isi='';
  if(p.selesai&&ada){const n=Math.max(0,Math.min(100,Math.round(+x.nilai))),bn=x.benar??x.jml_benar,tt=x.total??x.jumlah??x.jml_soal;
   isi=`<div class="c" style="text-align:center"><div class="pie" style="--n:${n}"></div><p class="lg"><span><i style="background:#3ddc97"></i>Benar ${n}%</span><span><i style="background:#ff6b6b"></i>Salah ${100-n}%</span></p></div>${kum}<div class="c st"><div><b>${n}</b><small>Skor</small></div>${tt?`<div><b>${bn}/${tt}</b><small>Benar</small></div>`:''}</div><div class="c hs"><img class="mk" src="maskot.png" alt="Maskot Zenova"><b>${n>=85?'Luar biasa! Pertahankan ya!':n>=70?'Bagus! Terus semangat belajar!':'Jangan menyerah, ayo belajar lagi!'}</b></div>${x.manual?'<p>Soal esai atau isian belum dinilai guru.</p>':''}`}
  else if(p.selesai)isi=kum+'<div class="c hs"><img class="mk" src="maskot.png" alt="Maskot Zenova"><div><b>Jawabanmu sudah tersimpan!</b><p>Terima kasih sudah mengerjakan dengan jujur. Hasilnya akan muncul di sini.</p></div></div>'+`<div class="c bx">${x?.rilis&&+new Date(x.rilis)>now?'Hasil diumumkan dalam '+hit(+new Date(x.rilis),'Hasil sudah diumumkan',1):'Hasil belum diumumkan'}</div>`;
  else if(m>now)isi=`<div class="c cd"><small>Dibuka dalam</small><div class="big">${hit(m,'Sudah dibuka',1)}</div></div>`+(tokenBaris(p,tj)?`<div class="c bx">${tokenBaris(p,tj).slice(4)}</div>`:'');
  else isi=`<div class="c bx"><b>Ujian sudah dibuka</b><p>Masukkan token pada kolom token di halaman Aktivitas.</p>${tk?`<p>Token: <b>${esc(tk)}</b></p><button id="pk">Gunakan token ini</button>`:''}</div>`;
  o.innerHTML=`<div class="shi"><button class="kb" id="zkb">‹ Kembali</button><div class="c"><small>${esc(p.mapel||'')}</small><h2>${esc(p.nama)}</h2><div class="gt"><span>⏱ ${p.durasi} menit</span><span>📅 Mulai ${tgl(m)}, ${jam(m)}</span></div></div>${isi}<button id="zkb2">Kembali ke Aktivitas</button></div>`;
  document.body.append(o);const tutup=()=>o.remove();o.querySelector('#zkb').onclick=o.querySelector('#zkb2').onclick=tutup;o.querySelector('#pk')?.addEventListener('click',()=>{q$('#tk').value=tk;tutup()});
  if(p.selesai)db.rpc('pembahasan').then(({data})=>{const d=(data||[]).find(z=>z.nama===p.nama);if(!d||!document.body.contains(o))return;const w=document.createElement('div');w.innerHTML='<button id="bh">Lihat pembahasan</button><div id="bi" hidden></div>';o.querySelector('#zkb2').before(w);const bi=w.querySelector('#bi'),bt=w.querySelector('#bh');bt.onclick=()=>{bi.hidden=!bi.hidden;if(!bi.innerHTML)bi.innerHTML=bahasHtml(d);bt.textContent=bi.hidden?'Lihat pembahasan':'Sembunyikan pembahasan'}}).catch(()=>{})}
 const ban=false?`<div class="c hs"><img class="mk" src="maskot.png" alt="Maskot Zenova"><div><b>Jawabanmu sudah tersimpan!</b><p>Terima kasih sudah mengerjakan dengan jujur. Hasilnya akan muncul di sini.</p></div></div>`:'';
 const H=`${ban}<div class="c"><input id="tk" placeholder="Token masuk"><button id="go">Lanjut</button></div><h3 class="jl">Aktivitas</h3>${urut.map(kartu).join('')||'<div class="c hs"><img class="mk sm" src="maskot.png" alt="Maskot Zenova"><p>Belum ada jadwal ujian. Tunggu info dari guru ya!</p></div>'}`;if(box._s!==H||!q$('#tk')){box._s=H;box._t=Date.now();box.innerHTML=H}
 box.querySelectorAll('.ak').forEach(b=>b.onclick=()=>{if(Date.now()-box._t>500)sheet(J[+b.dataset.n])});
 if((tj||[]).some(x=>!x.token&&Date.now()>=+new Date(x.mulai)&&Date.now()-new Date(x.mulai)<60000))setTimeout(()=>window.segar?.(),2000);
 q$('#go').onclick=async()=>{const t=q$('#tk').value.trim(),i=await rpc('info_ujian',{t});if(!i){say('Token salah atau jadwal ujian belum dibuka');return}
  box.innerHTML=`<div class="c"><h2>${esc(i.nama)}</h2><p style="white-space:pre-wrap">${esc(i.pesan)}</p><p>${i.durasi} menit. Peringatan 3 kali, lalu ujian terkunci.</p><button id="st">Saya setuju, mulai</button></div>`;
  q$('#st').onclick=async()=>{const gp=window.cekPeramban?.();if(gp){pop('<p>'+gp+'</p><button>Mengerti</button>');return}document.documentElement.requestFullscreen?.().catch(()=>{});unlockAudio();navigator.wakeLock?.request('screen').then(l=>wl=l).catch(()=>{});history.pushState({u:1},'');let dev=localStorage.getItem('zdev');if(!dev){dev=crypto.randomUUID();localStorage.setItem('zdev',dev)}ex=await rpc('mulai_ujian',{t,dev});if(ex.selesai){ex=null;say('Ujian ini sudah dikerjakan');return siswa()}
   ex.link=await rpc('link_ujian',{sid:ex.id});n=0;end=Date.now()+ex.sisa*1000;last=Date.now();rot=Date.now();base={w:innerWidth,h:innerHeight};if(Object.keys(ex.jawab||{}).length||ex.warn)db.rpc('catat',{sid:ex.id,apa:'Membuka kembali ujian (muat ulang)'});clearInterval(timer);timer=setInterval(tick,1000);$('dash').hidden=true;draw()}}}
let antre;
let kotor=false,kirim=false;
const status=t=>{const e=document.getElementById('sv');if(e)e.textContent=t};
async function kirimJawab(){if(kirim||!ex)return;kirim=true;while(kotor&&ex){kotor=false;status('Menyimpan…');const{error}=await db.rpc('simpan_jawab',{sid:ex.id,j:JSON.parse(JSON.stringify(ex.jawab))});if(error){kotor=true;status('⚠ Belum tersimpan, mencoba lagi…');await new Promise(r=>setTimeout(r,1500))}else status('✓ Tersimpan')}kirim=false}
const simpan=()=>{kotor=true;clearTimeout(antre);antre=setTimeout(kirimJawab,150)};
function drawLink(){
 let f=box.querySelector('iframe');
 if(!f){box.innerHTML=`<div id="wm">${`<span>${esc(user.email)} · ${ex.id.slice(0,6)} · ${new Date().toLocaleString('id')}</span>`.repeat(14)}</div><p id="wk"></p><p>Tekan Kirim pada formulir terlebih dahulu, kemudian tekan Selesai.</p><iframe title="Formulir ujian" style="width:100%;height:70vh;border:0;background:#fff"></iframe><button id="sl">Selesai</button>`;
  f=box.querySelector('iframe');f.src=ex.link;let yakin=false;q$('#sl').onclick=e=>{if(!yakin){yakin=true;e.target.textContent='Tekan lagi untuk selesai';return}kumpul()}}
 let k=q$('#kc');
 if(!ex.kunci){k?.remove();f.style.visibility='';return tick()}
 dlg.close();f.style.visibility='hidden';if(k)return;
 k=document.createElement('div');k.id='kc';k.className='c';k.innerHTML='<h2>Ujian terkunci</h2><input placeholder="Token pelanggaran"><button>Buka kunci</button>';f.before(k);
 k.querySelector('button').onclick=async()=>{if(await rpc('buka_kunci',{sid:ex.id,t:k.querySelector('input').value.trim()})){ex.kunci=false;last=Date.now();say('');drawLink()}else say('Token salah')}}
const urutOpsi=s=>{const d=s.opts.map((_,j)=>j);if(!s.acakOpsi||s.type!=='pg')return d;const k='zo'+ex.id+'_'+s.i;let p;try{p=JSON.parse(localStorage.getItem(k))}catch(e){}if(!Array.isArray(p)||p.length!==d.length){p=d.sort(()=>Math.random()-.5);try{localStorage.setItem(k,JSON.stringify(p))}catch(e){}}return p};
const tabelKat=(s,a)=>`<div class="kw"><table class="kt"><thead><tr><th>#</th><th>Pernyataan</th>${s.cats.map(t=>`<th>${esc(t)}</th>`).join('')}</tr></thead><tbody>${s.opts.map((o,j)=>`<tr><td>${'ABCDEFGHIJ'[j]}</td><td>${o}</td>${s.cats.map((t,k)=>`<td><input type="radio" name="r${j}" data-j="${j}" value="${k}" aria-label="${esc(t)}" ${a&&String(a[j])===String(k)?'checked':''}></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
function draw(){
 if(ex.link)return drawLink();
 if(ex.kunci){dlg.close();box.innerHTML='<div class="c"><h2>Ujian terkunci</h2><input id="tb" placeholder="Token pelanggaran"><button id="bk">Buka kunci</button></div>';
  q$('#bk').onclick=async()=>{if(await rpc('buka_kunci',{sid:ex.id,t:q$('#tb').value.trim()})){ex.kunci=false;last=Date.now();say('');draw()}else say('Token salah')};return}
 const s=ex.soal[n],i=s.i,a=ex.jawab[i];let h;
 if(s.type==='pg'||s.type==='pgk')h=urutOpsi(s).map((j,n)=>{const o=s.opts[j];return`<label class="c" style="display:flex;gap:8px"><input type="${s.type==='pg'?'radio':'checkbox'}" name="o" data-j="${j}" ${(s.type==='pg'?a===j:a?.includes(j))?'checked':''}><div>${s.type==='pg'?'<b>'+'ABCDEFGHIJ'[n]+'.</b> ':''}${o}</div></label>`}).join('');
 else if(s.type==='kat')h=tabelKat(s,a);
 else if(s.type==='pasang'){const c=s.type==='kat'?s.cats.map((t,k)=>[k,esc(t)]):s.right.map((r,k)=>[r.id,'ABCDEFGHIJ'[k]]);
  h=(s.type==='pasang'?s.right.map((r,k)=>`<div>${'ABCDEFGHIJ'[k]}. ${r.t}</div>`).join(''):'')+s.opts.map((o,j)=>`<div class="c">${o}<select data-j="${j}"><option value="">Pilih</option>${c.map(([v,t])=>`<option value="${v}" ${a&&String(a[j])===String(v)?'selected':''}>${t}</option>`).join('')}</select></div>`).join('')}
 else h=`<textarea id="tx" rows="6">${esc(a)}</textarea>`;
 box.innerHTML=`<div id="wm">${`<span>${esc(user.email)} · ${ex.id.slice(0,6)} · ${new Date().toLocaleString('id')}</span>`.repeat(14)}</div><div class="cbt"><div class="bar1"><div class="no">SOAL NOMOR <b>${n+1}</b></div><div class="pil">Sisa Waktu <b id="wk"></b></div><button id="pn">Daftar Soal ▦</button></div><div class="uk">Ukuran Soal: <button id="a1">A</button><button id="a2">A</button><button id="a3">A</button><span id="sv" style="margin-left:auto;font-size:13px"></span></div><div class="c soal" style="font-size:${ukuran}px">${s.text}${h}</div><div class="nav"><button id="pv">‹ Soal Sebelumnya</button><button id="rg" class="kuning">${ex.ragu?.[i]?'■':'□'} Ragu-ragu</button><button id="nx">Soal Selanjutnya ›</button></div></div>`;
 box.querySelectorAll('[data-j]').forEach(el=>el.onchange=()=>{const j=+el.dataset.j;
  if(s.type==='pg')ex.jawab[i]=j;else if(s.type==='pgk'){const p=[...box.querySelectorAll('[data-j]:checked')].map(x=>+x.dataset.j);if(p.length>s.max){el.checked=false;return}ex.jawab[i]=p}else ex.jawab[i]={...ex.jawab[i],[j]:el.value};simpan()});
 if(q$('#tx'))q$('#tx').oninput=e=>{ex.jawab[i]=e.target.value;simpan()};
 box.querySelectorAll('.c img').forEach(m=>m.onclick=e=>{e.preventDefault();zoomGbr(m.src)});
 q$('#pv').onclick=()=>{if(n){n--;draw()}};q$('#nx').onclick=()=>{if(n<ex.soal.length-1){n++;draw()}};
 q$('#pn').onclick=()=>{pop('<h3>Daftar Soal</h3><div class="grid">'+ex.soal.map((x,k)=>`<button data-n="${k}" class="${ex.ragu?.[x.i]?'ragu':ex.jawab[x.i]!=null?'jwb':''}">${k+1}</button>`).join('')+'</div><p><small>Biru: terjawab. Kuning: ragu-ragu.</small></p><button id="kmp">Kumpulkan jawaban</button>');dlg.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{n=+b.dataset.n;dlg.close();draw()});dlg.querySelector('#kmp').onclick=()=>{dlg.close();konfirm()}};
 status(kotor?'Menyimpan…':'✓ Tersimpan');const akhir=n===ex.soal.length-1;q$('#nx').textContent=akhir?'Selesai ✓':'Soal Selanjutnya ›';q$('#nx').onclick=()=>{if(akhir)konfirm();else{n++;draw()}};
 q$('#rg').onclick=()=>{ex.ragu=ex.ragu||{};ex.ragu[i]=!ex.ragu[i];draw()};
 [1,2,3].forEach(k=>q$('#a'+k).onclick=()=>{ukuran=[14,17,21][k-1];localStorage.setItem('zuk',ukuran);draw()});tick()}
function zoomGbr(src){const o=document.createElement('div');o.id='zg';o.innerHTML='<button>Tutup</button><img alt="Gambar soal diperbesar">';o.querySelector('img').src=src;o.onclick=e=>{if(e.target.tagName!=='IMG')o.remove()};document.body.append(o)}
function pop(h){dlg.innerHTML=h;dlg.querySelectorAll('button').forEach(b=>b.onclick=()=>dlg.close());if(!dlg.open)dlg.showModal()}
function konfirm(){pop('<p>Kumpulkan sekarang?</p><button>Batal</button><button id="ya">Kumpulkan</button>');dlg.querySelector('#ya').onclick=kumpul}
async function kumpul(){clearTimeout(antre);dlg.close();await rpc('simpan_jawab',{sid:ex.id,j:ex.jawab});await rpc('kumpulkan',{sid:ex.id});clearInterval(timer);ex=null;wl?.release?.();document.fullscreenElement&&document.exitFullscreen();$('dash').hidden=false;window.selesaiBaru=Date.now();siswa()}
function tick(){if(!ex)return;const s=Math.max(0,Math.round((end-Date.now())/1000)),w=q$('#wk');if(w)w.textContent=[Math.floor(s/3600),String(Math.floor(s/60)%60).padStart(2,'0'),String(s%60).padStart(2,'0')].join(':');if(!s&&!ex.kunci){clearInterval(timer);kumpul()}}
async function langgar(apa){if(!ex||ex.kunci||Date.now()-last<2000)return;last=Date.now();
 sirine();
 let r;try{const j=await db.rpc('langgar',{sid:ex.id,apa});if(j.error)throw j.error;r=j.data}catch(e){ex.warn=(ex.warn||0)+1;r={warn:ex.warn,kunci:ex.warn>3};setTimeout(()=>db.rpc('catat',{sid:ex.id,apa}),3000)}if(!r)return;if(r.kunci||r.warn>=3)sirenKeras();if(r.kunci)navigator.vibrate?.([800,200,800]);if(r.kunci){ex.kunci=true;draw()}else pop(`<h2>Peringatan ${r.warn} dari 3</h2><p>${apa}</p><button>Mengerti</button>`)}
document.addEventListener('visibilitychange',()=>document.hidden&&langgar('Meninggalkan halaman'));
addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement?.tagName!=='IFRAME')langgar('Membuka jendela atau aplikasi lain')},100));
document.addEventListener('fullscreenchange',()=>!document.fullscreenElement&&langgar('Keluar layar penuh'));
['copy','cut','paste','contextmenu','selectstart'].forEach(t=>document.addEventListener(t,e=>{if(ex&&e.target.tagName!=='TEXTAREA')e.preventDefault()}));
async function guru(){
 window.refreshPM=async()=>{const pm=document.getElementById('pm');if(!pm)return;const v=pm.value,{data:f2,error:e2}=await db.from('bank_soal').select('mapel').order('mapel');if(e2||!f2)return;const L=f2.map(r=>r.mapel).filter(m=>!m.startsWith('Game · '));window.FOLDERS=L;pm.innerHTML=L.map(m=>`<option>${esc(m)}</option>`).join('')||'<option value="">(belum ada folder)</option>';if(L.includes(v))pm.value=v};
const{data:fl,error:fe}=await db.from('bank_soal').select('mapel').order('mapel');if(fe)say(fe.message);const M=(fl||[]).map(r=>r.mapel).filter(m=>!m.startsWith('Game · '));window.FOLDERS=M;
 const{data:pk,error}=await db.from('paket').select('id,nama,masuk,buka').order('nama');if(error){say(error.message);return}
 const{data:hs}=await db.from('sesi').select('nama,nilai,selesai,warn,log,paket');
 box.innerHTML=`<div class="c"><b>Buat paket</b><label>Pilih folder soal yang ingin ditampilkan<select id="pm">${M.map(m=>`<option>${esc(m)}</option>`).join('')||'<option value="">(belum ada folder)</option>'}</select></label><button id="am">Tampilkan soal folder</button><div id="ps"></div><div id="tot"></div><input id="pa" placeholder="Nama paket"><textarea id="pp" placeholder="Pesan untuk peserta"></textarea><label>Jadwal mulai<input type="datetime-local" id="pj"></label><label>Durasi (menit)<input type="number" id="pd" value="60" min="1"></label><label>Rilis nilai<input type="datetime-local" id="pr"></label><label><input type="checkbox" id="ac" checked> Acak soal</label><label><input type="checkbox" id="ao"> Acak letak jawaban (hanya pilihan ganda)</label><button id="sp">Simpan paket</button></div>`+pk.map(p=>`<div class="c"><b>${esc(p.nama)}</b><p>Masuk: ${p.masuk}<br>Pelanggaran: ${p.buka}</p>${(hs||[]).filter(h=>h.paket===p.id).map(h=>`<p>${esc(h.nama)}: ${h.selesai?h.nilai:'mengerjakan'} · ${h.log.length} pelanggaran</p>`).join('')}</div>`).join('')+'<button id="rf">Muat ulang hasil</button>';
 let qs=[],mp='';
 const hit=()=>{const t=[...q$('#ps').querySelectorAll(':checked')].reduce((a,c)=>a+(+qs[c.value]?.point||0),0);q$('#tot').textContent='Total poin dipilih: '+t+(t===100?' ✓':t>100?' (melebihi 100)':' (belum 100)')};q$('#ps').addEventListener('change',hit);
 q$('#am').onclick=async()=>{mp=q$('#pm').value;if(!mp){say('Belum ada folder soal. Buat folder di menu Bank soal dulu.');return}const{data}=await db.from('bank_soal').select('isi').eq('mapel',mp).maybeSingle();qs=data?.isi||[];
  q$('#ps').innerHTML=qs.map((q,k)=>`<label style="display:block"><input type="checkbox" value="${k}" checked> ${k+1}. ${esc(String(q.text||'').replace(/<[^>]*>/g,' ').slice(0,60))}</label>`).join('')||'Folder ini belum berisi soal. Tambahkan soal lewat menu Bank soal.';hit()};
 q$('#sp').onclick=async()=>{const soal=[...q$('#ps').querySelectorAll(':checked')].map(c=>({...qs[c.value],acakOpsi:q$('#ao').checked})),nama=q$('#pa').value.trim(),iso=id=>(q$(id).value?new Date(q$(id).value):new Date()).toISOString();
  if(!nama||!soal.length){say('Tampilkan soal dari folder dan isi nama paket');return}
  const{error}=await db.from('paket').insert({nama,mapel:mp,pesan:q$('#pp').value,durasi:+q$('#pd').value||60,mulai:iso('#pj'),rilis:iso('#pr'),acak:q$('#ac').checked,soal});
  if(error)say(error.message);else{say('Paket tersimpan');guru()}};
 q$('#rf').onclick=guru}
let siapa;
db.auth.onAuthStateChange((ev,session)=>setTimeout(async()=>{
 if(!session){siapa=null;ex=null;clearInterval(timer);box.innerHTML='';return}
 if(siapa===session.user.id)return;siapa=user=session.user;siapa=user.id;
 const{data}=await db.from('profiles').select('peran').eq('id',user.id).single();if(data)data.peran==='siswa'?siswa():guru()},0));

function sirenKeras(){try{unlockAudio();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='square';g.gain.value=1;o.connect(g);g.connect(ac.destination);for(let k=0;k<14;k++){o.frequency.setValueAtTime(700,t+k*.5);o.frequency.linearRampToValueAtTime(1600,t+k*.5+.25);o.frequency.linearRampToValueAtTime(700,t+k*.5+.5)}o.start(t);o.stop(t+7)}catch(e){}navigator.vibrate?.([800,200,800,200,800])}
function unlockAudio(){try{ac=ac||new AudioContext();ac.resume?.()}catch(e){}}
function sirine(){try{unlockAudio();for(let k=0;k<3;k++){const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=900;g.gain.value=1;o.connect(g);g.connect(ac.destination);o.start(ac.currentTime+k*.6);o.stop(ac.currentTime+k*.6+.4)}}catch(e){}navigator.vibrate?.([300,120,300,120,300])}
const catat=apa=>{if(!ex||Date.now()-lc<3000)return;lc=Date.now();db.rpc('catat',{sid:ex.id,apa})};
const fmt=s=>{const h=Math.floor(s/3600),d=Math.floor(h/24);return(d?d+' hari ':'')+[h%24,String(Math.floor(s/60)%60).padStart(2,'0'),String(s%60).padStart(2,'0')].join(':')};
setInterval(()=>document.querySelectorAll('[data-hitung]').forEach(e=>{const s=Math.round((+e.dataset.hitung-Date.now())/1000);if(s>0)e.textContent=fmt(s);else{e.textContent=e.dataset.habis;e.removeAttribute('data-hitung');if(e.dataset.seg==='1')window.segar?.()}}),500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ex&&navigator.wakeLock)navigator.wakeLock.request('screen').then(l=>wl=l).catch(()=>{});if(document.hidden&&ex)kirimJawab()});
const rebase=()=>{rot=Date.now();setTimeout(()=>base={w:innerWidth,h:innerHeight},900)};
addEventListener('orientationchange',rebase);document.addEventListener('fullscreenchange',rebase);
addEventListener('resize',()=>{if(!ex||ex.kunci||!base)return;clearTimeout(rz);rz=setTimeout(()=>{if(Date.now()-rot<1500)return;const ketik=/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName);if(innerWidth<base.w*.9||(!ketik&&innerHeight<base.h*.85))langgar('Ukuran layar berubah (layar terbagi atau jendela melayang)');else base={w:Math.max(base.w,innerWidth),h:Math.max(base.h,innerHeight)}},400)});
document.addEventListener('touchstart',e=>{if(ex&&!ex.kunci&&e.touches.length>=3)langgar('Gestur tiga jari terdeteksi')},{passive:true});
document.addEventListener('keydown',e=>{if(!ex||ex.kunci)return;const k=e.key,c=e.ctrlKey||e.metaKey;
 if(k==='F12'||(c&&e.shiftKey&&/^[ijcs]$/i.test(k))||(c&&/^[ups]$/i.test(k))){e.preventDefault();langgar('Pintasan keyboard terlarang')}
 else if(c&&/^[cvxa]$/i.test(k)&&e.target.tagName!=='TEXTAREA'){e.preventDefault();catat('Mencoba salin atau tempel')}});
document.addEventListener('keyup',e=>{if(ex&&!ex.kunci&&e.key==='PrintScreen')langgar('Mencoba tangkapan layar')});
addEventListener('beforeprint',()=>ex&&langgar('Mencoba mencetak'));
addEventListener('popstate',()=>{if(ex){history.pushState({u:1},'');langgar('Menekan tombol kembali')}});
addEventListener('beforeunload',e=>{if(ex&&!ex.kunci){e.preventDefault();e.returnValue=''}});
['copy','cut','paste','contextmenu'].forEach(t=>document.addEventListener(t,()=>catat('Mencoba '+(t==='contextmenu'?'menu tahan lama':'salin atau tempel'))));

setInterval(()=>{if(!ex||ex.kunci)return;if(!document.hasFocus())langgar('Layar tertutup aplikasi lain');
 if(document.visibilityState!=='visible')langgar('Meninggalkan halaman');
 if(document.fullscreenElement&&!('ontouchstart' in window)&&(outerWidth-innerWidth>100||outerHeight-innerHeight>120))langgar('Panel atau jendela lain terdeteksi')},250);
const tabId=Math.random().toString(36).slice(2);
setInterval(()=>{if(ex&&!ex.kunci)try{localStorage.setItem('zlive',JSON.stringify({id:tabId,t:Date.now()}))}catch(e){}},1000);
addEventListener('storage',e=>{if(e.key!=='zlive'||!ex||ex.kunci)return;try{if(JSON.parse(e.newValue).id!==tabId)langgar('Ujian dibuka di tab lain')}catch(x){}});
document.documentElement.addEventListener('mouseleave',()=>{if(matchMedia('(pointer:fine)').matches)catat('Kursor keluar dari jendela ujian')});
setInterval(()=>{if(ex)db.rpc('denyut',{sid:ex.id})},4000);
setInterval(()=>document.body.classList.toggle('buram',!!ex&&(!document.hasFocus()||document.hidden||(document.fullscreenEnabled&&!document.fullscreenElement))),200);
})();
