(()=>{
const $=id=>document.getElementById(id),E=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),L='ABCDEFGHIJ',cln=h=>DOMPurify.sanitize(h||'');
const POS=[['Bilangan',75,655],['Pola Bilangan',180,610],['Aljabar',285,655],['Peluang',70,400],['Data',180,335],['Fungsi',290,400],['Transformasi Geometri',95,190],['Geometri dan Pengukuran',265,120]],LBL=[['Bilangan'],['Pola Bilangan'],['Aljabar'],['Peluang'],['Data'],['Fungsi'],['Transformasi','Geometri'],['Geometri dan','Pengukuran']];
const AV='<rect x="-7" y="-52" width="14" height="14" fill="#ffd6a5"/><rect x="-7" y="-52" width="14" height="5" fill="#4a2f1b"/><rect x="-4" y="-45" width="2" height="3" fill="#222"/><rect x="2" y="-45" width="2" height="3" fill="#222"/><rect x="-7" y="-38" width="14" height="17" fill="#3a7bd5"/><rect x="-12" y="-38" width="5" height="14" fill="#ffd6a5"/><rect x="7" y="-38" width="5" height="14" fill="#ffd6a5"/><rect x="-7" y="-21" width="6" height="16" fill="#2b2d6e"/><rect x="1" y="-21" width="6" height="16" fill="#2b2d6e"/>';
const SK={
putra:'<rect x="-7" y="-52" width="14" height="14" fill="#ffd6a5"/><rect x="-8" y="-53" width="16" height="6" fill="#2b1b12"/><rect x="-4" y="-45" width="2" height="3" fill="#222"/><rect x="2" y="-45" width="2" height="3" fill="#222"/><rect x="-7" y="-38" width="14" height="17" fill="#fff" stroke="#cfd8e3" stroke-width=".6"/><rect x="-1.5" y="-38" width="3" height="10" fill="#1d3a8a"/><rect x="-12" y="-38" width="5" height="8" fill="#fff" stroke="#cfd8e3" stroke-width=".6"/><rect x="7" y="-38" width="5" height="8" fill="#fff" stroke="#cfd8e3" stroke-width=".6"/><rect x="-12" y="-30" width="5" height="6" fill="#ffd6a5"/><rect x="7" y="-30" width="5" height="6" fill="#ffd6a5"/><rect x="-7" y="-21" width="6.5" height="15" fill="#1d3a8a"/><rect x=".5" y="-21" width="6.5" height="15" fill="#1d3a8a"/><rect x="-7" y="-6" width="6.5" height="3" fill="#222"/><rect x=".5" y="-6" width="6.5" height="3" fill="#222"/>',
putri:'<rect x="-9" y="-53" width="18" height="22" fill="#2b1b12"/><rect x="-7" y="-52" width="14" height="14" fill="#ffd6a5"/><rect x="-7" y="-52" width="14" height="4" fill="#2b1b12"/><rect x="-4" y="-45" width="2" height="3" fill="#222"/><rect x="2" y="-45" width="2" height="3" fill="#222"/><rect x="-7" y="-38" width="14" height="17" fill="#fff" stroke="#cfd8e3" stroke-width=".6"/><rect x="-3" y="-38" width="6" height="3" fill="#1d3a8a"/><rect x="-12" y="-38" width="5" height="8" fill="#fff" stroke="#cfd8e3" stroke-width=".6"/><rect x="7" y="-38" width="5" height="8" fill="#fff" stroke="#cfd8e3" stroke-width=".6"/><rect x="-12" y="-30" width="5" height="6" fill="#ffd6a5"/><rect x="7" y="-30" width="5" height="6" fill="#ffd6a5"/><rect x="-8" y="-21" width="16" height="9" fill="#1d3a8a"/><rect x="-6" y="-12" width="5" height="5" fill="#ffd6a5"/><rect x="1" y="-12" width="5" height="5" fill="#ffd6a5"/><rect x="-6" y="-7" width="5" height="4" fill="#fff"/><rect x="1" y="-7" width="5" height="4" fill="#fff"/><rect x="-6" y="-3" width="5" height="2" fill="#222"/><rect x="1" y="-3" width="5" height="2" fill="#222"/>',
hijab:'<rect x="-9" y="-54" width="18" height="19" fill="#f4f4f4" stroke="#cfd8e3" stroke-width=".6"/><rect x="-6" y="-51" width="12" height="10" fill="#ffd6a5"/><rect x="-4" y="-47" width="2" height="3" fill="#222"/><rect x="2" y="-47" width="2" height="3" fill="#222"/><rect x="-7" y="-38" width="14" height="17" fill="#fff" stroke="#cfd8e3" stroke-width=".6"/><rect x="-3" y="-38" width="6" height="3" fill="#1d3a8a"/><rect x="-12" y="-38" width="5" height="14" fill="#fff" stroke="#cfd8e3" stroke-width=".6"/><rect x="7" y="-38" width="5" height="14" fill="#fff" stroke="#cfd8e3" stroke-width=".6"/><rect x="-12" y="-24" width="5" height="3" fill="#ffd6a5"/><rect x="7" y="-24" width="5" height="3" fill="#ffd6a5"/><rect x="-8" y="-21" width="16" height="16" fill="#1d3a8a"/><rect x="-7" y="-5" width="6" height="3" fill="#222"/><rect x="1" y="-5" width="6" height="3" fill="#222"/>'};
const AVs=()=>SK[localStorage.zav]||SK.putra;
let FT,gm,best={},cur=+localStorage.zpos||0,uid,nm='',mute=localStorage.zmute==='1',ac,tm;
const guru=()=>$('peran').textContent.includes('admin');
const buka=i=>i===0||guru()||best[POS[i-1][0]]?.bintang===3;
const css=document.createElement('style');css.textContent=`
#gm{position:fixed;inset:0;z-index:90;background:#2a8fd6;color:#fff;font-family:system-ui,sans-serif;overflow:hidden;-webkit-user-select:none;user-select:none}
#gm button{width:auto!important;min-height:40px!important;padding:6px 14px!important;margin:0!important;border-radius:14px!important;font-size:.95rem!important}
#gmap{position:absolute;inset:0;padding-top:56px}#gmap svg{width:100%;height:100%;display:block}
#ghd{position:absolute;top:0;left:0;right:0;height:56px;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;background:linear-gradient(#0b2a5acc,#0b2a5a00)}
.glogo{display:flex;align-items:center;gap:8px;font-weight:800;font-size:clamp(.9rem,3.6vw,1.2rem)}.glogo img{height:40px;width:auto}.gbt{display:flex;gap:6px}
#gcl{position:absolute;inset:0;z-index:7;pointer-events:none}#gcl i{position:absolute;top:0;bottom:0;width:56%;transition:transform 1.8s cubic-bezier(.6,0,.3,1);filter:drop-shadow(0 0 28px #8ac)}
#gcl .cl{left:0;background:radial-gradient(circle at 100% 12%,#fff 0 11%,#fff0 11.5%),radial-gradient(circle at 100% 38%,#fff 0 13%,#fff0 13.5%),radial-gradient(circle at 100% 64%,#fff 0 12%,#fff0 12.5%),radial-gradient(circle at 100% 90%,#fff 0 13%,#fff0 13.5%),linear-gradient(90deg,#fff 0 80%,#fff0)}
#gcl .cr{right:0;background:radial-gradient(circle at 0 25%,#fff 0 12%,#fff0 12.5%),radial-gradient(circle at 0 52%,#fff 0 13%,#fff0 13.5%),radial-gradient(circle at 0 78%,#fff 0 12%,#fff0 12.5%),linear-gradient(270deg,#fff 0 80%,#fff0)}
#gcl.buka .cl{transform:translateX(-108%)}#gcl.buka .cr{transform:translateX(108%)}
#gl{position:absolute;inset:0;z-index:9;display:grid;place-content:center;justify-items:center;gap:14px;background:radial-gradient(circle at 50% 35%,#3a9be0,#0b2a5a);transition:opacity .5s}#gl.off{opacity:0;pointer-events:none}
#gl img{width:min(150px,40vw);height:auto;animation:gb .8s ease-in-out infinite alternate}@keyframes gb{to{transform:translateY(-12px)}}
.gbar{display:block;width:150px;height:6px;border-radius:6px;background:#fff3;overflow:hidden;position:relative}.gbar::after{content:"";position:absolute;inset:0;width:45%;background:linear-gradient(90deg,#ffd54a,#ff7a00);animation:gs 1s ease-in-out infinite}@keyframes gs{from{transform:translateX(-100%)}to{transform:translateX(230%)}}
.nd{cursor:pointer}.nd text{pointer-events:none}
#gq{position:absolute;inset:0;z-index:6;overflow:auto;padding:64px 12px 16px;background:linear-gradient(#2a8fd6,#0b2a5a)}.gqi{max-width:640px;margin:0 auto;display:grid;gap:10px}
.gh{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:700}.tb{height:10px;border-radius:8px;background:#fff3;overflow:hidden}.tb i{display:block;height:100%;width:100%;background:#3ddc97}.tb i.lo{background:#ff6b6b}
.gqt{font-size:clamp(1rem,2.6vw,1.25rem);background:#ffffff1f;border-radius:18px;padding:14px;max-height:34vh;overflow:auto;line-height:1.5}.gqt img,.pr img{max-width:100%}
.blk{position:relative}.gav{position:absolute;left:6px;top:0;width:46px;height:64px}
.bk{display:flex;gap:10px;align-items:center;margin:8px 0 8px 62px;padding:12px 14px;border-radius:14px;background:linear-gradient(#ffd27a,#ff9f1a);color:#3a2100;font-weight:600;box-shadow:0 6px 0 #c76a00;cursor:pointer}.bk.on{outline:3px solid #fff}.bk.ok{background:linear-gradient(#7bf0b0,#1fbf73);box-shadow:0 6px 0 #0d7a47}.bk.no{background:linear-gradient(#ff9a9a,#e04646);box-shadow:0 6px 0 #922}
.gnv{display:flex;gap:10px;justify-content:center}.gnv button{min-width:64px}
.pr{display:flex;gap:10px;align-items:center;margin:8px 0;padding:10px 12px;border-radius:14px;background:#ffffff22}.pr.ok{background:#1fbf7388}.pr.no{background:#e0464688}.pr.on{outline:3px solid #ffd54a}
.ci{width:46px;height:46px;border-radius:50%;border:3px dashed #fff;display:grid;place-items:center;flex:none;cursor:pointer}.ci.s{border-color:#ffd54a}.ci.ok{border:3px solid #3ddc97}
.mb{display:inline-block;width:38px;height:38px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff,var(--c) 45%,#222 150%);cursor:pointer}.mb.s{box-shadow:0 0 0 4px #ffd54a}.mb.ph{opacity:.15;cursor:default}.m0{--c:#ff5a5a}.m1{--c:#4aa8ff}.m2{--c:#ffd54a}.m3{--c:#3ddc97}
.tray{display:flex;gap:16px;justify-content:center;padding:12px;border-radius:18px;background:#0b2a5a88;min-height:62px}
.sp{margin-left:auto;min-width:74px;text-align:center;border:3px dashed #fff8;border-radius:10px;padding:6px;font-weight:800;opacity:.5}.sp.f{opacity:1;border-style:solid;transform:rotate(-8deg)}.sp.c0{color:#3ddc97;border-color:#3ddc97}.sp.c1{color:#ff8a8a;border-color:#ff8a8a}.sp.n{animation:sti .3s}@keyframes sti{from{transform:scale(2.4) rotate(-20deg);opacity:0}}
.stp{display:flex;gap:10px;justify-content:center}.stp button{min-width:120px}
.gres{text-align:center;display:grid;gap:10px;justify-items:center}.gmk{width:min(150px,40vw);height:auto}.gst{font-size:3rem;letter-spacing:6px;color:#ffffff55}.gst .f{color:#ffd54a;animation:sti .5s}
.gmd{position:absolute;inset:0;z-index:20;display:grid;place-items:center;background:#000a;padding:12px}.gcard{background:#0b2a5a;border-radius:20px;padding:16px;width:min(560px,100%);max-height:86vh;overflow:auto;display:grid;gap:10px}.gcard table{width:100%;border-collapse:collapse;font-size:.88rem}.gcard td,.gcard th{padding:6px;border-bottom:1px solid #fff3;text-align:left}
.gcard select{width:100%;padding:10px;border-radius:12px}.gts{position:absolute;left:50%;bottom:20px;transform:translateX(-50%);z-index:30;background:#000c;padding:10px 16px;border-radius:14px;max-width:90vw}
@media(prefers-reduced-motion:reduce){#gl img,.gbar::after{animation:none}#gcl i{transition-duration:.01s}}`;document.head.append(css);
const css2=document.createElement('style');css2.textContent=`#ghd{z-index:8}#gq{z-index:6;padding-bottom:104px}#gft{position:absolute;left:0;right:0;bottom:0;height:92px;z-index:7;display:flex;align-items:center;gap:10px;padding:6px 12px;background:linear-gradient(#0b2a5a00,#0b2a5aee)}#gcl{z-index:40}#gl{z-index:45}.gmd{z-index:20}.gts{z-index:50}
#gmap{padding-bottom:92px}#gmc{height:80px;width:auto;cursor:pointer;filter:drop-shadow(0 4px 8px #0006)}#gmc.hi{animation:gb .45s 3}
#gmb{flex:1;position:relative;background:#fff;color:#0b2a5a;border-radius:16px;padding:8px 12px;font-weight:700;font-size:clamp(.85rem,2.6vw,1.05rem);line-height:1.3}#gmb::before{content:"";position:absolute;left:-8px;top:50%;margin-top:-8px;border:8px solid transparent;border-left:0;border-right-color:#fff}
#ghd button{height:40px!important;min-height:40px!important;max-height:40px!important;flex:none!important;padding:0 12px!important;white-space:nowrap;line-height:1!important}.glogo{min-width:0}.glogo span{white-space:nowrap}

#gm button{margin:0!important}.gqi{max-width:760px}#ga{display:grid;gap:16px}.gnv,.stp{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;margin-top:6px}.gnv button,.stp button{min-width:96px}
.gqt{font-size:clamp(1.2rem,3.4vw,1.55rem)}.bk,.pr{font-size:clamp(1.1rem,3vw,1.35rem)}.sp{font-size:1.05rem}.gh{font-size:clamp(.9rem,2.8vw,1.05rem)}
.gin{margin:0;font-size:1.2rem;font-weight:700;background:#ffffff1f;border-radius:12px;padding:10px;text-align:center}.gwarn{color:#ffd54a;font-weight:700;margin:0}
.shake{animation:sh .4s}@keyframes sh{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
.gpp{position:fixed;left:50%;top:36%;transform:translateX(-50%);font-size:2.2rem;font-weight:900;color:#ffd54a;text-shadow:0 3px 0 #0b2a5a;z-index:25;animation:gu .9s ease-out forwards;pointer-events:none}@keyframes gu{to{transform:translate(-50%,-70px);opacity:0}}
.bk.ok,.pr.ok{animation:pp .45s}@keyframes pp{50%{transform:scale(1.05)}}
.kf{position:fixed;top:-14px;width:10px;height:14px;z-index:25;pointer-events:none;animation:kj linear forwards}@keyframes kj{to{transform:translateY(108vh) rotate(720deg)}}
.gcard th{white-space:nowrap}#gm .gav3{display:flex;gap:10px;justify-content:center}#gm .gav3 button{display:grid;justify-items:center;gap:4px;height:auto!important;min-height:0!important;padding:10px!important;max-height:none!important}#gm .gav3 .sel{outline:3px solid #ffd54a}`;document.head.append(css2);
const css3=document.createElement('style');css3.textContent=`
#gm{background:linear-gradient(#7fe0f5,#2a8fd6 60%,#1b5fa8)}
#gmap{position:absolute;inset:0;padding:0}#gmap>svg{position:absolute;inset:0;width:100%;height:100%}
#ghd{top:8px;left:8px;right:8px;height:auto;padding:8px 10px;border-radius:22px;background:linear-gradient(135deg,#0b2a5aee,#15478ccc);box-shadow:0 8px 24px #0b2a5a66,inset 0 1px 0 #ffffff30;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid #ffffff26}
.glogo{gap:10px;min-width:0;flex:1}
.glogo img{height:44px;width:auto;border-radius:12px;background:#ffffff1a;padding:2px;box-shadow:0 0 0 2px #ffd54a55}
.glogo span{display:block;font-family:"Trebuchet MS",system-ui,sans-serif;font-weight:900;letter-spacing:.3px;line-height:1.05;font-size:clamp(.82rem,3.2vw,1.2rem);background:linear-gradient(90deg,#fff,#ffd54a);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;white-space:normal}
.gbt{gap:6px;flex:none}
#ghd .gbt button{width:auto!important;height:40px!important;min-height:40px!important;border-radius:999px!important;border:1px solid #ffffff40!important;background:linear-gradient(#ffffff2e,#ffffff10)!important;color:#fff!important;box-shadow:inset 0 1px 0 #ffffff55!important;font-size:1rem!important;padding:0 12px!important}
#ghd .gbt button#gb-x{background:linear-gradient(#ff7a7a,#d93a3a)!important;border-color:#ffffff66!important;font-weight:800;box-shadow:0 4px 0 #8a1f1f!important}
#gft{height:auto;padding:8px 12px 12px;background:none;align-items:flex-end}
#gmc{height:112px;width:auto;flex:none;cursor:pointer;animation:gfl 2.6s ease-in-out infinite;filter:drop-shadow(0 0 14px #ffd54acc) drop-shadow(0 8px 10px #0008)}
@keyframes gfl{50%{transform:translateY(-8px) rotate(-2deg)}}
#gmb{margin-bottom:26px;border-radius:20px;padding:12px 16px;background:linear-gradient(#ffffff,#eef6ff);box-shadow:0 8px 0 #9bb8d8,0 12px 24px #0b2a5a55;font-size:clamp(.9rem,2.8vw,1.1rem);color:#0b2a5a;border:3px solid #ffd54a}
#gmb::before{left:-14px;top:auto;bottom:18px;margin:0;border-width:10px;border-right-color:#ffd54a}
#gmb::after{content:"";position:absolute;left:-10px;bottom:20px;border:8px solid transparent;border-left:0;border-right-color:#fff}
#gmc.hi{animation:gfl 2.6s ease-in-out infinite,gb .4s 3}
.nd circle{transition:transform .2s}.nd:hover circle{transform-origin:center}
@media(max-width:520px){#gmc{height:92px}.glogo img{height:36px}#ghd .gbt button{padding:0 9px!important;font-size:.9rem!important}}
`;document.head.append(css3);
const css4=document.createElement('style');css4.textContent=`
#gmap{bottom:150px;inset:0 0 150px 0}#gmap>svg{position:absolute;inset:0;height:100%}
#gq{bottom:150px}
#gft{height:150px;padding:0 12px 10px;background:linear-gradient(#0b2a5a00,#0b2a5acc 55%,#0b2a5af2);align-items:flex-end;gap:12px}
#gmc{height:120px;margin-bottom:-4px}
#gmb{margin-bottom:34px;max-width:calc(100% - 150px)}
#gmc.senang{animation:gmJump .7s ease-out 2,gmGlow 1.2s ease-in-out infinite}
#gmc.sedih{animation:gmDroop 1.4s ease-in-out 1;filter:grayscale(.35) drop-shadow(0 8px 10px #0008)}
#gmc.semangat{animation:gfl 2.6s ease-in-out infinite}
@keyframes gmJump{30%{transform:translateY(-30px) scale(1.08)}60%{transform:translateY(0) scale(.96)}100%{transform:none}}
@keyframes gmGlow{50%{filter:drop-shadow(0 0 26px #ffe066) drop-shadow(0 0 8px #fff) drop-shadow(0 8px 10px #0008)}}
@keyframes gmDroop{40%{transform:translateY(8px) rotate(8deg)}70%{transform:translateY(4px) rotate(-4deg)}}
#gmc.hi{animation:gb .35s 2}
.gbar{background:#ffffff33}
@media(max-width:520px){#gft{height:132px}#gmc{height:98px}#gmap,#gq{bottom:132px}#gmb{margin-bottom:22px}}
`;document.head.append(css4);
const css5=document.createElement('style');css5.textContent=`
#ghd{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;top:8px;left:8px;right:8px;height:auto;padding:8px 10px;border-radius:22px;background:linear-gradient(135deg,#0b2a5af2,#15478ccc);box-shadow:0 8px 24px #0b2a5a66,inset 0 1px 0 #ffffff30;border:1px solid #ffffff26;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.glogo{flex:1 1 auto;min-width:0;display:flex;align-items:center;gap:8px}
.glogo img{width:36px;height:36px;flex:none;object-fit:contain;border-radius:50%;background:#ffffff1f;padding:2px;box-shadow:0 0 0 2px #ffd54a66}
.glogo span{display:block;white-space:nowrap;font-family:"Trebuchet MS",system-ui,sans-serif;font-weight:900;font-size:clamp(.78rem,3.2vw,1.05rem);line-height:1.08;letter-spacing:.2px;background:linear-gradient(90deg,#fff,#ffe27a);-webkit-background-clip:text;background-clip:text;color:transparent}
.gbt{flex:none;display:flex;flex-wrap:nowrap;gap:5px;align-items:center}
#ghd .gbt button{width:auto!important;min-width:0!important;height:34px!important;min-height:34px!important;max-height:34px!important;padding:0 9px!important;margin:0!important;border-radius:999px!important;border:1px solid #ffffff3d!important;background:linear-gradient(#ffffff2e,#ffffff12)!important;color:#fff!important;font-size:.95rem!important;line-height:1!important;box-shadow:inset 0 1px 0 #ffffff55!important;display:inline-flex;align-items:center;justify-content:center;gap:4px}
#ghd .gbt button#gb-x{background:linear-gradient(#ff7b7b,#d93a3a)!important;border-color:#ffffff66!important;box-shadow:0 3px 0 #8a1f1f!important;font-weight:800}
.klt{font-style:normal;font-size:.85rem}
@media(max-width:519px){.klt{display:none}}
#gft{height:112px;padding:0 10px 8px;background:none;align-items:flex-end;gap:8px;pointer-events:none}
#gft>*{pointer-events:auto}
#gmc{height:92px;width:auto;margin:0;flex:none}
#gmb{flex:0 1 auto;margin:0 0 12px;max-width:min(64vw,320px);padding:8px 12px;border-radius:16px;font-size:clamp(.78rem,2.7vw,.95rem);line-height:1.3;background:rgba(255,255,255,.93);border:2px solid #ffd54a;box-shadow:0 6px 16px #0b2a5a33;color:#0b2a5a}
#gmap{inset:0 0 112px 0}
#gq{bottom:112px}
@media(max-width:520px){#gft{height:104px}#gmc{height:80px}#gmap{inset:0 0 104px 0}#gq{bottom:104px}#gmb{margin-bottom:10px}}
`;document.head.append(css5);
const css6=document.createElement('style');css6.textContent=`
#ghd{flex-wrap:nowrap;gap:8px;height:auto;padding:6px 8px;top:8px;border-radius:999px;align-items:center}
.glogo{gap:7px}
.glogo img{width:30px;height:30px;border-radius:50%}
.glogo span{white-space:nowrap;font-size:clamp(.72rem,3vw,.95rem);line-height:1.1;letter-spacing:.3px;font-weight:900}
.gbt{gap:4px}
#ghd .gbt button{height:30px!important;min-height:30px!important;max-height:30px!important;min-width:30px!important;padding:0 7px!important;font-size:.85rem!important}
#gft{position:absolute;left:0;right:0;bottom:0;height:108px;display:flex;align-items:flex-end;gap:10px;padding:0 10px 8px;background:none;pointer-events:none;z-index:7}
#gft>*{pointer-events:auto}
#gmc{height:88px;width:auto;flex:none;margin:0 0 0 2px;filter:drop-shadow(0 0 10px #ffd54a88) drop-shadow(0 6px 8px #0b2a5a66)}
#gmb{flex:1 1 auto;min-width:0;max-width:none;margin:0 0 18px;padding:0;background:none;border:none;box-shadow:none;border-radius:0;color:#fff;font-size:clamp(.82rem,3vw,1rem);font-weight:800;line-height:1.3;text-shadow:0 2px 0 #0b2a5a,0 0 14px #0b2a5ab3;opacity:0;transition:opacity .45s ease;pointer-events:none}
#gmb.on{opacity:1}
#gmb::before,#gmb::after{display:none}
#gb-x{flex:none;margin:0 0 18px auto!important;height:40px!important;min-height:40px!important;padding:0 14px!important;font-size:.95rem!important;border-radius:999px!important;white-space:nowrap}
#gmap{inset:0 0 108px 0}
#gq{bottom:0;padding-bottom:20px}
#gq #gft{position:relative!important;left:auto;right:auto;bottom:auto;height:auto;padding:14px 6px 0;align-items:flex-end;pointer-events:auto}
#gq #gmb{margin-bottom:12px}
#gq #gb-x{margin:0 0 12px auto!important}
.gexp{margin:10px 0 0;padding:10px 14px;border-radius:14px;background:#0b2a5a99;color:#fff;font-size:.95rem;line-height:1.45;border-left:4px solid #ffd54a}
@media(max-width:520px){#gft{height:100px}#gmc{height:76px}#gmap{inset:0 0 100px 0}#gb-x{padding:0 10px!important;font-size:.85rem!important}}


`;document.head.append(css6);
const css7=document.createElement('style');css7.textContent=`
#ep>.c{display:block!important}
#ep>.c .eh{position:sticky;top:-16px;z-index:6;margin:-16px 0 12px;padding:16px 0 10px;display:flex;align-items:center;justify-content:space-between;gap:10px;background:#07172d;border-bottom:1px solid #ffffff1f}
#ep>.c .eh h3{margin:0;font-size:1.1rem}
#ep>.c #et{position:static!important;order:0;align-self:auto;width:auto!important;min-width:0!important;margin:0;padding:8px 16px;border-radius:999px;box-shadow:0 3px 0 #0b3d8a}
#ep>.c #es{position:sticky;bottom:0;z-index:5;margin:12px 0 0;box-shadow:0 -12px 18px #07172d}
#gq{padding-top:72px}
#gb-x{background:linear-gradient(#ff7b7b,#d93a3a)!important;border:1px solid #ffffff66!important;box-shadow:0 4px 0 #8a1f1f!important;color:#fff!important;font-weight:800}
.klt{display:inline!important}
#wb b{order:-1;flex:1 1 100%;font-size:.98rem;line-height:1.3;padding:2px 2px 0;word-break:break-word}
`;document.head.append(css7);
const css8=document.createElement('style');css8.textContent=`
#gft.mapmode{display:none!important}
#gm:has(#gft.mapmode) #gmap{inset:0!important}
#ghd #gb-x{height:30px!important;min-height:30px!important;max-height:30px!important;padding:0 10px!important;margin:0!important;font-size:.8rem!important;border-radius:999px!important;white-space:nowrap}
.klt{display:inline!important}
@media(max-width:380px){#gb-x .klt{display:none!important}}
#gq{padding-top:72px}
#ep>.c .eh{position:static;top:auto;margin:0 0 12px;padding:0 0 10px;background:none;border-bottom:1px solid #ffffff1f}
#ep>.c #es{position:static;bottom:auto;box-shadow:none;margin:12px 0 0}
.ak{justify-items:start}
.bd{position:static!important;order:-1;justify-self:start;margin-bottom:4px}
.ak b{padding-right:0!important}
#pp .c,#dp .c{border-radius:18px;padding:16px;margin:12px 0;box-shadow:0 10px 28px #00000040;overflow-wrap:anywhere}
#pp button,#dp button{max-width:100%}
#dp .c p{margin:6px 0;line-height:1.5}
#zdiag{margin:8px 0;padding:10px 14px;border-radius:14px;background:#ffffff14;color:#fff;font-size:.9rem}
#zdiag summary{cursor:pointer;font-weight:700}
#zdiag ul{margin:8px 0 0;padding-left:18px;max-height:220px;overflow:auto}
`;document.head.append(css8);
const css9=document.createElement('style');css9.textContent=`
#gft.mapmode #gmc,#gft.mapmode #gmb{display:none!important}
#gft.mapmode{padding-bottom:14px;justify-content:flex-end}
`;document.head.append(css9);
const css10=document.createElement('style');css10.textContent=`
#dash,#bank,#pp,#dp{max-width:780px;margin-left:auto;margin-right:auto}
#dash{padding-bottom:24px}
#keluar{display:block;width:100%;max-width:780px;margin:28px auto 16px;padding:14px;font-size:1rem;border-radius:16px;background:linear-gradient(#5b7fb8,#2e4f86)!important;box-shadow:0 6px 0 #1b3360!important}
`;document.head.append(css10);




const A=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}return ac};
const mst=c=>{if(!c._m){const m=c.createGain(),k=c.createDynamicsCompressor();m.gain.value=2.4;m.connect(k);k.connect(c.destination);c._m=m}return c._m};
const tn=(f,d=.15,t='sine',v=.25,w=0,f2)=>{if(mute)return;const c=A();if(!c)return;const o=c.createOscillator(),g=c.createGain(),s=c.currentTime+w;o.type=t;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v*1.5,s+.01);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(mst(c));o.start(s);o.stop(s+d+.02)};
const S={klik:()=>tn(660,.07,'triangle',.22),awan:()=>{tn(180,1.4,'sawtooth',.08,0,420);tn(240,1.4,'sine',.12,.1,520)},lompat:()=>tn(380,.14,'square',.12,0,720),benar:()=>[523,659,784,1047].forEach((f,i)=>tn(f,.16,'triangle',.3,i*.08)),salah:()=>tn(300,.3,'sine',.28,0,190),warn:()=>tn(1000,.08,'square',.15),habis:()=>[500,400,300].forEach((f,i)=>tn(f,.22,'sawtooth',.2,i*.14)),bintang:i=>[0,1,2].forEach(k=>tn(784+i*220+k*4,.3,'triangle',.3,k?.05:0)),menang:()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>tn(f,.22,'triangle',.3,i*.12)),stamp:()=>{tn(140,.12,'square',.3,0,90);tn(520,.1,'triangle',.2,.05)}};
const ts=m=>{if(!gm)return;const d=document.createElement('div');d.className='gts';d.textContent=m;gm.append(d);setTimeout(()=>d.remove(),3400)};
const pil=a=>a[Math.floor(Math.random()*a.length)],TIPS=['Selesaikan satu pos dengan ★★★ untuk membuka pos berikutnya!','Semakin cepat menjawab, semakin besar poin kecepatannya.','Jawab beruntun untuk membuat combo 🔥!','Ketuk aku kapan saja kalau butuh petunjuk.'];let bt;
const bicara=(t,ms=4500)=>{const b=$('gmb'),m=$('gmc');if(!b)return;b.textContent=t;m.classList.remove('hi','senang','sedih','semangat');void m.offsetWidth;m.classList.add(/Jangan|Tidak apa|Hampir|habis|Butuh|Ayo coba|Ulangi/.test(t)?'sedih':/Hebat|Mantap|Keren|Sempurna|Bagus|Combo|Luar biasa|Pos berikutnya|Tinggal|Keren|🎉|⭐|🌟/.test(t)?'senang':'semangat');b.classList.add('on');clearTimeout(bt);bt=setTimeout(()=>{$('gmb')?.classList.remove('on')},ms)};
const konfeti=el=>{for(let k=0;k<44;k++){const c=document.createElement('i');c.className='kf';c.style.cssText=`left:${Math.random()*100}%;background:hsl(${Math.random()*360} 90% 60%);animation-delay:${Math.random()*.8}s;animation-duration:${1.8+Math.random()*1.4}s`;el.append(c)}setTimeout(()=>el.querySelectorAll('.kf').forEach(x=>x.remove()),4200)};
const tex=r=>{if(window.katex)r.querySelectorAll('.tex').forEach(e=>{try{katex.render(e.dataset.tex||'',e,{throwOnError:false,displayMode:e.dataset.mode==='d'})}catch(x){}})};

async function muat(){try{const{data:{user}}=await db.auth.getUser();uid=user?.id;nm=(user?.email||'').split('@')[0];const p=await db.from('profiles').select('nama').eq('id',uid).maybeSingle();if(p.data?.nama)nm=p.data.nama}catch(e){}
 try{const r=await db.from('game_hasil').select('*').eq('uid',uid);best={};(r.data||[]).forEach(x=>best[x.pos]=x)}catch(e){}}

window.bukaGame=async()=>{if($('gm'))return;A();S.klik();try{document.documentElement.requestFullscreen?.()}catch(e){}
 gm=document.createElement('div');gm.id='gm';
 gm.innerHTML=`<div id="gmap"></div><div id="ghd"><div class="glogo"><img src="maskot.png" alt=""><span>Zenova Game Mode</span></div><div class="gbt"><button id="gb-av" aria-label="Pilih avatar">👤</button><button id="gb-lb" aria-label="Leaderboard">🏆</button>${guru()?'<button id="gb-gr" aria-label="Dasbor guru">📊</button>':''}<button id="gb-mu" aria-label="Suara">${mute?'🔇':'🔊'}</button><button id="gb-x" aria-label="Keluar dari Game Mode" title="Keluar"><b>✕</b><i class="klt"> Keluar</i></button></div></div><div id="gft"><img id="gmc" src="maskot.png" alt="Maskot Zenova"><div id="gmb"></div></div><div id="gcl"><i class="cl"></i><i class="cr"></i></div><div id="gl"><img src="maskot.png" alt=""><b>Zenova Game Mode</b><span class="gbar"></span></div>`;
 document.body.append(gm);
 FT=$('gft');gm.querySelector('.gbt').append($('gb-x'));$('gb-x').onclick=keluar;$('gmc').onclick=()=>{S.klik();bicara(pil(TIPS))};$('gb-av').onclick=()=>{S.klik();pilihAvatar()};$('gb-lb').onclick=()=>{S.klik();papan()};if($('gb-gr'))$('gb-gr').onclick=()=>{S.klik();dasbor()};
 $('gb-mu').onclick=e=>{mute=!mute;localStorage.zmute=mute?'1':'0';e.currentTarget.textContent=mute?'🔇':'🔊';S.klik()};
 await Promise.all([muat(),new Promise(r=>setTimeout(r,1600))]);if(!gm)return;
 peta();$('gl').classList.add('off');setTimeout(()=>{if(!gm)return;S.awan();$('gcl').classList.add('buka');if(!localStorage.zav)setTimeout(pilihAvatar,1800);setTimeout(()=>$('gcl')?.remove(),2000)},350)};

function pilihAvatar(){if(!gm)return;const d=mdl(`<h2 style="margin:0">Pilih Avatar</h2><div class="gav3">${[['putra','Putra'],['putri','Putri'],['hijab','Putri berhijab']].map(([k,n])=>`<button data-a="${k}" class="${(localStorage.zav||'putra')===k?'sel':''}"><svg viewBox="-14 -56 28 56" width="60" height="110">${SK[k]}</svg><span>${n}</span></button>`).join('')}</div><p style="margin:0;opacity:.85">Seragam SMP: putih dan biru tua.</p>`);
 d.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{localStorage.zav=b.dataset.a;S.bintang(0);d.remove();peta();bicara('Keren! Avatarmu sudah siap. Ayo berpetualang!',4000)})}
function keluar(){if(keluar.busy)return;keluar.busy=1;S.klik();clearInterval(tm);const g0=gm;gm=null;g0?.remove();try{if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{})}catch(e){}setTimeout(()=>{keluar.busy=0},800);[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Beranda')?.click()}

function peta(){if(FT&&gm){gm.append(FT);FT.classList.add('mapmode');FT.style.display='none'}const b=i=>best[POS[i][0]]?.bintang||0,cl=i=>i<3?'#3a7bd5':i<6?'#e8833a':'#c04ad8',T='paint-order="stroke" stroke="#0b2a5a" stroke-width="3" stroke-linejoin="round"';
 let s=`<svg viewBox="0 0 360 760" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8be6f7"/><stop offset="1" stop-color="#2a8fd6"/></linearGradient></defs><rect width="360" height="760" fill="url(#sea)"/>
<text x="20" y="76" font-size="30" opacity=".85">☁️</text><text x="300" y="52" font-size="26" opacity=".7">☁️</text><text x="30" y="530" font-size="24">⛵</text><text x="322" y="572" font-size="22">🐬</text>
<ellipse cx="180" cy="654" rx="168" ry="80" fill="#f3d9a0"/><ellipse cx="180" cy="647" rx="154" ry="68" fill="#8fd16a"/>
<ellipse cx="180" cy="387" rx="172" ry="102" fill="#f3d9a0"/><ellipse cx="180" cy="380" rx="158" ry="90" fill="#4fbf7f"/>
<ellipse cx="185" cy="172" rx="176" ry="112" fill="#f3d9a0"/><ellipse cx="185" cy="165" rx="162" ry="100" fill="#2ec4b6"/>
<text x="62" y="312" font-size="20">🌳</text><text x="300" y="312" font-size="20">🌳</text><text x="22" y="632" font-size="20">🌳</text><text x="326" y="628" font-size="22">🌴</text><text x="18" y="258" font-size="24">🌴</text><text x="314" y="236" font-size="24">🌴</text><text x="188" y="238" font-size="18">🌺</text>
<polyline points="${POS.map(p=>p[1]+','+p[2]).join(' ')}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="1 9" stroke-linecap="round"/>`;
 POS.forEach((p,i)=>{const st=b(i),x=p[1],y=p[2];s+=`<g class="nd" data-i="${i}"><circle cx="${x}" cy="${y}" r="26" fill="#fff" opacity=".35"/><circle cx="${x}" cy="${y}" r="20" fill="${buka(i)?cl(i):'#6b7a90'}" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">${buka(i)?i+1:'🔒'}</text><text x="${x}" y="${y+41}" text-anchor="middle" font-size="14" fill="#ffd54a" ${T}>${'★'.repeat(st)}<tspan fill="#fff">${'☆'.repeat(3-st)}</tspan></text><text text-anchor="middle" font-size="10" font-weight="700" fill="#fff" ${T}>${LBL[i].map((t,k)=>`<tspan x="${x}" y="${y+56+k*12}">${E(t)}</tspan>`).join('')}</text></g>`});
 s+=`<g font-weight="700" fill="#fff" text-anchor="middle"><rect x="105" y="8" width="160" height="24" rx="12" fill="#0b2a5acc"/><text x="185" y="25" font-size="12">Level 3 · Pulau Tropis</text><rect x="236" y="490" width="118" height="36" rx="12" fill="#0b2a5acc"/><text x="295" y="505" font-size="10">Level 2</text><text x="295" y="519" font-size="10">Pulau Lumayan Besar</text><rect x="8" y="716" width="104" height="36" rx="12" fill="#0b2a5acc"/><text x="60" y="731" font-size="10">Level 1</text><text x="60" y="745" font-size="10">Pulau Kecil</text></g><g id="av" transform="translate(${POS[cur][1]} ${POS[cur][2]-8})">${AVs()}</g></svg>`;
 $('gmap').innerHTML=s;$('gmap').querySelectorAll('.nd').forEach(g=>g.onclick=async()=>{const i=+g.dataset.i;if(busy)return;if(!buka(i)){S.salah();const m='Selesaikan pos '+i+' ('+POS[i-1][0]+') dengan ★★★ dulu ya!';ts(m);bicara(m,3500);return}busy=1;S.klik();await pindah(i);busy=0;sheet(i)})}
let busy=0;
const hop=(a,b)=>new Promise(r=>{S.lompat();const[x0,y0]=[POS[a][1],POS[a][2]],[x1,y1]=[POS[b][1],POS[b][2]],t0=performance.now(),av=$('av');const f=t=>{if(!av){r();return}const k=Math.min(1,(t-t0)/420);av.setAttribute('transform',`translate(${x0+(x1-x0)*k} ${y0+(y1-y0)*k-8-Math.sin(Math.PI*k)*26})`);k<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)});
async function pindah(t){while(cur!==t&&gm){const n=cur+(t>cur?1:-1);await hop(cur,n);cur=n}localStorage.zpos=cur}
function mdl(h){const d=document.createElement('div');d.className='gmd';d.innerHTML=`<div class="gcard">${h}<button class="gx">Tutup</button></div>`;gm.append(d);d.querySelector('.gx').onclick=()=>{S.klik();d.remove()};return d}
async function ambil(i){const{data,error}=await db.rpc('game_soal',{p:POS[i][0]});if(error){ts('Soal Game belum siap: '+error.message);return[]}
 return(data||[]).filter(x=>['pg','pgk','kat'].includes(x.type)&&x.opts?.length>=2).sort(()=>Math.random()-.5).slice(0,15)}
const ronde0=(i,q)=>ronde({i,q,n:0,benar:0,detik:0,sk:0,mulai:Date.now()});
async function kuis(i){const q=await ambil(i);if(!q.length){ts('Belum ada soal pada pos ini. Guru dapat menambah lewat Bank soal › Game.');return}ronde0(i,q)}
async function sheet(i){const n=POS[i][0],b=best[n],bs=b?.bintang||0,d=mdl(`<h2 style="margin:0">Pos ${i+1}: ${E(n)}</h2><div style="font-size:2.2rem;color:#ffd54a">${'★'.repeat(bs)}<span style="color:#fff6">${'☆'.repeat(3-bs)}</span></div><p style="margin:0">${b?`Terbaik: ${b.benar} benar · poin kecepatan ${b.poin}`:'Belum pernah dimainkan.'}</p><p id="gin" class="gin">Memuat soal…</p><p style="margin:0;opacity:.85">Dapatkan ★★★ untuk membuka pos berikutnya.</p><button id="gmu" disabled>▶ Mulai</button>`);
 bicara('Siap? Kita mulai di pos '+n+'!',3500);const q=await ambil(i);if(!d.isConnected)return;
 if(!q.length){$('gin').textContent='Belum ada soal pada pos ini.';return}
 const men=Math.min(40,Math.max(1,Math.ceil(q.reduce((s,x)=>s+Math.max(5,+x.waktu||60),0)/60)));
 $('gin').innerHTML=`Soal = <b>${q.length}</b> &nbsp;·&nbsp; Durasi = <b>${men} menit</b>`;const mu=$('gmu');mu.disabled=false;mu.onclick=()=>{S.klik();d.remove();ronde0(i,q)}}

function ronde(st){clearInterval(tm);if(FT)gm.append(FT);$('gq')?.remove();if(st.n>=st.q.length||Date.now()-st.mulai>=2400000)return selesai(st);
 const s=st.q[st.n],T=Math.max(5,+s.waktu||60),sisa=Math.max(0,2400-(Date.now()-st.mulai)/1000),q=document.createElement('div');q.id='gq';
 q.innerHTML=`<div class="gqi"><div class="gh"><span>Soal ${st.n+1}/${st.q.length}</span><span>⏱ <b id="tt">${T}</b> dtk</span><span>✅ <b id="gb">${st.benar}</b></span><span>🔥 <b id="stk">${st.sk||0}</b></span></div><div class="tb"><i id="tbar"></i></div><div class="gqt">${cln(s.text)}</div><div id="ga"></div></div>`;gm.append(q);
 let dn=0;const t0=Date.now(),fin=(ok,rev,habis)=>{if(dn)return;dn=1;clearInterval(tm);st.detik+=Math.min(T,(Date.now()-t0)/1000);if(ok){st.benar++;st.sk=(st.sk||0)+1}else st.sk=0;habis?S.habis():ok?S.benar():S.salah();rev?.();if($('gb'))$('gb').textContent=st.benar;if($('stk'))$('stk').textContent=st.sk;if(!ok)q.classList.add('shake');const pp=document.createElement('div');pp.className='gpp';pp.textContent=ok?(st.sk>=2?'🔥 x'+st.sk:'✔ Benar!'):'✖';q.append(pp);setTimeout(()=>pp.remove(),900);bicara(habis?'Waktu habis! Ayo lebih cepat ya.':ok?(st.sk>=3?'Combo '+st.sk+'! 🔥 Luar biasa!':pil(['Hebat! 🎉','Mantap, terus!','Keren sekali! ⭐'])):pil(['Tidak apa-apa, semangat!','Hampir benar! Perhatikan lagi ya.']),3000);if(habis)ts('Waktu habis, soal ini bernilai 0 poin.');if(s.penjelasan){const x=document.createElement('div');x.className='gexp';x.innerHTML='<b>Pembahasan:</b> '+E(s.penjelasan);q.insertBefore(x,FT&&FT.parentNode===q?FT:null)}setTimeout(()=>{st.n++;ronde(st)},s.penjelasan?4800:(habis?1500:1300))};
 s.type==='pg'?pg(s,fin):s.type==='pgk'?pgk(s,fin):pk(s,fin);tex(q);FT.classList.remove('mapmode');FT.style.display='';q.append(FT);bicara(s.type==='pg'?'Ketuk ‹ › supaya aku melompat ke jawaban, lalu tekan Jawab.':s.type==='pgk'?'Ketuk marbel, lalu ketuk lingkaran jawaban yang kamu pilih.':'Cap setiap pernyataan satu per satu: Benar atau Salah.',4500);
 let lastW=99;tm=setInterval(()=>{const l=T-(Date.now()-t0)/1000;$('tbar').style.width=Math.max(0,l/T*100)+'%';$('tt').textContent=Math.max(0,Math.ceil(l));if(l<=5){$('tbar').className='lo';const c=Math.ceil(l);if(c!==lastW&&c>0){lastW=c;S.warn();if(c===5)bicara('Cepat, waktu hampir habis! ⏰',1800)}}if(l<=0)fin(false,()=>{},true)},100)}

function pg(s,fin){const a=$('ga'),O=s.opts.slice(0,6);let k=0;
 a.innerHTML=`<div class="blk">${O.map((o,j)=>`<div class="bk" data-j="${j}"><b>${L[j]}</b><span>${cln(o)}</span></div>`).join('')}<svg class="gav" viewBox="-14 -56 28 56">${AVs()}</svg></div><div class="gnv"><button id="gp">‹</button><button id="gj">Jawab</button><button id="gn">›</button></div>`;
 const rows=[...a.querySelectorAll('.bk')],av=a.querySelector('.gav');let y0=null;
 const go=j=>{k=Math.max(0,Math.min(O.length-1,j));rows.forEach((r,n)=>r.classList.toggle('on',n===k));const y=rows[k].offsetTop+rows[k].offsetHeight/2-32;if(y0!==null&&y0!==y){S.lompat();av.animate([{transform:`translateY(${y0}px)`},{transform:`translateY(${Math.min(y0,y)-26}px)`},{transform:`translateY(${y}px)`}],{duration:320,easing:'ease-out'})}av.style.transform=`translateY(${y}px)`;y0=y};
 tex(a);go(0);rows.forEach((r,j)=>r.onclick=()=>go(j));$('gp').onclick=()=>go(k-1);$('gn').onclick=()=>go(k+1);
 $('gj').onclick=()=>{const key=+s.key[0];fin(k===key,()=>{rows[key].classList.add('ok');if(k!==key)rows[k].classList.add('no')})}}

function pgk(s,fin){const a=$('ga'),O=s.opts.slice(0,8),M=[null,null,null,null],key=new Set((s.key||[]).map(Number));let sel=null;
 const R=()=>{a.innerHTML=`<div>${O.map((o,j)=>{const m=M.indexOf(j);return`<div class="pr"><i class="ci${m>=0&&sel===m?' s':''}" data-c="${j}">${m>=0?`<u class="mb m${m}${sel===m?' s':''}"></u>`:''}</i><span>${cln(o)}</span></div>`}).join('')}</div><div class="tray" data-t>${M.map((v,m)=>v===null?`<u class="mb m${m}${sel===m?' s':''}" data-m="${m}"></u>`:'<u class="mb ph"></u>').join('')}</div><div class="gnv"><button id="gj">Jawab</button></div>`;tex(a);
  a.querySelectorAll('[data-m]').forEach(e=>e.onclick=ev=>{ev.stopPropagation();S.klik();const m=+e.dataset.m;sel=sel===m?null:m;R()});
  a.querySelectorAll('[data-c]').forEach(e=>e.onclick=()=>{const j=+e.dataset.c,m=M.indexOf(j);if(m>=0){S.klik();sel=sel===m?null:m}else if(sel!==null){S.lompat();M[sel]=j;sel=null}R()});
  a.querySelector('[data-t]').onclick=()=>{if(sel!==null&&M[sel]!==null){S.klik();M[sel]=null;sel=null;R()}};
  $('gj').onclick=()=>{const pil=new Set(M.filter(v=>v!==null));fin(pil.size===key.size&&[...pil].every(v=>key.has(v)),()=>a.querySelectorAll('[data-c]').forEach(e=>{const j=+e.dataset.c;e.parentNode.classList.add(key.has(j)?'ok':pil.has(j)?'no':'x')}))}};R()}

function pk(s,fin){const a=$('ga'),C=s.cats||['Benar','Salah'],O=s.opts.slice(0,8),A2=[];let cu=0,nw=-1;
 const R=()=>{const lengkap=O.every((_,j)=>A2[j]!==undefined);a.innerHTML=`<div>${O.map((o,j)=>`<div class="pr${cu===j?' on':''}" data-r="${j}"><b>${L[j]}</b><span>${cln(o)}</span><i class="sp${A2[j]!==undefined?' f c'+A2[j]:''}${nw===j?' n':''}">${A2[j]!==undefined?E(C[A2[j]]):'—'}</i></div>`).join('')}</div><div class="stp"><button data-s="0">🟢 ${E(C[0])}</button><button data-s="1">🔴 ${E(C[1])}</button></div><div class="gnv"><button id="gj" ${lengkap?'':'disabled'}>Jawab</button></div>`;tex(a);
  a.querySelectorAll('[data-r]').forEach(e=>e.onclick=()=>{S.klik();cu=+e.dataset.r;nw=-1;R()});
  a.querySelectorAll('[data-s]').forEach(e=>e.onclick=()=>{S.stamp();A2[cu]=+e.dataset.s;nw=cu;let n=O.findIndex((_,j)=>j>cu&&A2[j]===undefined);if(n<0)n=O.findIndex((_,j)=>A2[j]===undefined);if(n>=0)cu=n;R()});
  $('gj').onclick=()=>fin(O.every((_,j)=>String(A2[j])===String(s.key[j])),()=>a.querySelectorAll('[data-r]').forEach(e=>{const j=+e.dataset.r;e.classList.add(String(A2[j])===String(s.key[j])?'ok':'no')}))};R()}

async function selesai(st){clearInterval(tm);const nama=POS[st.i][0],n=st.q.length,b15=Math.floor(st.benar*15/n+1e-9),bint=b15>=15?3:b15>=10?2:b15>=5?1:0,d=Math.round(st.detik),poin=bint?(d<900?12.5:d<1200?10:d<=1800?8:6):0;
 const lama=best[nama],lebih=!lama||bint>lama.bintang||(bint===lama.bintang&&(poin>lama.poin||(poin===lama.poin&&st.benar>lama.benar))),row={uid,nama:nm,pos:nama,benar:st.benar,bintang:bint,detik:d,poin};
 if(lebih&&uid)best[nama]=row;
 const nxt=bint===3&&st.i<POS.length-1,q=document.createElement('div');q.id='gq';
 q.innerHTML=`<div class="gqi gres"><img class="gmk" src="maskot.png" alt="Maskot Zenova"><h2 style="margin:0">${bint===3?'Sempurna!':bint?'Bagus!':'Ayo coba lagi!'}</h2><div class="gst">${[0,1,2].map(k=>`<span class="${k<bint?'f':''}">★</span>`).join('')}</div><p>${st.benar} dari ${n} benar · waktu ${Math.floor(d/60)}:${String(d%60).padStart(2,'0')} (${d} dtk) · poin kecepatan ${poin}</p>${bint<3?'<p class="gwarn">Butuh ★★★ untuk membuka pos berikutnya, jadi ulangi dulu ya!</p>':''}${nxt?'<button id="gn2">Pos berikutnya ▶</button>':''}<button id="gr">${bint<3?'Ulangi pos ini':'Main lagi'}</button><button id="gk">Kembali ke peta</button></div>`;
 if(FT)gm.append(FT);$('gq')?.remove();gm.append(q);FT.classList.remove('mapmode');FT.style.display='';q.append(FT);bint?S.menang():S.salah();for(let k=0;k<bint;k++)setTimeout(()=>S.bintang(k),500+k*450);if(bint===3)konfeti(q);
 bicara(bint===3?'Sempurna! Pos berikutnya terbuka! 🌟':bint?'Bagus! Tinggal sedikit lagi menuju ★★★.':'Jangan menyerah, coba lagi ya!',5000);
 $('gr').onclick=()=>{S.klik();q.remove();kuis(st.i)};$('gk').onclick=()=>{S.klik();q.remove();peta()};
 if(nxt)$('gn2').onclick=async()=>{S.klik();q.remove();peta();busy=1;await pindah(st.i+1);busy=0;sheet(st.i+1)};
 if(lebih&&uid){const{error}=await db.from('game_hasil').upsert(row,{onConflict:'uid,pos'});if(error)ts('Skor belum tersimpan: '+error.message)}}

async function papan(){const d=mdl('<h2 style="margin:0">🏆 Leaderboard</h2><div id="glb">Memuat…</div><small style="opacity:.7">Diperbarui otomatis setiap 5 detik.</small>'),isi=async()=>{const{data,error}=await db.from('game_hasil').select('uid,nama,pos,bintang,poin,benar,detik'),el=d.querySelector('#glb');if(!el)return;if(error){el.textContent='Belum dapat dimuat: '+error.message;return}
 const m={};(data||[]).forEach(x=>{const r=m[x.uid]||(m[x.uid]={nama:x.nama||'Siswa',poin:0,bintang:0,pos:0,benar:0,detik:0});r.poin+=+x.poin;r.bintang+=x.bintang;r.pos++;r.benar+=x.benar;r.detik+=x.detik});
 const R=Object.values(m).sort((a,b)=>b.poin-a.poin||b.bintang-a.bintang||b.pos-a.pos||a.detik-b.detik).slice(0,50);
 el.innerHTML=R.length?`<table><tr><th>#</th><th>Nama</th><th>Skor</th><th>★</th><th>Waktu</th><th>Poin</th></tr>${R.map((r,i)=>`<tr><td>${['🥇','🥈','🥉'][i]||i+1}</td><td>${E(r.nama)}<br><small>${r.pos}/8 pos</small></td><td>${r.benar}</td><td>${r.bintang}</td><td>${Math.floor(r.detik/60)}:${String(r.detik%60).padStart(2,'0')}<br><small>${r.detik} dtk</small></td><td>${r.poin}</td></tr>`).join('')}</table>`:'<p>Belum ada yang bermain.</p>'};
 await isi();const iv=setInterval(()=>{if(!d.isConnected){clearInterval(iv);return}isi()},5000)}

async function dasbor(){const d=mdl('<h2 style="margin:0">📊 Dasbor Guru</h2><p>Memuat…</p>'),{data,error}=await db.from('game_hasil').select('*').order('dibuat',{ascending:false}).limit(2000);
 if(error){d.querySelector('p').textContent='Belum dapat dimuat: '+error.message;return}
 const M={};(data||[]).forEach(x=>{const r=M[x.uid]||(M[x.uid]={nama:x.nama||'Siswa',pos:{}});r.pos[x.pos]=x});
 const U=Object.entries(M).sort((a,b)=>a[1].nama.localeCompare(b[1].nama)),jm=(r,f)=>Object.values(r.pos).reduce((s,x)=>s+(+x[f]||0),0),wk=x=>Math.floor(x.detik/60)+':'+String(x.detik%60).padStart(2,'0')+' <small>('+x.detik+' dtk)</small>';
 const LV=[[0,3],[3,6],[6,8]],ring=r=>LV.map(([a,b])=>{const v=POS.slice(a,b).map(p=>r.pos[p[0]]).filter(Boolean);return v.length+'/'+(b-a)+' ('+v.reduce((s,x)=>s+x.bintang,0)+'★)'}).join(' · ');
 const semua=()=>U.length?`<table><tr><th>Nama</th><th>Pos</th><th>★</th><th>Poin</th><th>Level 1 · 2 · 3</th></tr>${U.map(([id,r])=>`<tr data-u="${id}" style="cursor:pointer"><td>${E(r.nama)}</td><td>${Object.keys(r.pos).length}/8</td><td>${jm(r,'bintang')}</td><td>${jm(r,'poin')}</td><td>${ring(r)}</td></tr>`).join('')}</table>`:'<p>Belum ada data.</p>',
 detail=id=>{const r=M[id];return`<table><tr><th>Level</th><th>Pos</th><th>Benar</th><th>★</th><th>Waktu</th><th>Poin</th></tr>${POS.map((p,i)=>{const x=r.pos[p[0]];return`<tr><td>${i<3?1:i<6?2:3}</td><td>${E(p[0])}</td>${x?`<td>${x.benar}</td><td>${x.bintang}</td><td>${wk(x)}</td><td>${x.poin}</td>`:'<td colspan="4" style="opacity:.6">belum dimainkan</td>'}</tr>`}).join('')}</table>`};
 d.querySelector('p').outerHTML=`<button id="gks">Kelola soal Game (Bank soal)</button><select id="gfs"><option value="">Semua siswa</option>${U.map(([id,r])=>`<option value="${id}">${E(r.nama)}</option>`).join('')}</select><div id="gfa"></div>`;
 const isi=()=>{const v=$('gfs').value;$('gfa').innerHTML=v?detail(v):semua();$('gfa').querySelectorAll('[data-u]').forEach(t=>t.onclick=()=>{$('gfs').value=t.dataset.u;isi()})};
 $('gfs').onchange=isi;isi();
 d.querySelector('#gks').onclick=()=>{localStorage.zkat='Game · Bilangan';keluar();setTimeout(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Bank soal')?.click(),300)}}

setInterval(()=>{const b=document.getElementById('bank');if(!b)return;[...b.children].forEach(el=>{if(el.tagName==='IFRAME'||el.tagName==='SELECT'||el.id==='fd')return;const kosong=!el.textContent.trim()&&!el.querySelector('button,select,input,iframe,textarea');if(kosong){el.style.display='none';el.dataset.zk='1'}else if(el.dataset.zk){el.style.display='';delete el.dataset.zk}})},1000);



setInterval(()=>{const d=document.getElementById('dash'),k=document.getElementById('keluar'),m=document.querySelector('main');if(!d||!k||!m)return;if(m.lastElementChild!==k)m.append(k);k.style.display=d.hidden?'none':'';},600);

const zesc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
let zrows=null,zerr='',zload=0,zbk='';
async function zmuat(){if(zload)return;zload=1;try{const{data,error}=await db.from('bank_soal').select('mapel,isi').order('mapel');zerr=error?(error.message||'galat tidak diketahui'):'';zrows=data||[]}catch(e){zerr=String((e&&e.message)||e);zrows=zrows||[]}zload=0;zbk='';}
setInterval(()=>{const b=document.getElementById('bank'),fd=document.getElementById('fd');if(!b||!fd)return;if(b.classList.contains('ws')||!b.getClientRects().length)return;if(zrows===null)zmuat();if(zrows===null)return;const S=zrows;const key=S.map(r=>r.mapel+':'+((r.isi||[]).length)).join('|')+'#'+zerr;if(key===zbk&&fd.querySelector('[data-zb]'))return;zbk=key;
const grp={};S.forEach(r=>{const gk=String(r.mapel).split(' / ')[0];(grp[gk]=grp[gk]||[]).push(r)});
let h='<div data-zb="1"><h2>Bank soal</h2><div id="zst" class="zst">'+(zerr?'Gagal memuat: '+zesc(zerr):'Dimuat '+S.length+' folder dari database.')+' <button id="zrl" class="zrl">⟳ Muat ulang</button></div><button id="zbt" class="fk zbt">+ Tambah folder</button>';
Object.keys(grp).sort().forEach(gk=>{h+='<h3 class="zg">'+zesc(gk)+'</h3><div class="fg">';grp[gk].sort((x,y)=>String(x.mapel).localeCompare(String(y.mapel))).forEach(r=>{const q=r.isi||[],t=q.reduce((a,x)=>a+(+x.point||0),0),lab=r.mapel===gk?'Folder utama':String(r.mapel).slice(gk.length+3);h+='<button class="fk" data-zf="'+zesc(r.mapel)+'"><span class="fi">📁</span><b>'+zesc(lab)+'</b><small>Total poin: '+t+' dari '+q.length+' soal'+(t===100?' ✓':'')+'</small></button>'});h+='</div>'});
if(!S.length&&!zerr)h+='<p>Belum ada folder. Tekan + Tambah folder.</p>';
h+='</div>';fd.innerHTML=h;
const tb=fd.querySelector('#zbt');if(tb)tb.onclick=()=>{const root=(prompt('Nama mapel (contoh: SMP · Matematika)',Object.keys(grp)[0]||'SMP · Matematika')||'').trim();if(!root)return;const n=(prompt('Nama folder (contoh: Try Out 1)')||'').trim();if(!n)return;if(n.includes('/')){say('Nama folder tidak boleh memakai tanda /');return}window.buatFolder(root,n)};
const rl=fd.querySelector('#zrl');if(rl)rl.onclick=()=>zmuat();
fd.querySelectorAll('[data-zf]').forEach(x=>x.onclick=()=>window.bukaFolder(x.dataset.zf));
},700);
const css11=document.createElement('style');css11.textContent=`#bank{max-width:1100px!important;margin-left:auto!important;margin-right:auto!important}.zg{margin:18px 0 8px;font-size:1.05rem}.zbt{width:100%;min-height:56px;margin:8px 0}.zst{margin:8px 0;padding:10px 14px;border-radius:14px;background:#ffffff14;font-size:.92rem}.zrl{width:auto!important;min-height:34px!important;padding:4px 12px!important;margin-left:8px}`;document.head.append(css11);
})();
