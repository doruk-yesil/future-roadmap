const DB='future-china-visit-access-v1', STORE='keys', SLOT='owner';
async function open(){
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open(DB,1);
  request.onupgradeneeded=()=>request.result.createObjectStore(STORE);
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error);
  request.onblocked=()=>reject(new Error('Storage is blocked'));
 });
}
async function transact(mode,action){
 const db=await open();
 try{return await new Promise((resolve,reject)=>{
   const tx=db.transaction(STORE,mode), request=action(tx.objectStore(STORE));
   tx.oncomplete=()=>resolve(request.result);
   tx.onerror=()=>reject(tx.error);
   tx.onabort=()=>reject(tx.error);
  });}finally{db.close();}
}
export const loadKey=()=>transact('readonly',s=>s.get(SLOT));
export const rememberKey=(key)=>transact('readwrite',s=>s.put(key,SLOT));
export const forgetKey=()=>transact('readwrite',s=>s.delete(SLOT));
