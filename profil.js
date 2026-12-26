(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const msg=m=>{if(typeof say==='function')say(m);else{const p=$('pesan');if(p)p.textContent=m}};
const RX_USER=/^[a-z0-9_]{3,20}$/;
const JENJANG=['SD','MTs','SMP','SMA','SMK','Lainnya'];
const css=document.createElement('style');css.textContent=`
.zdf{position:fixed;inset:0;z-index:80;background:#07172d;overflow:auto;-webkit-overflow-scrolling:touch;padding:16px;box-sizing:border-box}
.zdf-in{max-width:680px;margin:0 auto;display:grid;gap:12px;padding-bottom:40px}
.zdf-h{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-bottom:10px;border-bottom:1px solid #ffffff22}
.zdf-h h2{margin:0;font-size:1.2rem}
.zdf-h button{width:auto!important;min-height:40px;padding:0 16px;border-radius:999px;margin:0}
.zdf-in label{display:grid;gap:4px;font-size:.92rem}
.zdf-in input,.zdf-in select,.zdf-in textarea{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:12px;border:1px solid #ffffff33;background:#ffffff14;color:#fff;font:inherit}
.zdf-in textarea{min-height:64px;resize:vertical}
.zdf-sec{font-weight:800;margin-top:8px;font-size:1rem;color:#ffe27a}
.zdf-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media(max-width:560px){.zdf-row{grid-template-columns:1fr}}
.zdf-btn{min-height:46px;border-radius:14px;font-weight:700;width:100%}
.zdf-note{font-size:.85rem;opacity:.8;margin:0}
`;document.head.append(css);

const fieldRow=(id,label,val,type='text',extra='')=>`<label>${label}<input id="${id}" type="${type}" value="${esc(val)}" ${extra}></label>`;
function panel(id,judul){
  document.getElementById(id)?.remove();
  const d=document.createElement('section');d.id=id;d.className='zdf';
  d.innerHTML=`<div class="zdf-in"><div class="zdf-h"><h2>${judul}</h2><button id="${id}-x" type="button">Tutup</button></div><div id="${id}-body" class="zdf-in"></div></div>`;
  document.body.append(d);
  d.querySelector(`#${id}-x`).onclick=()=>d.remove();
  return d.querySelector(`#${id}-body`);
}
function isiBiodata(b){
  return `<div class="zdf-sec">Biodata diri</div>
  ${fieldRow('zb_nl','Nama lengkap',b.nama_lengkap)}
  <div class="zdf-row">${fieldRow('zb_tl','Tempat lahir',b.tempat_lahir)}${fieldRow('zb_tgl','Tanggal lahir',b.tanggal_lahir,'date')}</div>
  <label>Alamat<textarea id="zb_alamat">${esc(b.alamat)}</textarea></label>
  ${fieldRow('zb_hobi','Hobi / cita-cita',b.hobi_cita)}
  <label>Catatan singkat<textarea id="zb_catatan">${esc(b.catatan)}</textarea></label>`;
}
function bacaBiodata(){
  const v=i=>document.getElementById(i).value.trim();
  return {nama_lengkap:v('zb_nl'),tempat_lahir:v('zb_tl'),tanggal_lahir:v('zb_tgl'),alamat:v('zb_alamat'),hobi_cita:v('zb_hobi'),catatan:v('zb_catatan')};
}
function jenjangOpsi(sel){return JENJANG.map(j=>`<option ${j===sel?'selected':''}>${j}</option>`).join('')}

// ---------- Daftar akun siswa ----------
window.bukaDaftar=()=>{
  const b=panel('zdf-reg','Daftar akun siswa');
  b.innerHTML=`<p class="zdf-note">Isi data dengan benar. Username dipakai untuk masuk dan harus unik (huruf kecil, angka, garis bawah; 3–20 karakter).</p>
  <div class="zdf-sec">Akun</div>
  <div class="zdf-row">${fieldRow('zr_nama','Nama',"")}${fieldRow('zr_user','Username','', 'text','placeholder="contoh: budi_08"')}</div>
  <div class="zdf-row">${fieldRow('zr_email','Email','', 'email')}${fieldRow('zr_pw','Kata sandi (minimal 8 karakter)','', 'password')}</div>
  <div class="zdf-sec">Sekolah</div>
  <div class="zdf-row"><label>Jenjang<select id="zr_jenjang"><option value="">Pilih</option>${jenjangOpsi('')}</select></label>${fieldRow('zr_kelas','Kelas (contoh: 7A)','')}</div>
  <div class="zdf-row">${fieldRow('zr_sekolah','Asal sekolah','')}${fieldRow('zr_tlp','Nomor telepon / WhatsApp','','tel')}</div>
  ${isiBiodata({})}
  <button id="zr_kirim" class="zdf-btn" type="button">Kirim pendaftaran</button>`;
  b.querySelector('#zr_kirim').onclick=daftarKirim;
};
async function daftarKirim(){
  const v=i=>document.getElementById(i).value.trim();
  const d={nama:v('zr_nama'),username:v('zr_user').toLowerCase(),email:v('zr_email'),pw:document.getElementById('zr_pw').value,jenjang:v('zr_jenjang'),kelas:v('zr_kelas'),sekolah:v('zr_sekolah'),no_telp:v('zr_tlp'),biodata:bacaBiodata()};
  if(!d.nama){msg('Nama wajib diisi.');return}
  if(!RX_USER.test(d.username)){msg('Username hanya huruf kecil, angka, dan garis bawah (3–20 karakter).');return}
  if(!/^\S+@\S+\.\S+$/.test(d.email)){msg('Email belum benar.');return}
  if(d.pw.length<8){msg('Kata sandi minimal 8 karakter.');return}
  if(!d.jenjang){msg('Pilih jenjang.');return}
  const{data:tersedia,error:eu}=await db.rpc('cek_username',{u:d.username});
  if(eu){msg('Username belum dapat diperiksa: '+eu.message);return}
  if(!tersedia){msg('Username sudah dipakai. Pilih username lain.');return}
  const{error}=await db.auth.signUp({email:d.email,password:d.pw,options:{data:{nama:d.nama,username:d.username,no_telp:d.no_telp,kelas:d.kelas,jenjang:d.jenjang,sekolah:d.sekolah,biodata:d.biodata},emailRedirectTo:location.origin+location.pathname}});
  if(error){msg(error.message);return}
  document.getElementById('zdf-reg')?.remove();
  msg('Pendaftaran berhasil. Periksa email untuk verifikasi, lalu masuk.');
}
const tombolDaftar=document.getElementById('daftar');
if(tombolDaftar)tombolDaftar.onclick=()=>window.bukaDaftar();

// ---------- Profil akun ----------
window.bukaProfil=async()=>{
  const{data:{user}}=await db.auth.getUser();
  if(!user){msg('Masuk dulu untuk membuka profil.');return}
  const{data:p,error}=await db.from('profiles').select('*').eq('id',user.id).maybeSingle();
  if(error||!p){msg('Profil belum dapat dimuat'+(error?': '+error.message:'.'));return}
  const b=p.biodata||{};
  const body=panel('zdf-prof','Profil saya');
  body.innerHTML=`<p class="zdf-note">Email: ${esc(user.email)} · Peran: ${esc(p.peran)} (peran hanya dapat diubah admin)</p>
  <div class="zdf-sec">Akun</div>
  <div class="zdf-row">${fieldRow('zp_nama','Nama',p.nama)}${fieldRow('zp_user','Username',p.username||'','text','data-asal="'+esc(p.username||'')+'"')}</div>
  <div class="zdf-row">${fieldRow('zp_tlp','Nomor telepon / WhatsApp',p.no_telp||'','tel')}${fieldRow('zp_kelas','Kelas',p.kelas||'')}</div>
  <div class="zdf-row"><label>Jenjang<select id="zp_jenjang">${jenjangOpsi(p.jenjang||'')}</select></label>${fieldRow('zp_sekolah','Asal sekolah',p.sekolah||'')}</div>
  ${isiBiodata(b)}
  <div class="zdf-sec">Ganti kata sandi (kosongkan jika tidak diubah)</div>
  ${fieldRow('zp_pw','Kata sandi baru (minimal 8 karakter)','','password')}
  <button id="zp_simpan" class="zdf-btn" type="button">Simpan perubahan</button>`;
  body.querySelector('#zp_simpan').onclick=()=>profilSimpan(user.id,p.username||'');
};
async function profilSimpan(uid,usernameAsal){
  const v=i=>document.getElementById(i).value.trim();
  const username=v('zp_user').toLowerCase();
  if(username&&!RX_USER.test(username)){msg('Username hanya huruf kecil, angka, dan garis bawah (3–20 karakter).');return}
  if(username&&username!==usernameAsal){
    const{data:tersedia,error:eu}=await db.rpc('cek_username',{u:username});
    if(eu){msg('Username belum dapat diperiksa: '+eu.message);return}
    if(!tersedia){msg('Username sudah dipakai.');return}
  }
  const pw=document.getElementById('zp_pw').value;
  if(pw&&pw.length<8){msg('Kata sandi baru minimal 8 karakter.');return}
  const{error}=await db.from('profiles').update({nama:v('zp_nama'),username:username||null,no_telp:v('zp_tlp')||null,kelas:v('zp_kelas')||null,jenjang:v('zp_jenjang')||null,sekolah:v('zp_sekolah')||null,biodata:bacaBiodata()}).eq('id',uid);
  if(error){msg('Gagal menyimpan: '+error.message);return}
  if(pw){const{error:ep}=await db.auth.updateUser({password:pw});if(ep){msg('Profil tersimpan, tetapi kata sandi gagal diubah: '+ep.message);return}}
  msg('Profil tersimpan.');
  if(username!==usernameAsal)document.getElementById('zdf-prof')?.querySelector('#zdf-prof-body')?.setAttribute('data-asal',username);
}

// tombol Profil saya di beranda (selalu terlihat setelah login)
(()=>{const d=document.getElementById('dash');if(d&&!document.getElementById('zb-prof')){const t=document.createElement('button');t.id='zb-prof';t.type='button';t.textContent='Profil saya';t.style.cssText='margin-top:12px;width:100%;max-width:520px;min-height:46px;border-radius:14px;font-weight:700';t.onclick=()=>window.bukaProfil?.();d.append(t)}})();
})();
