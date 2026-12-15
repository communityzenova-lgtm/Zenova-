(()=>{
const box=document.createElement('div');box.id='lg';box.style.display='none';document.querySelector('main').append(box);window.jaga(box);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
let jenis='pelanggaran',yakin='',batas=50;
const cek=r=>{if(r.error){say(r.error.message);throw r.error}return r.data};
async function ambil(){
 if(jenis==='siswa')return{kepala:['Nama','Email','Terdaftar'],baris:cek(await db.rpc('daftar_siswa')).map(u=>({id:u.id,sel:[u.nama,u.email,new Date(u.dibuat).toLocaleString('id')],aksi:'Hapus akun'}))};
 const P=cek(await db.from('paket').select('id,nama')),S=cek(await db.from('sesi').select('id,paket,nama,nilai,selesai,manual,log,mulai').order('mulai',{ascending:false}));
 const np=id=>P.find(p=>p.id===id)?.nama||'';
 if(jenis==='nilai')return{kepala:['Siswa','Paket','Nilai'],baris:S.map(s=>({id:s.id,sel:[s.nama,np(s.paket),s.selesai?s.nilai+(s.manual?' (belum dikoreksi)':''):'mengerjakan'],aksi:'Hapus (bisa ujian ulang)',lembar:s.selesai,nama:s.nama}))};
 return{kepala:['Siswa','Paket','Kejadian','Waktu'],baris:S.flatMap(s=>s.log.map(l=>({id:s.id,sel:[s.nama,np(s.paket),l.apa,new Date(l.waktu).toLocaleString('id')],aksi:'Hapus log siswa ini'})))};
}
async function gambar(){
 const{kepala,baris}=await ambil();
 box.innerHTML=`<div>${['pelanggaran','nilai','siswa'].map(j=>`<button data-j="${j}" style="width:auto;margin:3px;${j===jenis?'outline:2px solid #fff':''}">Log ${j}</button>`).join('')}<button id="seg" style="width:auto">Muat ulang</button><button id="csv" style="width:auto">Unduh CSV</button></div>`+(baris.slice(0,batas).map((b,i)=>`<div class="c">${b.sel.map((v,k)=>`<div>${kepala[k]}: ${esc(v)}</div>`).join('')}${b.lembar?`<button data-l="${i}">Lembar jawaban</button>`:''}<button data-h="${i}">${yakin===jenis+b.id?'Tekan lagi untuk hapus':b.aksi}</button></div>`).join('')||'<p>Belum ada data.</p>')+(baris.length>batas?`<button id="lagi">Tampilkan lebih banyak (${baris.length-batas})</button>`:'');
 box.querySelectorAll('[data-j]').forEach(t=>t.onclick=()=>{jenis=t.dataset.j;yakin='';batas=50;gambar()});
 box.querySelector('#seg').onclick=gambar;
 box.querySelector('#lagi')&&(box.querySelector('#lagi').onclick=()=>{batas+=50;gambar()});
 box.querySelectorAll('[data-l]').forEach(t=>t.onclick=()=>lembar(baris[t.dataset.l]));
 box.querySelector('#csv').onclick=()=>{const aman=v=>{let t=String(v??'');if(/^[=+\-@]/.test(t))t="'"+t;return'"'+t.replace(/"/g,'""')+'"'};
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+[kepala,...baris.map(b=>b.sel)].map(r=>r.map(aman).join(',')).join('\n')],{type:'text/csv'}));a.download='log-'+jenis+'.csv';a.click()};
 box.querySelectorAll('[data-h]').forEach(t=>t.onclick=async()=>{const b=baris[t.dataset.h];if(yakin!==jenis+b.id){yakin=jenis+b.id;t.textContent='Tekan lagi untuk hapus';return}
  if(jenis==='siswa')cek(await db.rpc('hapus_siswa',{target:b.id}));else if(jenis==='nilai')cek(await db.from('sesi').delete().eq('id',b.id));else cek(await db.rpc('hapus_log',{sid:b.id}));yakin='';gambar()});
}
async function lembar(b){const{data,error}=await db.rpc('lembar',{sid:b.id});if(error){say(error.message);return}
 const bs=h=>DOMPurify.sanitize(h||''),ABC='ABCDEFGHIJ',r={benar:0,salah:0,kosong:0,manual:0};data.forEach(x=>r[x.status]++);
 const dapat=data.reduce((a,x)=>a+x.poin,0),maks=data.reduce((a,x)=>a+x.maks,0),warna={benar:'#3ddc97',salah:'#ff6b6b',kosong:'#aab4c8',manual:'#ffd45a'};
 const jwb=x=>{const q=x.q,a=x.jawab;if(a==null)return'<i>Tidak dijawab</i>';
  if(q.type==='pg')return ABC[a]+'. '+bs(q.opts[a]);if(q.type==='pgk')return a.map(j=>ABC[j]+'. '+bs(q.opts[j])).join('<br>');
  if(q.type==='kat')return q.opts.map((o,j)=>bs(o)+' → <b>'+esc(q.cats[a[j]]??'-')+'</b>').join('<br>');
  if(q.type==='pasang')return q.opts.map((o,j)=>bs(o)+' ↔ <b>'+(a[j]!=null?bs(q.right[a[j]]):'-')+'</b>').join('<br>');return esc(a)};
 const kunci=x=>{const q=x.q;if(q.type==='pg'||q.type==='pgk')return q.key.map(j=>ABC[j]).join(', ');if(q.type==='kat')return q.opts.map((o,j)=>bs(o)+' → '+esc(q.cats[q.key[j]]??'-')).join('<br>');if(q.type==='pasang')return q.opts.map((o,j)=>bs(o)+' ↔ '+bs(q.right[j])).join('<br>');return''};
 const d=document.createElement('dialog');d.style.cssText='width:min(94vw,780px);max-height:90vh;overflow:auto';
 d.innerHTML=`<h3>Lembar jawaban: ${esc(b.nama)}</h3><p>Nilai <b>${b.sel[2]}</b> · poin ${dapat}/${maks}<br>Benar ${r.benar}, salah ${r.salah}, kosong ${r.kosong}, dinilai guru ${r.manual}</p><p>Nomor perlu dibahas: <b>${data.filter(x=>x.status==='salah'||x.status==='kosong').map(x=>x.i+1).join(', ')||'tidak ada'}</b></p>`+
 data.map(x=>`<div class="c" style="border-left:5px solid ${warna[x.status]}"><b>${x.i+1}. ${x.status.toUpperCase()}</b> (${x.poin}/${x.maks} poin)<div>${bs(x.q.text)}</div><p><b>Jawaban siswa:</b><br>${jwb(x)}</p>${x.status==='salah'||x.status==='kosong'?`<p><b>Kunci:</b><br>${kunci(x)}</p>`:''}${x.status==='manual'?`<label>Skor (0 sampai ${x.maks}) <input type="number" min="0" max="${x.maks}" value="${x.poin}" data-i="${x.i}"></label>`:''}</div>`).join('')+
 `<button id="sk">Simpan skor esai dan hitung ulang</button><label>Atur nilai langsung (0-100)<input type="number" id="nv" min="0" max="100" value="${b.sel[2]}"></label><button id="ov">Simpan nilai</button><button id="tp">Tutup</button>`;
 document.body.append(d);d.showModal();d.querySelector('#tp').onclick=()=>d.remove();
 d.querySelector('#sk').onclick=async()=>{const sk={};d.querySelectorAll('[data-i]').forEach(i=>sk[i.dataset.i]=Math.max(0,Math.min(+i.max,+i.value||0)));const{data:n,error}=await db.rpc('simpan_skor',{sid:b.id,sk});if(error){say(error.message);return}say('Nilai menjadi '+n);d.remove();gambar()};
 d.querySelector('#ov').onclick=async()=>{const n=Math.round(+d.querySelector('#nv').value);if(!(n>=0&&n<=100)){say('Nilai 0 sampai 100');return}const{error}=await db.rpc('koreksi',{sid:b.id,n});if(error){say(error.message);return}say('Nilai disimpan');d.remove();gambar()}}
window.bukaLog=gambar;
})();
