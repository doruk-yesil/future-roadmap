(async()=>{
 const { forgetKey }=await import('./key-store.js');
 document.querySelector('#lock-plan').addEventListener('click',async event=>{
  const button=event.currentTarget;
  button.disabled=true;
  try{await forgetKey();location.reload();}
  catch{button.disabled=false;button.textContent='Kilitlenemedi; yeniden dene';}
 });
})();
