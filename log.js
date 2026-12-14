(()=>{
const box=document.createElement('div');box.id='lg';box.style.display='none';document.querySelector('main').append(box);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
let jenis='pelanggaran',yakin='';
const cek=r=>{if(r.error){say(r.error.message);throw r.error}return r.data};
async function ambil(){
 if(jenis==='siswa')return{kepala:['Nama','Email','Terdaftar'],baris:cek(await db.rpc('daftar_siswa')).map(u=>({id:u.id,sel:[u.nama,u.email,new Date(u.dibuat).toLocaleString('id')],aksi:'Hapus akun'}))};
 const P=cek(await db.from('paket').select('id,nama')),S=cek(await db.from('sesi').select('id,paket,nama,nilai,selesai,manual,log,mulai').order('mulai',{ascending:false}));
 const np=id=>P.find(p=>p.id===id)?.nama||'';
 if(jenis==='nilai')return{kepala:['Siswa','Paket','Nilai'],baris:S.map(s=>({id:s.id,sel:[s.nama,np(s.paket),s.selesai?s.nilai+(s.manual?' (belum dikoreksi)':''):'mengerjakan'],aksi:'Hapus (bisa ujian ulang)'}))};
 return{kepala:['Siswa','Paket','Kejadian','Waktu'],baris:S.flatMap(s=>s.log.map(l=>({id:s.id,sel:[s.nama,np(s.paket),l.apa,new Date(l.waktu).toLocaleString('id')],aksi:'Hapus log siswa ini'})))};
}
async function gambar(){
 const{kepala,baris}=await ambil();
 box.innerHTML=`<div>${['pelanggaran','nilai','siswa'].map(j=>`<button data-j="${j}" style="width:auto;margin:3px;${j===jenis?'outline:2px solid #fff':''}">Log ${j}</button>`).join('')}<button id="seg" style="width:auto">Muat ulang</button><button id="csv" style="width:auto">Unduh CSV</button></div>`+(baris.map((b,i)=>`<div class="c">${b.sel.map((v,k)=>`<div>${kepala[k]}: ${esc(v)}</div>`).join('')}<button data-h="${i}">${yakin===jenis+b.id?'Tekan lagi untuk hapus':b.aksi}</button></div>`).join('')||'<p>Belum ada data.</p>');
 box.querySelectorAll('[data-j]').forEach(t=>t.onclick=()=>{jenis=t.dataset.j;yakin='';gambar()});
 box.querySelector('#seg').onclick=gambar;
 box.querySelector('#csv').onclick=()=>{const aman=v=>{let t=String(v??'');if(/^[=+\-@]/.test(t))t="'"+t;return'"'+t.replace(/"/g,'""')+'"'};
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+[kepala,...baris.map(b=>b.sel)].map(r=>r.map(aman).join(',')).join('\n')],{type:'text/csv'}));a.download='log-'+jenis+'.csv';a.click()};
 box.querySelectorAll('[data-h]').forEach(t=>t.onclick=async()=>{const b=baris[t.dataset.h];if(yakin!==jenis+b.id){yakin=jenis+b.id;t.textContent='Tekan lagi untuk hapus';return}
  if(jenis==='siswa')cek(await db.rpc('hapus_siswa',{target:b.id}));else if(jenis==='nilai')cek(await db.from('sesi').delete().eq('id',b.id));else cek(await db.rpc('hapus_log',{sid:b.id}));yakin='';gambar()});
}
window.bukaLog=gambar;
})();
