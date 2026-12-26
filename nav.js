(()=>{
const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const css=document.createElement('style');css.textContent=`button{transition:transform .15s,filter .15s}button:active{transform:scale(.92);filter:brightness(1.25)}
#menu{display:flex;gap:6px;overflow-x:auto;position:sticky;top:0;background:#07172d;padding:8px 0;z-index:3}#menu button{width:auto;white-space:nowrap;opacity:.65}#menu button.on{opacity:1;box-shadow:0 0 0 2px #fff inset}
.muncul{animation:m .25s}@keyframes m{from{opacity:0;transform:translateY(10px)}}body.ujian h1,body.ujian #logo{display:none}body.ujian iframe{height:80vh!important}#jn,#pp h2{display:none}`;document.head.append(css);
const menu=document.createElement('nav');menu.id='menu';
const panel=document.createElement('div');document.querySelector('main').append(panel);
panel.innerHTML='<div id="ep"></div><div id="dp"></div>';window.jaga($('dp'));$('dash').before(menu);
let tab='Beranda',peran='';
function atur(){
 const ujian=$('dash').hidden&&$('auth').hidden,masuk=!$('dash').hidden;document.body.classList.toggle('ujian',ujian);
 const g=$('peran').textContent.includes('admin'),p=masuk?(g?'g':'s'):'';
 if(p!==peran){peran=p;tab='Beranda';menu.innerHTML='';if(p)(g?['Beranda','Bank soal','Paket','Catatan','Kisi-kisi','Blog','Perpustakaan','Latihan soal','Event Mendatang','Mode Game','Profil']:['Beranda','Ujian','Kisi-kisi','Blog','Perpustakaan','Latihan soal','Event Mendatang','Mode Game','Profil']).forEach(t=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>pilih(t);menu.append(b)})}
 menu.style.display=masuk?'':'none';[...menu.children].forEach(b=>b.classList.toggle('on',b.textContent===tab));
 const lihat=(el,y)=>{if(el)el.style.display=y?'':'none'},baca=['Blog','Perpustakaan','Latihan soal'].includes(tab);
 lihat($('bank'),masuk&&g&&tab==='Bank soal');lihat($('pp'),baca);lihat($('ev'),masuk&&tab==='Event Mendatang');
 const k=$('lk').querySelectorAll(':scope>.k');lihat(k[0],tab==='Beranda');lihat(k[1],tab==='Kisi-kisi');lihat(k[2],tab==='Paket');lihat(k[3],tab==='Paket');
 lihat($('ub'),ujian||(masuk&&(tab==='Paket'||tab==='Ujian')));if(g)[...$('ub').children].forEach((c,i)=>lihat(c,i===0));
 lihat(panel,masuk&&g&&tab==='Paket');lihat($('lg'),masuk&&g&&tab==='Catatan');lihat($('pb'),masuk&&!g&&tab==='Ujian')}
function pilih(t){tab=t;const s=$('pp').querySelector('#jn');if([...s.options].some(o=>o.value===t)){s.value=t;s.onchange()}if(t==='Paket')window.refreshPM?.();if(t==='Bank soal')window.bankKeList?.();if(t==='Ujian')window.segar?.();if(t==='Event Mendatang')window.muatEvent?.();if(t==='Mode Game')window.bukaGame?.();if(t==='Profil')window.bukaProfil?.();if(t==='Catatan')window.bukaLog();if(t==='Paket')setTimeout(daftar);atur();
 const m=document.querySelector('main');m.classList.remove('muncul');void m.offsetWidth;m.classList.add('muncul')}
setInterval(atur,800);
let sibuk=false,hapus='';
async function daftar(){if(sibuk||panel.style.display==='none'||document.hidden)return;sibuk=true;
 let R=await db.from('paket').select('id,nama,masuk,buka,satu,bahas,token_terbit').order('nama');if(R.error)R=await db.from('paket').select('id,nama,masuk,buka,satu,bahas').order('nama');const P=R.data;const{data:S}=await db.from('sesi').select('paket,nama,nilai,selesai,kunci,warn');sibuk=false;if(!P)return;
 $('dp').innerHTML='<h3>Daftar paket (otomatis diperbarui)</h3>'+P.map(p=>`<div class="c"><b>${esc(p.nama)}</b><p>Masuk: ${p.masuk}<br>Pelanggaran: ${p.buka}</p>${(S||[]).filter(s=>s.paket===p.id).map(s=>`<p>${esc(s.nama)}: ${s.selesai?'nilai '+s.nilai:s.kunci?'TERKUNCI':'mengerjakan'} · peringatan ${s.warn}</p>`).join('')}<button data-o="satu" data-p="${p.id}" data-v="${p.satu}">Satu perangkat: ${p.satu?'AKTIF':'mati'}</button><button data-o="bahas" data-p="${p.id}" data-v="${p.bahas}">Pembahasan: ${p.bahas?'AKTIF':'mati'}</button><button data-o="token_terbit" data-p="${p.id}" data-v="${!!p.token_terbit}">Token: ${p.token_terbit?'DIPUBLIKASIKAN':'belum dipublikasikan'}</button><button data-a="${p.id}">Analisis soal</button><button data-id="${p.id}">Lihat / edit</button><button data-x="${p.id}">${hapus===p.id?'Tekan lagi: hapus paket dan nilainya':'Hapus paket'}</button></div>`).join('');
 $('dp').querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>edit(b.dataset.id));
 $('dp').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>window.analisis(b.dataset.a));
 $('dp').querySelectorAll('[data-o]').forEach(b=>b.onclick=async()=>{const{error}=await db.from('paket').update({[b.dataset.o]:b.dataset.v!=='true'}).eq('id',b.dataset.p);if(error)say(error.message);daftar()});
 $('dp').querySelectorAll('[data-x]').forEach(b=>b.onclick=async()=>{const id=b.dataset.x;if(hapus!==id){hapus=id;b.textContent='Tekan lagi: hapus paket dan nilainya';return}const{error}=await db.from('paket').delete().eq('id',id);hapus='';if(error)say(error.message);daftar()})}
window.daftar=daftar;setInterval(daftar,30000);
const lokal=t=>t?new Date(new Date(t)-new Date(t).getTimezoneOffset()*6e4).toISOString().slice(0,16):'';
async function edit(id){
 const{data:p,error}=await db.from('paket').select('*').eq('id',id).single();if(error){say(error.message);return}
 const{data:s}=await db.from('sesi').select('id').eq('paket',id).limit(1);const terpakai=!!s?.length,e=$('ep');
 e.innerHTML=`<div class="c"><div class="eh"><h3>Edit paket</h3><button id="et" type="button">Tutup</button></div><input id="en" value="${esc(p.nama)}"><textarea id="ep2" placeholder="Pesan">${esc(p.pesan)}</textarea><label>Durasi (menit)<input type="number" id="ed3" value="${p.durasi}"></label><label>Mulai<input type="datetime-local" id="em" value="${lokal(p.mulai)}"></label><label>Rilis nilai<input type="datetime-local" id="er" value="${lokal(p.rilis)}"></label>${p.link?`<input id="el" value="${esc(p.link)}">`:p.soal.map((q,i)=>`<label class="c" style="display:block"><input type="checkbox" value="${i}" checked ${terpakai?'disabled':''}> ${i+1}. ${DOMPurify.sanitize(q.text)}</label>`).join('')}${terpakai?'<p>Sudah dikerjakan, jadi soal dikunci.</p>':p.link?'':'<button id="au">Ganti dengan isi bank soal terbaru</button>'}<button id="es">Simpan perubahan</button></div>`;
 let baru=null;const q=x=>e.querySelector(x);
 if(q('#au'))q('#au').onclick=async()=>{const{data}=await db.from('bank_soal').select('isi').eq('mapel',p.mapel).maybeSingle();if(!data?.isi.length){say('Bank soal kosong');return}baru=data.isi;say(baru.length+' soal siap dipakai. Tekan Simpan perubahan.')};
 q('#et').onclick=()=>e.innerHTML='';
 q('#es').onclick=async()=>{const u={nama:q('#en').value,pesan:q('#ep2').value,durasi:+q('#ed3').value||60};if(q('#em').value)u.mulai=new Date(q('#em').value).toISOString();if(q('#er').value)u.rilis=new Date(q('#er').value).toISOString();
  if(p.link){if(!q('#el').value.startsWith('https://')){say('Tautan harus berawalan https');return}u.link=q('#el').value}
  else if(!terpakai){u.soal=baru||[...e.querySelectorAll('input[type=checkbox]:checked')].map(c=>p.soal[c.value]);if(!u.soal.length){say('Pilih minimal satu soal');return}}
  const{error}=await db.from('paket').update(u).eq('id',id);say(error?error.message:'Perubahan tersimpan');if(!error){e.innerHTML='';daftar()}};
 e.scrollIntoView()}
$('ed').addEventListener('load',()=>{const d=$('ed').contentDocument,list=d?.getElementById('list');if(!list)return;
 const st=d.createElement('style');st.textContent='.tutup>:not(.ring){display:none!important}.ring{width:100%;text-align:left}button:active{transform:scale(.92)}';d.head.append(st);
 let buka=-1,jumlah=list.children.length;
 const lipat=()=>{const pratinjau=d.getElementById('view').textContent.startsWith('Kembali'),c=[...list.children];if(c.length>jumlah)buka=c.length-1;jumlah=c.length;
  c.forEach((s,i)=>{if(pratinjau)return;let r=s.querySelector('.ring');if(!r){r=d.createElement('button');r.className='ring';r.onclick=()=>{buka=buka===i?-1:i;lipat()};s.prepend(r)}
   const teks=s.querySelector('[contenteditable]')?.textContent.slice(0,40)||'(belum ada teks)';r.textContent=(buka===i?'▲ Tutup soal ':'✓ Soal ')+(i+1)+': '+teks;s.classList.toggle('tutup',buka!==i)})};
 new MutationObserver(lipat).observe(list,{childList:true});jumlah=list.children.length;buka=-1;lipat()});
if($('ed').srcdoc)$('ed').srcdoc+=' ';
})();
