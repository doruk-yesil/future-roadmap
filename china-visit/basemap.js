'use strict';
window.addFutureStreetBasemap=(map)=>{
 const hint=document.createElement('div');
 hint.className='hint';
 hint.hidden=true;
 hint.setAttribute('role','status');
 hint.textContent='Sokak haritası yüklenemedi. Rota, firma pinleri ve kıyı haritası çalışmaya devam ediyor.';
 map.getContainer().parentElement.after(hint);
 map.whenReady(()=>{
  let layer,gl,timer,ready=false;
  const fallback=()=>{
    ready=false;
    if(layer?.getContainer())layer.getContainer().style.visibility='hidden';
    hint.hidden=false;
  };
  const reveal=()=>{
    ready=true;
    clearTimeout(timer);
    layer.getContainer().style.visibility='visible';
    hint.hidden=true;
  };
  try {
   if(typeof L.maplibreGL!=='function')throw Error('Street renderer unavailable');
   layer=L.maplibreGL({
    style:'https://tiles.openfreemap.org/styles/liberty',
    attribution:'<a href="https://openfreemap.org/">OpenFreeMap</a> · <a href="https://www.openmaptiles.org/">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>',
    interactive:false
   }).addTo(map);
   gl=layer.getMaplibreMap();
   layer.getContainer().style.visibility='hidden';
   layer.getContainer().style.pointerEvents='none';
   gl.on('sourcedata',event=>{
    if(event.sourceId==='openmaptiles'&&event.sourceDataType==='content'&&event.tile?.state==='loaded')reveal();
   });
   gl.on('idle',()=>{
    if(gl.getSource('openmaptiles')&&gl.queryRenderedFeatures().length>0)reveal();
   });
   gl.on('webglcontextlost',fallback);
   timer=setTimeout(()=>{if(!ready)fallback();},12000);
  } catch {
   if(layer&&map.hasLayer(layer)&&layer.getContainer())map.removeLayer(layer);
   fallback();
  }
 });
};
