(()=>{
const $=id=>document.getElementById(id);
const css=document.createElement('style');css.textContent=`
*,*::before,*::after{box-sizing:border-box}main *{min-width:0}img,video,iframe,svg{max-width:100%}
body{font-size:clamp(15px,1.5vw + 11px,17px);line-height:1.6;min-height:100dvh}
main{width:100%;max-width:760px;padding-left:max(14px,env(safe-area-inset-left))!important;padding-right:max(14px,env(safe-area-inset-right))!important}
@media(min-width:900px){main{max-width:1040px}}@media(min-width:1400px){main{max-width:1200px}}
#menu{flex-wrap:nowrap}#menu button{flex:0 0 auto;min-width:max-content;white-space:nowrap}@media(min-width:900px){#menu{flex-wrap:wrap}}
.c button,.k button,.t button{margin:4px 6px 4px 0}label{display:block}.c p,.k p,.t p{margin:.4em 0}.k table{display:block;overflow-x:auto;-webkit-overflow-scrolling:touch}
h2{font-size:1.25rem}h3{font-size:1.1rem}.tag{text-align:center;margin:0 0 6px;color:#bcd4ff;letter-spacing:.12em;font-size:.85rem;text-transform:uppercase}
.t,.k,#lg .c{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background:#ffffff14!important;box-shadow:none!important}
body.tamu::after{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(#ffffff0a 1px,transparent 1px),linear-gradient(90deg,#ffffff0a 1px,transparent 1px);background-size:44px 44px;-webkit-mask-image:radial-gradient(circle at 50% 30%,#000,transparent 75%);mask-image:radial-gradient(circle at 50% 30%,#000,transparent 75%)}
body.tamu main{display:grid;grid-template-columns:1fr;gap:14px;align-content:start}body.tamu main>#logo,body.tamu main>h1,body.tamu main>.tag,body.tamu main>#pesan{grid-column:1/-1}
@media(min-width:860px){body.tamu main{grid-template-columns:1.1fr .9fr;gap:22px;padding-top:48px!important}body.tamu #logo{width:130px!important;height:130px!important}}
#vm2 h2{margin-top:0}#vmt{white-space:pre-wrap;overflow-wrap:anywhere}
#wm{opacity:.2!important}#wm span{font-size:13px;transform:rotate(-24deg);white-space:nowrap}
body.buram #ub>:not(#wm){visibility:hidden}
@media print{body *{display:none!important}}`;document.head.append(css);
const m=document.createElement('meta');m.name='apple-mobile-web-app-capable';m.content='yes';document.head.append(m);
const tag=document.createElement('p');tag.className='tag';tag.textContent='Learning Center Community';document.querySelector('main>h1').after(tag);
const v=document.createElement('section');v.id='vm2';v.className='c';v.innerHTML='<h2>Visi dan Misi</h2><div id="vmt">Memuat…</div>';$('auth').before(v);
let sudah=false;
async function visi(){const{data,error}=await db.from('visi').select('isi').eq('id',1).maybeSingle();$('vmt').textContent=error?'Selamat datang di Zenova Learning Center.':(data?.isi||'Selamat datang di Zenova Learning Center.')}
setInterval(()=>{const tamu=!$('auth').hidden;document.body.classList.toggle('tamu',tamu);v.style.display=tamu?'':'none';if(tamu&&!sudah){sudah=true;visi()}if(!tamu)sudah=false},1000);
window.cekPeramban=()=>{const ua=navigator.userAgent,ios=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 if(/FBAN|FBAV|Instagram|Line\/|MicroMessenger|WhatsApp|TikTok|musical_ly/i.test(ua))return'Buka Zenova di Chrome atau Safari, bukan di dalam aplikasi lain.';
 if(ios&&!navigator.standalone&&!matchMedia('(display-mode: standalone)').matches)return'Di iPhone atau iPad: ketuk Bagikan, pilih Tambah ke Layar Utama, lalu buka Zenova dari ikon itu agar ujian bisa layar penuh.';return''};
})();
