(()=>{
const box=document.createElement('section');box.id='lk';document.getElementById('dash').append(box);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
let guru=false,uid=null;
const cek=r=>{if(r.error){say(r.error.message);throw r.error}return r.data};
window.muatLk=()=>muat();
async function muat(){
 const v=cek(await db.from('visi').select('isi').eq('id',1).maybeSingle())?.isi||'';
 const k=cek(await db.from('kisi').select('*').order('mapel').order('materi'));
 const M=window.KAT||[...$('mapel').options].map(o=>o.value);const sig=JSON.stringify([v,k,guru]);if(sig===box._sig)return;box._sig=sig;
 box.innerHTML=`<style>.k{border:1px solid #e2c06a;border-radius:12px;padding:12px;margin:10px 0;overflow:auto}.k table{border-collapse:collapse;width:100%}.k td,.k th{border:1px solid #e2c06a;padding:6px}.k img{max-width:100%}</style>
 <div class="k"><h3>Visi Misi</h3>${guru?`<textarea id="vm" rows="5">${esc(v)}</textarea><button id="sv">Simpan</button>`:`<p style="white-space:pre-wrap">${esc(v)||'Belum diisi.'}</p>`}</div>
 <div class="k"><h3>Kisi-kisi</h3>${guru?`<select id="km">${M.map(m=>`<option>${m}</option>`).join('')}</select><input id="kt" placeholder="Materi"><input id="ki" placeholder="Indikator"><input id="ks" placeholder="Nomor / bentuk soal"><button id="kb">Tambah</button>`:''}
 <table><tr><th>Mapel</th><th>Materi</th><th>Indikator</th><th>Soal</th></tr>${k.map(x=>`<tr><td>${esc(x.mapel)}</td><td>${esc(x.materi)}</td><td>${esc(x.indikator)}</td><td>${esc(x.soal)}${guru?` <button data-k="${x.id}" style="width:auto">✕</button>`:''}</td></tr>`).join('')}</table></div>
 ${guru?'<div class="k"><h3>Koreksi dan kelola paket</h3><button id="mk">Tampilkan</button><div id="kr"></div></div>':''}`;
 if(!guru)return;
 const q=s=>box.querySelector(s);
 box.insertAdjacentHTML('beforeend','<div class="k"><h3>Paket dari tautan</h3><input id="ln" placeholder="Nama paket"><input id="lu" type="url" placeholder="https://docs.google.com/forms/..."><input id="ld" type="number" value="60" min="1" aria-label="Durasi (menit)"><button id="lb">Simpan paket tautan</button></div>');
 q('#lb').onclick=async()=>{const nama=q('#ln').value.trim(),link=q('#lu').value.trim();if(!nama||!link.startsWith('https://')){say('Isi nama dan tautan https');return}
  cek(await db.from('paket').insert({nama,link,durasi:+q('#ld').value||60,soal:[]}));say('Tersimpan. Tekan Muat ulang hasil untuk melihat token.')};
 q('#sv').onclick=async()=>{cek(await db.from('visi').upsert({id:1,isi:q('#vm').value}));say('Visi misi tersimpan')};
 q('#kb').onclick=async()=>{if(!q('#kt').value.trim())return;cek(await db.from('kisi').insert({mapel:q('#km').value,materi:q('#kt').value,indikator:q('#ki').value,soal:q('#ks').value}));muat()};
 box.querySelectorAll('[data-k]').forEach(b=>b.onclick=async()=>{cek(await db.from('kisi').delete().eq('id',b.dataset.k));muat()});
 q('#mk').onclick=koreksi;
}
async function koreksi(){
 const P=cek(await db.from('paket').select('id,nama,soal'));
 const S=cek(await db.from('sesi').select('id,paket,nama,jawab,nilai,manual').eq('selesai',true));
 const w=box.querySelector('#kr');w.innerHTML='';
 P.forEach(p=>{const d=document.createElement('div');d.className='k';d.innerHTML=`<b>${esc(p.nama)}</b> <button style="width:auto">Hapus paket dan nilainya</button>`;
  let yakin=false;d.querySelector('button').onclick=async e=>{if(!yakin){yakin=true;e.target.textContent='Tekan lagi untuk hapus';return}cek(await db.from('paket').delete().eq('id',p.id));koreksi()};
  S.filter(s=>s.paket===p.id&&s.manual).forEach(s=>{const c=document.createElement('div');c.className='k';
   c.innerHTML=`<p><b>${esc(s.nama)}</b>, nilai otomatis: ${s.nilai}</p>`+p.soal.map((x,i)=>x.type==='isi'||x.type==='esai'?`<div>${DOMPurify.sanitize(x.text)}</div><p>Jawaban: ${esc(s.jawab[i])||'(kosong)'}</p>`:'').join('')+'<input type="number" min="0" max="100" placeholder="Nilai akhir 0-100"><button>Simpan nilai</button>';
   c.querySelector('button').onclick=async()=>{const t=c.querySelector('input').value,n=Math.round(+t);if(t===''||n<0||n>100){say('Isi nilai 0 sampai 100');return}cek(await db.rpc('koreksi',{sid:s.id,n}));koreksi()};d.append(c)});
  w.append(d)});
 if(!P.length)w.textContent='Belum ada paket.';
}
db.auth.onAuthStateChange((ev,s)=>setTimeout(async()=>{if(!s){uid=null;box.innerHTML='';return}if(uid===s.user.id)return;uid=s.user.id;
 const{data}=await db.from('profiles').select('peran').eq('id',uid).single();guru=!!data&&data.peran!=='siswa';muat()},0));
})();
