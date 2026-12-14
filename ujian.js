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
let ex=null,n=0,end=0,timer,user,last=0;
const rpc=async(f,a)=>{const{data,error}=await db.rpc(f,a);if(error){say(error.message);throw error}return data};
async function siswa(){const r=await rpc('rapor');box.innerHTML=`<div class="c"><input id="tk" placeholder="Token masuk"><button id="go">Lanjut</button></div><div class="c"><b>Rapor</b>${r.map(x=>`<p>${esc(x.paket)}: ${x.nilai??'belum dirilis'}${x.manual?' (esai/isian belum dinilai)':''}</p>`).join('')||'<p>Belum ada.</p>'}</div>`;
 q$('#go').onclick=async()=>{const t=q$('#tk').value.trim(),i=await rpc('info_ujian',{t});if(!i){say('Token salah atau belum jadwalnya');return}
  box.innerHTML=`<div class="c"><h2>${esc(i.nama)}</h2><p style="white-space:pre-wrap">${esc(i.pesan)}</p><p>${i.durasi} menit. Peringatan 3 kali, lalu ujian terkunci.</p><button id="st">Saya setuju, mulai</button></div>`;
  q$('#st').onclick=async()=>{document.documentElement.requestFullscreen?.().catch(()=>{});let dev=localStorage.getItem('zdev');if(!dev){dev=crypto.randomUUID();localStorage.setItem('zdev',dev)}ex=await rpc('mulai_ujian',{t,dev});if(ex.selesai){ex=null;say('Ujian ini sudah dikerjakan');return siswa()}
   ex.link=await rpc('link_ujian',{sid:ex.id});n=0;end=Date.now()+ex.sisa*1000;last=Date.now();clearInterval(timer);timer=setInterval(tick,1000);$('dash').hidden=true;draw()}}}
let antre;
const simpan=()=>{clearTimeout(antre);antre=setTimeout(()=>rpc('simpan_jawab',{sid:ex.id,j:ex.jawab}),600)};
function drawLink(){
 let f=box.querySelector('iframe');
 if(!f){box.innerHTML=`<div id="wm">${`<span>${esc(user.email)}</span>`.repeat(14)}</div><p id="wk"></p><p>Tekan Kirim di formulir dulu, baru tekan Selesai.</p><iframe title="Formulir ujian" style="width:100%;height:70vh;border:0;background:#fff"></iframe><button id="sl">Selesai</button>`;
  f=box.querySelector('iframe');f.src=ex.link;let yakin=false;q$('#sl').onclick=e=>{if(!yakin){yakin=true;e.target.textContent='Tekan lagi untuk selesai';return}kumpul()}}
 let k=q$('#kc');
 if(!ex.kunci){k?.remove();f.style.visibility='';return tick()}
 dlg.close();f.style.visibility='hidden';if(k)return;
 k=document.createElement('div');k.id='kc';k.className='c';k.innerHTML='<h2>Ujian terkunci</h2><input placeholder="Token pelanggaran"><button>Buka kunci</button>';f.before(k);
 k.querySelector('button').onclick=async()=>{if(await rpc('buka_kunci',{sid:ex.id,t:k.querySelector('input').value.trim()})){ex.kunci=false;last=Date.now();say('');drawLink()}else say('Token salah')}}
function draw(){
 if(ex.link)return drawLink();
 if(ex.kunci){dlg.close();box.innerHTML='<div class="c"><h2>Ujian terkunci</h2><input id="tb" placeholder="Token pelanggaran"><button id="bk">Buka kunci</button></div>';
  q$('#bk').onclick=async()=>{if(await rpc('buka_kunci',{sid:ex.id,t:q$('#tb').value.trim()})){ex.kunci=false;last=Date.now();say('');draw()}else say('Token salah')};return}
 const s=ex.soal[n],i=s.i,a=ex.jawab[i];let h;
 if(s.type==='pg'||s.type==='pgk')h=s.opts.map((o,j)=>`<label class="c" style="display:flex;gap:8px"><input type="${s.type==='pg'?'radio':'checkbox'}" name="o" data-j="${j}" ${(s.type==='pg'?a===j:a?.includes(j))?'checked':''}><div>${o}</div></label>`).join('');
 else if(s.type==='kat'||s.type==='pasang'){const c=s.type==='kat'?s.cats.map((t,k)=>[k,esc(t)]):s.right.map((r,k)=>[r.id,'ABCDEFGHIJ'[k]]);
  h=(s.type==='pasang'?s.right.map((r,k)=>`<div>${'ABCDEFGHIJ'[k]}. ${r.t}</div>`).join(''):'')+s.opts.map((o,j)=>`<div class="c">${o}<select data-j="${j}"><option value="">Pilih</option>${c.map(([v,t])=>`<option value="${v}" ${a&&String(a[j])===String(v)?'selected':''}>${t}</option>`).join('')}</select></div>`).join('')}
 else h=`<textarea id="tx" rows="6">${esc(a)}</textarea>`;
 box.innerHTML=`<div id="wm">${`<span>${esc(user.email)}</span>`.repeat(14)}</div><button id="pn">▦ Soal ${n+1}/${ex.soal.length} · <span id="wk"></span></button><div class="c">${s.text}${h}</div><button id="pv">Sebelumnya</button><button id="nx">Berikutnya</button><button id="sl">Selesai</button>`;
 box.querySelectorAll('[data-j]').forEach(el=>el.onchange=()=>{const j=+el.dataset.j;
  if(s.type==='pg')ex.jawab[i]=j;else if(s.type==='pgk'){const p=[...box.querySelectorAll('[data-j]:checked')].map(x=>+x.dataset.j);if(p.length>s.max){el.checked=false;return}ex.jawab[i]=p}else ex.jawab[i]={...ex.jawab[i],[j]:el.value};simpan()});
 if(q$('#tx'))q$('#tx').oninput=e=>{ex.jawab[i]=e.target.value;simpan()};
 box.querySelectorAll('.c img').forEach(m=>m.onclick=e=>{e.preventDefault();pop(`<button>Tutup</button><img src="${m.src}" alt="" style="width:85vw;max-height:70vh;object-fit:contain">`)});
 q$('#pv').onclick=()=>{if(n){n--;draw()}};q$('#nx').onclick=()=>{if(n<ex.soal.length-1){n++;draw()}};
 q$('#pn').onclick=()=>{pop(ex.soal.map((x,k)=>`<button data-n="${k}" style="width:56px;${ex.jawab[x.i]!=null?'background:#e2c06a':''}">${k+1}</button>`).join(''));dlg.querySelectorAll('button').forEach(b=>b.onclick=()=>{n=+b.dataset.n;dlg.close();draw()})};
 q$('#sl').onclick=()=>{pop('<p>Kumpulkan sekarang?</p><button>Batal</button><button id="ya">Kumpulkan</button>');dlg.querySelector('#ya').onclick=kumpul};tick()}
function pop(h){dlg.innerHTML=h;dlg.querySelectorAll('button').forEach(b=>b.onclick=()=>dlg.close());if(!dlg.open)dlg.showModal()}
async function kumpul(){clearTimeout(antre);dlg.close();await rpc('simpan_jawab',{sid:ex.id,j:ex.jawab});await rpc('kumpulkan',{sid:ex.id});clearInterval(timer);ex=null;document.fullscreenElement&&document.exitFullscreen();$('dash').hidden=false;siswa()}
function tick(){if(!ex)return;const s=Math.max(0,Math.round((end-Date.now())/1000)),w=q$('#wk');if(w)w.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(!s&&!ex.kunci){clearInterval(timer);kumpul()}}
async function langgar(apa){if(!ex||ex.kunci||Date.now()-last<2000)return;last=Date.now();
 try{const a=new AudioContext(),o=a.createOscillator();o.type='square';o.connect(a.destination);o.start();o.stop(a.currentTime+1)}catch(e){}
 const r=await rpc('langgar',{sid:ex.id,apa});if(!r)return;if(r.kunci){ex.kunci=true;draw()}else pop(`<h2>Peringatan ${r.warn} dari 3</h2><p>${apa}</p><button>Mengerti</button>`)}
document.addEventListener('visibilitychange',()=>document.hidden&&langgar('Meninggalkan halaman'));
addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement?.tagName!=='IFRAME')langgar('Membuka jendela atau aplikasi lain')},100));
document.addEventListener('fullscreenchange',()=>!document.fullscreenElement&&langgar('Keluar layar penuh'));
['copy','cut','paste','contextmenu','selectstart'].forEach(t=>document.addEventListener(t,e=>{if(ex&&e.target.tagName!=='TEXTAREA')e.preventDefault()}));
async function guru(){
 const M=[...$('mapel').options].map(o=>o.value);
 const{data:pk,error}=await db.from('paket').select('id,nama,masuk,buka').order('nama');if(error){say(error.message);return}
 const{data:hs}=await db.from('sesi').select('nama,nilai,selesai,warn,log,paket');
 box.innerHTML=`<div class="c"><b>Buat paket</b><select id="pm">${M.map(m=>`<option>${m}</option>`).join('')}</select><button id="am">Ambil soal</button><div id="ps"></div><input id="pa" placeholder="Nama paket"><textarea id="pp" placeholder="Pesan untuk peserta"></textarea><label>Jadwal mulai<input type="datetime-local" id="pj"></label><label>Durasi (menit)<input type="number" id="pd" value="60" min="1"></label><label>Rilis nilai<input type="datetime-local" id="pr"></label><label><input type="checkbox" id="ac" checked> Acak soal</label><button id="sp">Simpan paket</button></div>`+pk.map(p=>`<div class="c"><b>${esc(p.nama)}</b><p>Masuk: ${p.masuk}<br>Pelanggaran: ${p.buka}</p>${(hs||[]).filter(h=>h.paket===p.id).map(h=>`<p>${esc(h.nama)}: ${h.selesai?h.nilai:'mengerjakan'} · ${h.log.length} pelanggaran</p>`).join('')}</div>`).join('')+'<button id="rf">Muat ulang hasil</button>';
 let qs=[],mp='';
 q$('#am').onclick=async()=>{mp=q$('#pm').value;const{data}=await db.from('bank_soal').select('isi').eq('mapel',mp).maybeSingle();qs=data?.isi||[];
  q$('#ps').innerHTML=qs.map((q,k)=>`<label style="display:block"><input type="checkbox" value="${k}" checked> ${k+1}. ${esc(q.text.replace(/<[^>]*>/g,' ').slice(0,60))}</label>`).join('')||'Bank soal kosong'};
 q$('#sp').onclick=async()=>{const soal=[...q$('#ps').querySelectorAll(':checked')].map(c=>qs[c.value]),nama=q$('#pa').value.trim(),iso=id=>(q$(id).value?new Date(q$(id).value):new Date()).toISOString();
  if(!nama||!soal.length){say('Ambil soal dan isi nama paket');return}
  const{error}=await db.from('paket').insert({nama,mapel:mp,pesan:q$('#pp').value,durasi:+q$('#pd').value||60,mulai:iso('#pj'),rilis:iso('#pr'),acak:q$('#ac').checked,soal});
  if(error)say(error.message);else{say('Paket tersimpan');guru()}};
 q$('#rf').onclick=guru}
let siapa;
db.auth.onAuthStateChange((ev,session)=>setTimeout(async()=>{
 if(!session){siapa=null;ex=null;clearInterval(timer);box.innerHTML='';return}
 if(siapa===session.user.id)return;siapa=user=session.user;siapa=user.id;
 const{data}=await db.from('profiles').select('peran').eq('id',user.id).single();if(data)data.peran==='siswa'?siswa():guru()},0));
})();
