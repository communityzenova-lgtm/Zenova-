(()=>{
const css=document.createElement('style');css.textContent=`
#keluar{display:block;width:100%;max-width:780px;margin:28px auto 16px;padding:14px;font-size:1rem;border-radius:16px;background:linear-gradient(#5b7fb8,#2e4f86)!important;box-shadow:0 6px 0 #1b3360!important}
.ak{justify-items:start}.bd{position:static!important;order:-1;justify-self:start;margin-bottom:4px}.ak b{padding-right:0!important}
#ep>.c .eh{position:static;margin:0 0 12px;padding:0 0 10px;background:none;border-bottom:1px solid #ffffff1f;display:flex;align-items:center;justify-content:space-between;gap:10px}
#ep>.c .eh h3{margin:0;font-size:1.1rem}
#ep>.c #et{position:static;width:auto;min-width:0;margin:0;padding:8px 16px;border-radius:999px}
#ep>.c #es{position:static;bottom:auto;margin:12px 0 0}
`;document.head.append(css);
setInterval(()=>{const d=document.getElementById('dash'),k=document.getElementById('keluar'),m=document.querySelector('main');if(!d||!k||!m)return;if(m.lastElementChild!==k)m.append(k);k.style.display=d.hidden?'none':'';},600);
})();
