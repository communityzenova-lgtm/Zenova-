(()=>{
const box=document.createElement('section');box.id='pp';document.getElementById('dash').append(box);
box.innerHTML=`<h2>Perpustakaan</h2><style>.t{border:1px solid #e2c06a;border-radius:12px;padding:12px;margin:10px 0;overflow-wrap:anywhere}.t img{max-width:100%;height:auto}.t a{color:#e2c06a}#tt button{width:auto;margin:2px}#ed2{min-height:160px;background:#fff;color:#111;border-radius:10px;padding:10px}</style>
<select id="jn" style="width:100%;padding:10px"><option>Blog</option><option>Perpustakaan</option><option>Latihan soal</option></select>
<button id="plus">＋ Tulis</button>
<div id="fm" hidden class="t"><input id="jd" placeholder="Judul" maxlength="120"><input id="pn" placeholder="Nama penulis" maxlength="60"><label>Banner<input type="file" id="bn" accept="image/*"></label>
<div id="tt">${[['bold','<b>B</b>'],['italic','<i>I</i>'],['underline','<u>U</u>'],['hiliteColor','Stabilo','#ffe45c'],['formatBlock','Judul','h3'],['formatBlock','Teks','div'],['justifyLeft','Kiri'],['justifyCenter','Tengah'],['justifyRight','Kanan'],['insertUnorderedList','• List'],['insertOrderedList','1. List'],['fontName','Serif','Georgia']].map(([c,t,v])=>`<button data-c="${c}" data-v="${v||''}">${t}</button>`).join('')}</div>
<div id="ed2" contenteditable="true"></div><label>Foto di posisi kursor<input type="file" id="ft" accept="image/*"></label><input id="ln" type="url" placeholder="Tautan Google Docs (opsional)">
<label><input type="checkbox" id="tj" style="width:auto"> Saya bertanggung jawab atas unggahan ini</label><button id="kr">Kirim</button></div><p id="ip" role="status"></p><div id="ls"></div>`;
const q=s=>box.querySelector(s),ed=q('#ed2'),info=t=>q('#ip').textContent=t;
let guru=false,uid=null,cover='',range=null;
const clean=h=>DOMPurify.sanitize(h,{FORBID_TAGS:['style','form','input','button','iframe']});
const shrink=(f,done)=>{if(!f)return;const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{const s=Math.min(1,900/i.width),c=document.createElement('canvas');c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);done(c.toDataURL('image/jpeg',.7));URL.revokeObjectURL(u)};i.src=u};
document.addEventListener('selectionchange',()=>{const s=getSelection();if(s.rangeCount&&ed.contains(s.anchorNode))range=s.getRangeAt(0).cloneRange()});
const cmd=(c,v)=>{ed.focus();if(range){const s=getSelection();s.removeAllRanges();s.addRange(range)}document.execCommand(c,false,v)};
q('#tt').onmousedown=e=>e.preventDefault();
q('#tt').onclick=e=>{const b=e.target.closest('button');if(b)cmd(b.dataset.c,b.dataset.v)};
q('#ft').onchange=e=>shrink(e.target.files[0],s=>cmd('insertImage',s));
q('#bn').onchange=e=>shrink(e.target.files[0],s=>cover=s);
ed.onpaste=e=>{e.preventDefault();document.execCommand('insertHTML',false,window.bersihTempel(e.clipboardData.getData('text/html'),e.clipboardData.getData('text/plain')));window.renderTex(ed)};
q('#plus').onclick=()=>q('#fm').hidden=!q('#fm').hidden;
async function muat(){const jenis=q('#jn').value;q('#plus').hidden=jenis==='Latihan soal'&&!guru;if(q('#plus').hidden)q('#fm').hidden=true;
 const{data,error}=await db.from('tulisan').select('*').eq('jenis',jenis).order('dibuat',{ascending:false}).limit(20);
 if(error){info(error.message);return}if(jenis!==q('#jn').value)return;const sig=jenis+JSON.stringify(data);if(sig===q('#ls')._sig)return;q('#ls')._sig=sig;
 q('#ls').replaceChildren(...data.map(d=>{const a=document.createElement('article');a.className='t';
  const h=document.createElement('h3');h.textContent=d.judul;const w=document.createElement('small');w.textContent='Oleh '+d.penulis+(d.ok?'':' (menunggu persetujuan)');
  const b=document.createElement('div');b.innerHTML=clean((d.cover?`<img src="${encodeURI(d.cover)}" alt="">`:'')+d.isi);a.append(h,w,b);
  if(d.link?.startsWith('https://')){const l=document.createElement('a');l.href=d.link;l.target='_blank';l.rel='noopener noreferrer';l.textContent='Buka dokumen';a.append(l)}
  if(guru){const tombol=(t,f)=>{const x=document.createElement('button');x.textContent=t;x.onclick=f;a.append(x)};
   if(!d.ok)tombol('Setujui',async()=>{await db.from('tulisan').update({ok:true}).eq('id',d.id);muat()});
   let yakin=false;tombol('Hapus',async e=>{if(!yakin){yakin=true;e.target.textContent='Tekan lagi untuk hapus';return}await db.from('tulisan').delete().eq('id',d.id);muat()})}
  return a}));if(!data.length)q('#ls').textContent='Belum ada tulisan.'}
window.muatPerpus=muat;
q('#jn').onchange=()=>{info('');muat()};
q('#kr').onclick=async()=>{const judul=q('#jd').value.trim(),penulis=q('#pn').value.trim(),link=q('#ln').value.trim();
 if(!judul||!penulis||!q('#tj').checked||(!ed.textContent.trim()&&!ed.querySelector('img')&&!link)){info('Lengkapi judul, nama, isi, dan centang pernyataan.');return}
 q('#kr').disabled=true;const{error}=await db.from('tulisan').insert({jenis:q('#jn').value,judul,penulis,link,cover,isi:clean(window.stripTex(ed.innerHTML)),ok:guru});q('#kr').disabled=false;
 if(error){info('Gagal: '+error.message);return}
 ed.innerHTML='';cover='';range=null;q('#jd').value=q('#ln').value=q('#bn').value=q('#ft').value='';q('#tj').checked=false;q('#fm').hidden=true;info(guru?'Sudah terbit.':'Terkirim, menunggu persetujuan guru.');muat()};
db.auth.onAuthStateChange((ev,s)=>setTimeout(async()=>{if(!s){uid=null;q('#ls').innerHTML='';return}if(uid===s.user.id)return;uid=s.user.id;
 const{data}=await db.from('profiles').select('peran').eq('id',uid).single();guru=!!data&&data.peran!=='siswa';muat()},0));
})();
