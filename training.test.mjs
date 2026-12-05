import test from 'node:test';
import assert from 'node:assert/strict';
import {createStore} from './state.js';
import {renderManualAgriculture} from './manual-agriculture.js';
import {mergeUSAgriPrograms,filterUSAgriPrograms,renderUSAgricultureMasters} from './us-agriculture-masters.js';
import {US_TRAINING_PROGRAMS,usTrainingHref} from './us-training-programs.js';
const catalog=[{id:'course-test',school:'Kurum',program:'Bağcılık sertifikası',usState:'California',city:'Napa',content:'Saha eğitimi',area:'Bağcılık',sources:[]}];
test('training overrides are separate from master records and survive reload, backup and deletion restoration',()=>{
 const m=new Map(),storage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)},s=createStore({storage});
 s.saveUSAgriProgram('master-test',{notes:'Master özel not'});s.saveUSTrainingProgram('course-test',{notes:'Kurs özel not',deleted:true});
 const copy=createStore({storage});assert.equal(copy.getState().usAgriPrograms[0].notes,'Master özel not');
 assert.equal(mergeUSAgriPrograms(copy.getState().usTrainingPrograms,catalog).length,0);
 const other=createStore({storage:null});other.importBackup(copy.exportBackup());other.saveUSTrainingProgram('course-test',{deleted:false});
 assert.equal(mergeUSAgriPrograms(other.getState().usTrainingPrograms,catalog)[0].notes,'Kurs özel not');
 const old=other.exportBackup();delete old.state.usTrainingPrograms;other.importBackup(old);assert.deepEqual(other.getState().usTrainingPrograms,[]);
});
test('training card opens course list and generic renderer filters area and location without master records',()=>{
 const c={id:'card',title:'Amerikada eğitim programları',description:'',notes:''};assert.match(renderManualAgriculture([c]),/study=us-training/);
 assert.match(renderManualAgriculture([{...c,title:'Şarap ve büyükbaş',trainingLink:true}]),/study=us-training/);
 const rows=mergeUSAgriPrograms([],catalog);assert.equal(filterUSAgriPrograms(rows,{usState:'California',city:'Napa',application:'all',area:'Bağcılık'}).length,1);
 assert.equal(filterUSAgriPrograms(rows,{usState:'all',application:'all',area:'Büyükbaş'}).length,0);
 const html=renderUSAgricultureMasters(null,[],{usState:'all',application:'all'},new Set(),{},{training:true,catalog,href:usTrainingHref});
 assert.match(html,/şarap ve büyükbaş eğitimleri/);assert.match(html,/usm-filter-area/);assert.ok(!html.includes('Angelo State'));
 assert.match(usTrainingHref(null,{area:'Bağcılık',city:'Napa'}),/trainingArea=/);
});

test('published courses have distinct IDs, explicit production content and official source and application URLs',()=>{
 assert.equal(new Set(US_TRAINING_PROGRAMS.map(p=>p.id)).size,US_TRAINING_PROGRAMS.length);
 assert.ok(US_TRAINING_PROGRAMS.length>=25);
 for(const p of US_TRAINING_PROGRAMS){
  for(const key of ['school','program','usState','city','duration','format','entry','transition','timing','contact','content','researchNotes'])assert.ok(p[key],p.id+' '+key);
  assert.ok(p.sources.length);for(const u of [p.programUrl,p.applicationUrl,...p.sources.map(s=>s[1])])assert.equal(new URL(u).protocol,'https:');
 }
});
