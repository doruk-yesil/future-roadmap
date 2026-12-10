(() => {
 const button=document.querySelector('#lock-plan');
 const feedback=document.querySelector('#lock-feedback');
 if(!button||!feedback)return;
 button.addEventListener('click',async ()=>{
  if(!window.confirm('Planı kilitlemek istediğine emin misin?\nTekrar açmak için erişim kodu gerekir.'))return;
  button.disabled=true;
  feedback.hidden=true;
  try {
   const {forgetKey}=await import('./key-store.js');
   await forgetKey();
   location.reload();
  } catch {
   button.disabled=false;
   feedback.textContent='Kilitlenemedi. Tekrar dene.';
   feedback.hidden=false;
  }
 });
})();
