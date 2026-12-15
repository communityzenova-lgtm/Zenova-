(()=>{
let jalan=0,tombol=null,waktu=0;
const asli=window.fetch.bind(window),bar=document.createElement('div');bar.id='bar';
window.fetch=async(...a)=>{jalan++;Date.now()-waktu<2000&&bar.classList.add('on');const b=Date.now()-waktu<400?tombol:null;b?.classList.add('muat');
 try{return await asli(...a)}finally{b?.classList.remove('muat');if(!--jalan)bar.classList.remove('on')}};
const css=`
:root{color-scheme:dark}
body{font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif!important;color:#eef5ff!important;background:#041230!important;min-height:100vh}
body::before{content:"";position:fixed;inset:-20%;z-index:-1;background:radial-gradient(circle at 20% 25%,#1f7bffaa,transparent 35%),radial-gradient(circle at 80% 15%,#32d4ff66,transparent 30%),radial-gradient(circle at 60% 80%,#4b4dffaa,transparent 38%),#041230;animation:awan 18s ease-in-out infinite alternate}
@keyframes awan{to{transform:translate(4%,-3%) scale(1.08)}}
main{padding:18px 14px 40px!important}
h1,h2,h3{font-family:inherit!important;color:#fff!important;letter-spacing:.02em}h1{letter-spacing:.2em!important;text-align:center}h2,h3{margin:6px 0 10px}
#logo{width:112px!important;height:112px!important;border:1px solid #fff6!important;border-radius:30px!important;box-shadow:0 12px 40px #0008}
.c,.k,.t,#auth,dialog,#fm,details{background:linear-gradient(145deg,#ffffff24,#ffffff0d)!important;border:1px solid #ffffff38!important;border-radius:22px!important;padding:16px!important;margin:12px 0!important;backdrop-filter:blur(22px) saturate(160%);-webkit-backdrop-filter:blur(22px) saturate(160%);box-shadow:inset 0 1px 0 #fff4,0 10px 30px #0005!important}
.c,.k,.t,#auth{animation:naik .4s ease-out}@keyframes naik{from{opacity:0;translate:0 14px}}
dialog{color:#fff;max-width:92%}dialog::backdrop{background:#020a1c99;backdrop-filter:blur(8px)}
input:not([type=checkbox]):not([type=radio]),select,textarea{width:100%;box-sizing:border-box;background:#ffffff17!important;color:#fff!important;border:1px solid #ffffff3d!important;border-radius:14px!important;padding:13px!important;margin:6px 0!important;font:inherit}
input:focus,select:focus,textarea:focus{outline:2px solid #5ac8ff;outline-offset:1px}::placeholder{color:#c4d6f5}option{background:#0b2250;color:#fff}
input[type=checkbox],input[type=radio]{accent-color:#3aa6ff;width:19px;height:19px;flex:none}
button{position:relative;overflow:hidden;background:linear-gradient(180deg,#4fb4ff,#1868f2)!important;color:#fff!important;border:1px solid #ffffff55!important;border-radius:15px!important;padding:11px 16px!important;margin:4px 2px;font:600 15px inherit;font-family:inherit;box-shadow:inset 0 1px 0 #fff6,0 6px 16px #0a4cd055!important}
button i.riak{position:absolute;border-radius:50%;background:#fff7;transform:scale(0);animation:riak .6s forwards;pointer-events:none}@keyframes riak{to{transform:scale(3);opacity:0}}
button.muat{pointer-events:none;color:transparent!important}button.muat::after{content:"";position:absolute;inset:0;margin:auto;width:18px;height:18px;border:2px solid #fff5;border-top-color:#fff;border-radius:50%;animation:putar .7s linear infinite}@keyframes putar{to{transform:rotate(360deg)}}
#menu{background:#0a1f4acc!important;backdrop-filter:blur(20px);border:1px solid #fff3;border-radius:20px;padding:6px!important;scrollbar-width:none}
#menu button{background:transparent!important;border:0!important;box-shadow:none!important}#menu button.on{background:#ffffff30!important;box-shadow:inset 0 1px 0 #fff5!important}
#halo{font-size:1.25rem}a,.t a{color:#8fd3ff!important}td,th{border-color:#ffffff33!important}
#ed,#ed2{border-radius:18px!important}
#bar{position:fixed;top:0;left:0;height:3px;width:0;opacity:0;background:linear-gradient(90deg,#5ac8ff,#fff);z-index:20}#bar.on{opacity:1;width:90%;transition:width 4s cubic-bezier(.1,.7,.2,1)}
#awal{position:fixed;inset:0;z-index:30;background:#041230;display:grid;place-content:center;justify-items:center;gap:18px;transition:opacity .5s}
#awal img{width:120px;height:120px;object-fit:cover;border-radius:30px}#awal div{width:30px;height:30px;border:3px solid #fff3;border-top-color:#5ac8ff;border-radius:50%;animation:putar .8s linear infinite}
body.ujian #ub{padding-bottom:110px}
body.ujian #pn{position:sticky;top:8px;z-index:4;width:100%;font-variant-numeric:tabular-nums}
body.ujian #ub>.c{font-size:1.05rem;line-height:1.7}
body.ujian label.c{align-items:center;cursor:pointer}label.c:has(input:checked){border-color:#5ac8ff!important;background:#2b8cff55!important}
body.ujian #ub:has(#pn) :is(#pv,#nx,#sl){position:fixed;bottom:calc(12px + env(safe-area-inset-bottom,0px));width:31%;margin:0;z-index:4}
body.ujian #pv{left:2%;background:#ffffff22!important}body.ujian #ub:has(#pn) #nx{left:34.5%}body.ujian #ub:has(#pn) #sl{right:2%;background:linear-gradient(180deg,#3ddc97,#10996a)!important}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
addEventListener('DOMContentLoaded',()=>{
 const s=document.createElement('style');s.textContent=css;document.body.append(s,bar);
 const awal=document.createElement('div');awal.id='awal';awal.innerHTML='<img src="logo.jpg" alt=""><div></div>';document.body.append(awal);
 setTimeout(()=>{awal.style.opacity=0;setTimeout(()=>awal.remove(),500)},900);
 const ed=document.getElementById('ed');ed?.addEventListener('load',()=>{const d=ed.contentDocument;if(!d?.body)return;const x=d.createElement('style');
  x.textContent=':root,:root:not([data-theme=light]){--bg:#0a1c42!important;--card:#17336b!important;--ink:#eef5ff!important;--line:#4a6bb0!important;--blue:#4fb4ff!important;color-scheme:dark}.q{border-radius:20px!important}button,select,input{border-radius:12px!important}';d.head.append(x)});
});
document.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;tombol=b;waktu=Date.now();const r=b.getBoundingClientRect(),i=document.createElement('i'),u=Math.max(r.width,r.height);i.className='riak';i.style.cssText=`width:${u}px;height:${u}px;left:${e.clientX-r.left-u/2}px;top:${e.clientY-r.top-u/2}px`;b.append(i);setTimeout(()=>i.remove(),600)});
})();
