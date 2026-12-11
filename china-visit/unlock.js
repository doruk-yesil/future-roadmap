import {loadKey,rememberKey,forgetKey} from './key-store.js';
const form=document.querySelector('#gate-form');
const field=document.querySelector('#access-code');
const feedback=document.querySelector('#gate-status');
const button=form.querySelector('button');
const decode=(s)=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),ch=>ch.charCodeAt(0));
let response;
function encrypted(){
 return response??=fetch('./plan.enc.json?v=20261211-domestic-flights').then(res=>{
  if(!res.ok)throw new Error('Network error');return res.json();
 }).catch(err=>{response=null;throw err;});
}
async function unlock(key){
 const p=await encrypted();
 if(p.v!==1)throw new Error('Unsupported version');
 const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(p.iv)},key,decode(p.data));
 return new TextDecoder().decode(bytes);
}
function show(html){document.open();document.write(html);document.close();}
function tell(text,error=false){feedback.textContent=text;feedback.classList.toggle('error',error);}
form.addEventListener('submit',async event=>{
 event.preventDefault();
 if(button.disabled)return;
 button.disabled=true;tell('Plan açılıyor…');
 try{
  const code=field.value.trim();
  if(!/^[A-Za-z0-9_-]{43}$/.test(code))throw new Error('Invalid code');
  const key=await crypto.subtle.importKey('raw',decode(code),{name:'AES-GCM'},false,['decrypt']);
  const html=await unlock(key);
  if(document.querySelector('#remember').checked){
   try{await rememberKey(key);}catch{/* Browser may decline persistent storage. */}
  }else{try{await forgetKey();}catch{}}
  field.value='';show(html);
 }catch(err){
  tell(err.name==='OperationError'||err.message==='Invalid code'?'Erişim kodu doğru değil.':'Plan açılamadı. Bağlantıyı kontrol edip tekrar dene.',true);
  field.focus();field.select();
 }finally{button.disabled=false;}
});
(async()=>{
 try{
  const key=await loadKey();
  if(key){try{show(await unlock(key));return;}catch(err){if(err.name==='OperationError'){try{await forgetKey();}catch{}}}}
 }catch{}
 form.hidden=false;tell('');
})();
