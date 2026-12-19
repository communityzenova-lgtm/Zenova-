(()=>{
const css=document.createElement('style');css.textContent=`body{background:radial-gradient(circle at top,#163a66,#0b2240 60%,#07172d) fixed}
h1{letter-spacing:.14em;margin:4px 0}h2,h3{font-family:Georgia,serif;color:#e2c06a}#halo{font-size:1.3rem;overflow-wrap:anywhere}
input,select,textarea{box-sizing:border-box;width:100%;padding:12px;margin:6px 0;border:1px solid #8c7a45;border-radius:12px;background:#f8f3e4;color:#0b2240;font:inherit}
input[type=checkbox],input[type=radio]{width:auto}
button{background:linear-gradient(#f0d68a,#cfa94a);color:#0b2240;border:0;border-radius:12px;font-weight:600}
.c,.k,.t{background:#0f2747cc;box-shadow:0 4px 16px #0005}#logo{display:block;width:150px;height:150px;object-fit:cover;border-radius:28px;margin:0 auto 8px;border:2px solid #e2c06a}`;
document.head.append(css);
const img=Object.assign(document.createElement('img'),{id:'logo',src:'logo.jpg',alt:'Logo Zenova'});document.querySelector('main').prepend(img);
const lupa=Object.assign(document.createElement('button'),{textContent:'Lupa kata sandi'});$('auth').append(lupa);
lupa.onclick=async()=>{const e=$('email').value.trim();if(!e){say('Isi email terlebih dahulu.');return}
 const{error}=await db.auth.resetPasswordForEmail(e,{redirectTo:location.origin+location.pathname});say(error?error.message:'Jika email terdaftar, tautan pengaturan ulang akan dikirim.')};
db.auth.onAuthStateChange(ev=>{if(ev!=='PASSWORD_RECOVERY')return;
 const d=document.createElement('dialog');d.innerHTML='<p>Buat kata sandi baru (minimal 8 karakter)</p><input type="password"><button>Simpan</button><p></p>';document.body.append(d);d.showModal();
 d.querySelector('button').onclick=async()=>{const p=d.querySelector('input').value;if(p.length<8)return;const{error}=await db.auth.updateUser({password:p});if(error)d.querySelector('p:last-child').textContent=error.message;else{d.close();say('Kata sandi diganti.')}}});
window.jaga=el=>{const d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');Object.defineProperty(el,'innerHTML',{get(){return d.get.call(this)},set(v){if(this._h===v)return;this._h=v;d.set.call(this,v)}})};
})();
