(()=>{
const $=id=>document.getElementById(id);
const escAttr=s=>String(s).replace(/[&"<>]/g,c=>({'&':'&amp;','"':'&quot;','<':'&lt;','>':'&gt;'}[c]));
window.escAttr=escAttr;
window.renderTex=(root=document)=>{if(!window.katex)return;root.querySelectorAll('.tex:not([data-r])').forEach(el=>{try{katex.render(el.dataset.tex||'',el,{throwOnError:false,displayMode:el.dataset.mode==='d'})}catch(e){el.textContent=el.dataset.tex}el.dataset.r='1';el.setAttribute('contenteditable','false')})};
window.stripTex=h=>{const t=document.createElement('template');t.innerHTML=h;t.content.querySelectorAll('.tex').forEach(e=>{e.textContent='';e.removeAttribute('data-r');e.removeAttribute('contenteditable')});return t.innerHTML};
window.bersihTempel=(html,teks)=>{
 if(!html||!html.trim())html=String(teks||'').split(/\n\s*\n/).map(p=>'<p>'+escAttr(p).replace(/\n/g,'<br>')+'</p>').join('');
 const doc=new DOMParser().parseFromString(html,'text/html'),buat=(tex,d)=>{const s=doc.createElement('span');s.className='tex';s.dataset.tex=tex;if(d)s.dataset.mode='d';return s};
 doc.querySelectorAll('style,script,meta,link,title').forEach(e=>e.remove());
 doc.querySelectorAll('.katex').forEach(k=>{const a=k.querySelector('annotation[encoding="application/x-tex"]');if(!a||!k.isConnected)return;const d=!!k.closest('.katex-display'),h=k.closest('.katex-display')||k;h.replaceWith(buat(a.textContent,d))});
 const bungkus=(el,tag)=>{const w=doc.createElement(tag);while(el.firstChild)w.appendChild(el.firstChild);el.appendChild(w)};
 doc.body.querySelectorAll('*').forEach(el=>{const s=el.style;if(!s)return;const b=s.fontWeight==='bold'||+s.fontWeight>=600,n=['B','STRONG'].includes(el.tagName)&&(s.fontWeight==='normal'||+s.fontWeight===400);
  if(n){el.replaceWith(...el.childNodes);return}
  if(b&&!['B','STRONG'].includes(el.tagName))bungkus(el,'b');if(s.fontStyle==='italic'&&!['I','EM'].includes(el.tagName))bungkus(el,'i');
  if((s.textDecorationLine||s.textDecoration||'').includes('underline')&&el.tagName!=='A'&&el.tagName!=='U')bungkus(el,'u');
  if(s.verticalAlign==='super')bungkus(el,'sup');if(s.verticalAlign==='sub')bungkus(el,'sub')});
 doc.body.querySelectorAll('[class]').forEach(e=>{if(e.className!=='tex')e.removeAttribute('class')});
 const re=/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\$(?!\s)([^$\n]*[\\^_{}a-zA-Z][^$\n]*?)(?<!\s)\$/g,tw=doc.createTreeWalker(doc.body,NodeFilter.SHOW_TEXT),node=[];
 while(tw.nextNode())if(!tw.currentNode.parentElement.closest('.tex'))node.push(tw.currentNode);
 node.forEach(t=>{const x=t.data;if(!re.test(x)){re.lastIndex=0;return}re.lastIndex=0;const f=doc.createDocumentFragment();let akhir=0,m;
  while((m=re.exec(x))){f.append(x.slice(akhir,m.index));f.append(buat((m[1]??m[2]??m[3]??m[4]).trim(),m[1]!=null||m[2]!=null));akhir=re.lastIndex}
  f.append(x.slice(akhir));t.replaceWith(f)});
 doc.body.querySelectorAll('p').forEach(p=>{if(!p.textContent.trim()&&!p.querySelector('img,.tex'))p.remove()});
 return DOMPurify.sanitize(doc.body.innerHTML,{ALLOWED_TAGS:['p','br','b','strong','i','em','u','sub','sup','ul','ol','li','h1','h2','h3','h4','table','thead','tbody','tr','td','th','span','div','img','blockquote'],ALLOWED_ATTR:['src','colspan','rowspan','class','data-tex','data-mode']})};
window.mintaRumus=cb=>{const d=document.createElement('dialog');d.innerHTML='<h3>Rumus LaTeX</h3><textarea rows="3" placeholder="\\frac{a}{b} + x^2"></textarea><div class="pr" style="min-height:44px;overflow-x:auto"></div><label><input type="checkbox"> Tampil di baris sendiri</label><br><button class="ok">Sisipkan</button><button class="no">Batal</button>';document.body.append(d);d.showModal();
 const t=d.querySelector('textarea'),p=d.querySelector('.pr');t.oninput=()=>{try{katex.render(t.value,p,{throwOnError:false,displayMode:d.querySelector('input').checked})}catch(e){}};
 d.querySelector('.no').onclick=()=>d.remove();d.querySelector('.ok').onclick=()=>{if(t.value.trim())cb(t.value.trim(),d.querySelector('input').checked);d.remove()}};
let tm;new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(()=>renderTex(document.body),60)}).observe(document.body,{childList:true,subtree:true});
addEventListener('load',()=>renderTex(document.body));
$('ed').addEventListener('load',()=>{const d=$('ed').contentDocument,l=d?.getElementById('list');if(!l)return;const k=d.createElement('link');k.rel='stylesheet';k.href='https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css';d.head.append(k);
 const s=d.createElement('style');s.textContent='p{margin:.5em 0}.tex{display:inline-block}.tex[data-mode=d]{display:block;text-align:center}table{border-collapse:collapse}td,th{border:1px solid #888;padding:4px}img{max-width:100%}';d.head.append(s);
 renderTex(d);new MutationObserver(()=>renderTex(d)).observe(l,{childList:true})});
const css=document.createElement('style');css.textContent=`.tex[data-mode=d]{display:block;text-align:center;overflow-x:auto}.katex{font-size:1.08em}.c p,.t p{margin:.55em 0}.c table,.t table{border-collapse:collapse;display:block;overflow-x:auto;max-width:100%}.c td,.c th,.t td,.t th{border:1px solid #fff6;padding:5px 8px}
.cbt{max-width:940px;margin:auto}.bar1{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}.no b{background:#2b8cff;border-radius:8px;padding:3px 11px;margin-left:6px}.pil{border:1px solid #fff6;border-radius:999px;padding:8px 16px;white-space:nowrap}
.uk{display:flex;gap:6px;align-items:center;margin:10px 0;flex-wrap:wrap}.uk button{width:auto!important;padding:4px 14px!important}#a1{font-size:12px!important}#a2{font-size:15px!important}#a3{font-size:19px!important}
.soal{overflow-wrap:anywhere;word-break:break-word;overflow-x:auto;line-height:1.75}.soal img{max-width:100%;height:auto}
.nav{display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;margin-top:6px}.nav button{flex:1 1 150px;margin:0}
button.kuning{background:linear-gradient(180deg,#ffd45a,#f0a800)!important;color:#3a2a00!important}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:6px}.grid button{margin:0;padding:10px 0!important;background:#ffffff22!important}.grid .jwb{background:linear-gradient(180deg,#4fb4ff,#1868f2)!important}.grid .ragu{background:linear-gradient(180deg,#ffd45a,#f0a800)!important;color:#3a2a00!important}
body.ujian #ub{padding-bottom:20px!important}body.ujian .bar1 #pn{position:static!important;width:auto!important}body.ujian #ub .nav :is(#pv,#nx){position:static!important;width:auto!important}
@media(max-width:560px){.bar1{gap:6px}.pil{padding:6px 12px;font-size:14px}.nav button{flex:1 1 45%;font-size:14px}#rg{order:3;flex-basis:100%!important}}`;document.head.append(css);

const h=document.createElement('style');h.textContent=`html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}body{overscroll-behavior-y:none;-webkit-overflow-scrolling:touch}
.c,.k,.t,#auth,details{backdrop-filter:blur(12px) saturate(150%)!important;-webkit-backdrop-filter:blur(12px) saturate(150%)!important}.t,.k{content-visibility:auto;contain-intrinsic-size:auto 220px}#menu{will-change:transform}
body.ujian::before{animation:none!important}body.ujian .c,body.ujian dialog{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background:#0e2a5c!important}
body.ujian .soal{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}body.ujian textarea{-webkit-user-select:text;user-select:text}`;document.head.append(h);

const tp=document.createElement('div');tp.id='tp';$('ed').before(tp);
const total=()=>{try{const p=JSON.parse($('ed').contentWindow.eval('JSON.stringify(data.map(q=>+q.point||0))')),t=p.reduce((a,b)=>a+b,0);tp.innerHTML=`Total poin: <b>${t}</b> dari ${p.length} soal`+(t===100?' ✓':t>100?' (melebihi 100)':' (belum 100)')}catch(e){}};
$('ed').addEventListener('load',()=>{const d=$('ed').contentDocument;if(!d?.body)return;['input','change','click'].forEach(t=>d.addEventListener(t,()=>setTimeout(total,50)));total()});
const tps=document.createElement('style');tps.textContent='#tp{margin:8px 0;padding:8px 14px;border-radius:14px;background:#ffffff1f;border:1px solid #fff4;width:fit-content}.lb h3{margin-top:0}';document.head.append(tps);
const t2=document.createElement('style');t2.textContent='body::before{animation:none!important}.c,.k,.t{animation:none!important}.t,.k{content-visibility:visible!important}';document.head.append(t2);
})();
