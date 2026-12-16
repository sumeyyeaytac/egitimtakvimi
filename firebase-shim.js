// Takvim sayfasının beklediği veri arayüzünü (db, user, downloads) Firebase ile sağlar.
const V='10.12.2',G=`https://www.gstatic.com/firebasejs/${V}/`;
const {initializeApp}=await import(G+'firebase-app.js');
const {getAuth,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,signOut,updatePassword,EmailAuthProvider,reauthenticateWithCredential}=await import(G+'firebase-auth.js');
const F=await import(G+'firebase-firestore.js');
const C=window.TAKVIM_CONFIG,app=initializeApp(C.firebase),auth=getAuth(app);
// Bellek önbelleği: hiçbir kayıt (gizli ücretler dahil) cihazda kalıcı saklanmaz.
const fs=F.initializeFirestore(app,{localCache:F.memoryLocalCache(),experimentalForceLongPolling:true});
const E=e=>{const c=e&&e.code;return{code:c==='permission-denied'?'invalid_argument':c==='resource-exhausted'?'quota_exceeded':c==='invalid-argument'?'invalid_argument':'unavailable',message:(e&&e.message)||''}};
const W=p=>p.then(x=>x,e=>{throw E(e)});
const md=s=>({fromCache:s.metadata.fromCache,hasPendingWrites:s.metadata.hasPendingWrites});
const ws=d=>({id:d.id,exists:d.exists(),data:()=>d.data(),metadata:md(d)});
const qs=s=>({docs:s.docs.map(ws),size:s.size,empty:s.empty,docChanges:()=>[],metadata:md(s)});
function Q(ref,cs=[]){const q=()=>cs.length?F.query(ref,...cs):ref;return{path:ref.path,
 where:(f,o,v)=>Q(ref,[...cs,F.where(f,o,v)]),orderBy:(f,d)=>Q(ref,[...cs,F.orderBy(f,d||'asc')]),limit:n=>Q(ref,[...cs,F.limit(n)]),
 get:()=>W(F.getDocs(q())).then(qs),onSnapshot:(n,e)=>F.onSnapshot(q(),s=>n(qs(s)),x=>e&&e(E(x)))}}
function Col(p){const ref=F.collection(fs,p);return{...Q(ref),doc:id=>Doc(id?p+'/'+id:F.doc(ref).path),add:d=>W(F.addDoc(ref,p==='history'?{...d,ts:F.serverTimestamp()}:d)).then(r=>Doc(r.path))}}
function Doc(p){const ref=F.doc(fs,p);return{id:ref.id,path:p,get:()=>W(F.getDoc(ref)).then(ws),set:d=>W(F.setDoc(ref,d)),update:d=>W(F.updateDoc(ref,d)),delete:()=>W(F.deleteDoc(ref)),
 onSnapshot:(n,e)=>F.onSnapshot(ref,s=>n(ws(s)),x=>e&&e(E(x))),collection:c=>Col(p+'/'+c)}}
// Oturum değişikliği ve geçmiş kaydı tek atomik işlemde yazılır; kurallar geçmişsiz değişikliği reddeder.
const commit=(id,data,isNew,hs)=>{const b=F.writeBatch(fs),refs=hs.map(()=>F.doc(F.collection(fs,'history')));
 hs.forEach((h,i)=>b.set(refs[i],{...h,ts:F.serverTimestamp()}));const d={...data};if(refs.length)d.lastHist=refs[0].id;
 const sr=F.doc(fs,'sessions',id);isNew?b.set(sr,d):b.update(sr,d);return W(b.commit())};
const db={doc:Doc,collection:Col,commit};
const dl={save:async({filename,data})=>{const b=data instanceof Blob?data:new Blob([data]);const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);return{status:'saved'}}};
const ROLES=['yonetici','duzenleyici','goruntuleyici'],names={};let me=null;
const user={id:async()=>me.uid||null,me:async()=>({id:me.uid}),isOwner:async()=>me.role==='yonetici',canEdit:async()=>me.role==='yonetici',
 can:async n=>n==='data.write'?me.role!=='goruntuleyici':null,
 profiles:async ids=>{const o={};await Promise.all(ids.map(async id=>{if(names[id]===undefined){try{const s=await F.getDoc(F.doc(fs,'users',id));names[id]=s.exists()?(s.data().name||s.data().username||''):''}catch(e){names[id]=''}}o[id]={name:names[id]}}));return o}};
// giriş ekranı
const L=document.createElement('div');L.id='lgn';{const st=document.createElement('style');st.textContent='#lgn [hidden]{display:none!important}';document.head.appendChild(st)};
L.innerHTML=`<form style="width:min(340px,100%);display:grid;gap:12px"><div><b style="font-size:22px">Eğitim takvimi</b><div style="color:var(--mut);font-size:13px">Özgün Eğitim Sanat · Şuur</div></div>
<label style="display:grid;gap:4px;font-size:12px;color:var(--mut)">Kullanıcı adı<input name="u" autocomplete="username" autocapitalize="none" spellcheck="false" required style="height:42px;font-size:16px;border:1px solid var(--line);border-radius:8px;padding:0 12px;background:var(--sf);color:var(--ink)"></label>
<label style="display:grid;gap:4px;font-size:12px;color:var(--mut)">Şifre<input name="p" type="password" autocomplete="current-password" required style="height:42px;font-size:16px;border:1px solid var(--line);border-radius:8px;padding:0 12px;background:var(--sf);color:var(--ink)"></label>
<label id="lgN" hidden style="display:grid;gap:4px;font-size:12px;color:var(--mut)">Adınız<input name="n" style="height:42px;font-size:16px;border:1px solid var(--line);border-radius:8px;padding:0 12px;background:var(--sf);color:var(--ink)"></label>
<button id="lgB" style="height:44px;border:0;border-radius:8px;background:var(--ink);color:var(--bg);font-weight:600;font-size:15px">Giriş yap</button><p id="lgE" style="margin:0;min-height:20px;color:var(--red);font-size:13px"></p><a id="lgM" href="#" style="font-size:13px;color:var(--ink);text-align:center">Hesabın yok mu? Hesap aç</a><a id="lgX" href="#" hidden style="font-size:13px;color:var(--mut);text-align:center">Giriş yapmadan görüntüle</a></form>`;
L.style.cssText='position:fixed;inset:0;z-index:100;background:var(--bg);display:none;align-items:center;justify-content:center;padding:24px';
document.body.appendChild(L);
let setup=false,reg=false,busy=false;
const mode=r=>{reg=r;L.querySelector('#lgN').hidden=!r;L.querySelector('#lgB').textContent=r?'Hesap aç':'Giriş yap';L.querySelector('#lgM').textContent=r?'Hesabın var mı? Giriş yap':'Hesabın yok mu? Hesap aç';L.querySelector('#lgE').textContent=r?'Kendi kullanıcı adını ve en az 8 karakterlik şifreni belirle.':''};
L.querySelector('#lgM').onclick=e=>{e.preventDefault();mode(!reg)};
L.querySelector('#lgX').onclick=e=>{e.preventDefault();L.style.display='none'};
const show=async m=>{L.style.display='flex';L.querySelector('#lgE').textContent=m||'';
 try{setup=!(await F.getDoc(F.doc(fs,'meta','setup'))).exists()}catch(e){setup=false}
 L.querySelector('#lgM').hidden=setup;L.querySelector('#lgX').hidden=setup||!(me&&me.guest);
 if(setup){L.querySelector('#lgN').hidden=false;L.querySelector('#lgB').textContent='İlk Yönetici hesabını oluştur';if(!m)L.querySelector('#lgE').textContent='İlk kurulum: kendi kullanıcı adınızı ve en az 8 karakterlik şifrenizi belirleyin.'}};
const MSG={'auth/invalid-credential':'Kullanıcı adı veya şifre hatalı.','auth/wrong-password':'Kullanıcı adı veya şifre hatalı.','auth/user-not-found':'Kullanıcı adı veya şifre hatalı.','auth/too-many-requests':'Çok fazla deneme. Biraz sonra tekrar deneyin.','auth/network-request-failed':'İnternet bağlantısı yok.','auth/weak-password':'Şifre çok zayıf.','auth/requires-recent-login':'Güvenlik için çıkış yapıp yeniden girin.'};
const em=u=>`${u}@${C.userDomain}`;
L.querySelector('form').onsubmit=async e=>{e.preventDefault();const f=e.target,u=f.u.value.trim().toLowerCase();if(!/^[a-z0-9._-]{2,30}$/.test(u)){L.querySelector('#lgE').textContent='Kullanıcı adı yalnız küçük harf, rakam, nokta, tire içerebilir.';return}
 if(setup){if(f.p.value.length<8){L.querySelector('#lgE').textContent='Şifre en az 8 karakter olmalı.';return}
  try{const c=await createUserWithEmailAndPassword(auth,em(u),f.p.value);const b=F.writeBatch(fs);b.set(F.doc(fs,'users',c.user.uid),{username:u,name:f.n.value.trim()||u,role:'yonetici'});b.set(F.doc(fs,'meta','setup'),{at:F.serverTimestamp(),by:c.user.uid});await b.commit();location.reload()}catch(x){L.querySelector('#lgE').textContent=MSG[x.code]||'Kurulum yapılamadı.'}return}
 if(reg){if(f.p.value.length<8){L.querySelector('#lgE').textContent='Şifre en az 8 karakter olmalı.';return}
  busy=true;L.querySelector('#lgE').textContent='Hesap açılıyor…';
  try{const c=await createUserWithEmailAndPassword(auth,em(u),f.p.value);await F.setDoc(F.doc(fs,'users',c.user.uid),{username:u,name:f.n.value.trim()||u,role:'duzenleyici'});location.reload()}catch(x){busy=false;L.querySelector('#lgE').textContent=x.code==='auth/email-already-in-use'?'Bu kullanıcı adı alınmış.':MSG[x.code]||'Hesap açılamadı.'}return}
 L.querySelector('#lgE').textContent='Giriş yapılıyor…';
 try{await signInWithEmailAndPassword(auth,em(u),f.p.value);f.p.value=''}catch(x){L.querySelector('#lgE').textContent=MSG[x.code]||'Giriş yapılamadı.'}};
onAuthStateChanged(auth,async u=>{
 if(busy)return;
 if(u&&me&&me.guest){location.reload();return}
 if(!u){if(me&&!me.guest){location.reload();return}
  let su=false;try{su=(await F.getDoc(F.doc(fs,'meta','setup'))).exists()}catch(e){}
  if(!su){show();return}
  me={uid:'',role:'goruntuleyici',guest:true,name:'Misafir',username:''};
  window.PWA={account:()=>({...me}),login:()=>show()};
  const b=document.createElement('button');b.id='gbtn';b.textContent='Giriş yap · Hesap aç';b.onclick=()=>show();
  b.style.cssText='position:fixed;right:16px;bottom:16px;z-index:90;height:40px;padding:0 16px;border:0;border-radius:20px;background:var(--ink);color:var(--bg);font-weight:600;font-size:14px;box-shadow:0 2px 10px rgba(0,0,0,.18)';
  document.body.appendChild(b);
  window.__resolveReady({db,user,downloads:dl,desktop:null});return}
 let r=null;try{const s=await F.getDoc(F.doc(fs,'users',u.uid));if(s.exists())r=s.data()}catch(e){}
 if(!r||!ROLES.includes(r.role)){await signOut(auth);show('Bu hesaba rol atanmamış. Yöneticiye başvurun.');return}
 me={uid:u.uid,...r};L.style.display='none';
 window.PWA={account:()=>({...me}),signOut:()=>signOut(auth),
  changePassword:async(o,n)=>{try{await reauthenticateWithCredential(u,EmailAuthProvider.credential(u.email,o));await updatePassword(u,n)}catch(x){throw new Error(MSG[x.code]||'Şifre değiştirilemedi.')}},
  users:async()=>(await F.getDocs(F.collection(fs,'users'))).docs.map(d=>({uid:d.id,...d.data()})),
  setRole:(uid,role)=>W(F.updateDoc(F.doc(fs,'users',uid),{role})),
  addUser:async(un,name,role,pw)=>{un=un.trim().toLowerCase();if(!/^[a-z0-9._-]{2,30}$/.test(un))throw new Error('Geçersiz kullanıcı adı.');if(pw.length<8)throw new Error('Şifre en az 8 karakter olmalı.');
   const sec=initializeApp(C.firebase,'ek-'+Date.now()),sa=getAuth(sec);
   try{const c=await createUserWithEmailAndPassword(sa,em(un),pw);await F.setDoc(F.doc(fs,'users',c.user.uid),{username:un,name:name||un,role});await signOut(sa)}catch(x){throw new Error(x.code==='auth/email-already-in-use'?'Bu kullanıcı adı zaten var.':MSG[x.code]||'Kullanıcı eklenemedi.')}},
  importState:async()=>{const d=await F.getDoc(F.doc(fs,'meta','import'));return d.exists()?(d.data().open?'acik':'bitti'):'yok'},
  importBackup:async json=>{const v=JSON.parse(json),cols=['programs','settings','sessions','issues','proposals','history','private'];
   if(!v.sessions||!Object.keys(v.sessions).length)throw new Error('Dosyada oturum kaydı yok.');
   const mi=F.doc(fs,'meta','import');if(!(await F.getDoc(mi)).exists())await F.setDoc(mi,{open:true,by:me.uid,at:F.serverTimestamp()});
   const ops=[];cols.forEach(c=>Object.entries(v[c]||{}).forEach(([id,d])=>ops.push([c,id,d])));
   for(let i=0;i<ops.length;i+=400){const b=F.writeBatch(fs);ops.slice(i,i+400).forEach(([c,id,d])=>b.set(F.doc(fs,c,id),d));await b.commit()}
   await F.updateDoc(mi,{open:false,count:ops.length,closedAt:F.serverTimestamp()});return ops.length}};
 window.__resolveReady({db,user,downloads:dl,desktop:null});
});
