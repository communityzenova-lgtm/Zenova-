(()=>{
const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),bersih=h=>DOMPurify.sanitize(h||'');
const alat=document.createElement('details');alat.innerHTML=`<summary>Impor dan cadangan soal (opsional)</summary><textarea id="imt" rows="8" placeholder="Ibu kota Indonesia?&#10;A. Bandung&#10;B. Jakarta&#10;Jawaban: B&#10;&#10;Tipe PGK: Jawaban: A, C&#10;Tipe PK: Tipe: PK lalu Jawaban: A=Benar, B=Salah&#10;(beri satu baris kosong antar soal)"></textarea><button id="imb">Impor teks</button><button id="bkp">Unduh cadangan</button><label>Pulihkan dari cadangan (mengganti isi mapel ini)<input type="file" id="res" accept=".json"></label>`;$('bank').prepend(alat);
const ambil=async m=>{const{data,error}=await db.from('bank_soal').select('isi').eq('mapel',m).maybeSingle();if(error){say(error.message);throw error}return data?.isi||[]};
async function tulis(m,isi){const{error}=await db.from('bank_soal').upsert({mapel:m,isi});if(error){say(error.message);return}say('Tersimpan: '+isi.length+' soal');await $('mapel').onchange()}
const rumus=s=>String(s).split(/(\$\$[^$]+\$\$|\$[^$\n]+\$|\\\(.+?\\\))/).map((p,i)=>{if(i%2===0)return esc(p);const d=p.startsWith('$$'),t=(p.startsWith('\\(')?p.slice(2,-2):p.slice(d?2:1,d?-2:-1)).trim();return`<span class="tex" data-tex="${escAttr(t)}"${d?' data-mode="d"':''}></span>`}).join('');
$('imb').onclick=async()=>{const soal=$('imt').value.trim().split(/\n\s*\n/).filter(Boolean).map(blok=>{let text=[],opts=[],jwb='',tp='';
  blok.split('\n').forEach(b=>{const o=b.match(/^\s*([A-J])[.)]\s+(.*)/i),k=b.match(/^\s*jawaban\s*:\s*(.*)/i),t=b.match(/^\s*tipe\s*:\s*(\w+)/i);if(t)tp=t[1].toUpperCase();else if(k)jwb=k[1].toUpperCase();else if(o)opts.push(rumus(o[2]));else text.push(rumus(b))});
  const key=(jwb.match(/[A-J]/g)||[]).map(h=>h.charCodeAt(0)-65).filter(i=>i<opts.length),pk=tp==='PK'||/[A-J]\s*=\s*(BENAR|SALAH|B|S)\b/.test(jwb),type=pk?'kat':tp==='PG'?'pg':tp==='PGK'?'pgk':opts.length<2?'esai':key.length>1?'pgk':'pg';
  return{type,text:text.join('<br>'),opts,right:opts.map(()=>''),cats:['Benar','Salah'],key:pk?opts.map((_,j)=>{const m=jwb.match(new RegExp(String.fromCharCode(65+j)+'\\s*=\\s*(BENAR|SALAH|B|S)'));return m?(m[1][0]==='B'?'0':'1'):''}):key,max:Math.max(2,key.length),point:1}});
 if(!soal.length)return;const m=$('mapel').value;await tulis(m,[...await ambil(m),...soal]);$('imt').value=''};
$('bkp').onclick=async()=>{const m=$('mapel').value,a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(await ambil(m))],{type:'application/json'}));a.download='backup '+m.replace('/','-')+'.json';a.click()};
$('res').onchange=async e=>{try{const d=JSON.parse(await e.target.files[0].text());if(!Array.isArray(d)||!d.every(q=>q.type&&Array.isArray(q.opts)))throw 0;await tulis($('mapel').value,d)}catch(x){say('Berkas cadangan tidak valid')}e.target.value=''};
const pb=document.createElement('div');pb.id='pb';pb.style.display='none';pb.innerHTML='<button>Lihat pembahasan</button><div></div>';document.querySelector('main').append(pb);
pb.querySelector('button').onclick=async()=>{const{data,error}=await db.rpc('pembahasan');if(error){say(error.message);return}
 pb.lastChild.innerHTML=data.map(p=>`<div class="c"><h3>${esc(p.nama)}</h3>${p.soal.map((q,i)=>{const k=q.type==='pg'||q.type==='pgk'?q.key.map(j=>bersih(q.opts[j])).join(', '):q.type==='kat'?q.opts.map((o,j)=>bersih(o)+': '+esc(q.cats[q.key[j]])).join('<br>'):q.type==='pasang'?q.opts.map((o,j)=>bersih(o)+' ↔ '+bersih(q.right[j])).join('<br>'):'Dinilai guru';return`<div class="c">${i+1}. ${bersih(q.text)}<p><b>Kunci:</b> ${k}</p></div>`}).join('')}</div>`).join('')||'<p>Belum ada pembahasan yang dibuka.</p>'};
window.analisis=async id=>{const{data:p}=await db.from('paket').select('nama,soal').eq('id',id).single(),{data:S}=await db.from('sesi').select('jawab').eq('paket',id).eq('selesai',true);if(!p||!S?.length){say('Belum ada jawaban terkumpul');return}
 const baris=p.soal.map((q,i)=>{if(!['pg','pgk','kat'].includes(q.type))return`Soal ${i+1}: tidak dihitung otomatis`;const benar=S.filter(s=>{const a=s.jawab[i];if(a==null)return false;return q.type==='pg'?a===q.key[0]:q.type==='pgk'?[...a].sort().join()===[...q.key].sort().join():q.opts.every((_,j)=>String(a[j])===String(q.key[j]))}).length;return`Soal ${i+1}: ${Math.round(benar/S.length*100)}% benar`});
 const d=document.createElement('dialog');d.innerHTML=`<h3>${esc(p.nama)} (${S.length} peserta)</h3>${baris.map(b=>`<p>${b}</p>`).join('')}<button>Tutup</button>`;document.body.append(d);d.showModal();d.querySelector('button').onclick=()=>d.remove()};
let saluran,tunggu;
function segarkan(){clearTimeout(tunggu);tunggu=setTimeout(function jalan(){const a=document.activeElement;
 if(document.hidden||document.querySelector('dialog[open]')||/^(INPUT|TEXTAREA|SELECT)$/.test(a?.tagName)||a?.isContentEditable){tunggu=setTimeout(jalan,2000);return}
 window.daftar?.();window.muatPerpus?.();
 if($('peran').textContent.includes('siswa')){window.muatLk?.();const t=document.querySelector('#tk');if(t&&!t.value)window.segar?.()}
 else if($('lg').style.display!=='none')window.bukaLog?.()},400)}
db.auth.onAuthStateChange((ev,s)=>setTimeout(()=>{if(!s){if(saluran)db.removeChannel(saluran);saluran=null;return}if(saluran)return;
 saluran=db.channel('zenova').on('postgres_changes',{event:'UPDATE',schema:'public',table:'sinyal'},segarkan).subscribe()},0));
})();
