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

import {EU_TRAINING_PROGRAMS,euTrainingHref} from './eu-training-programs.js';
test('Europe catalog retains countries, filters country and keeps its private records separate',()=>{
 const seeds=[{...catalog[0],id:'eu-one',country:'İtalya',usState:'Toscana',city:'Siena'},{...catalog[0],id:'eu-two',country:'İspanya',usState:'La Rioja',city:'Logroño'}];
 const s=createStore({storage:null});s.saveUSTrainingProgram('course-test',{notes:'ABD özel'});s.saveEUTrainingProgram('eu-one',{notes:'Avrupa özel',deleted:true});
 assert.equal(mergeUSAgriPrograms(s.getState().euTrainingPrograms,seeds).length,1);
 const copy=createStore({storage:null});copy.importBackup(s.exportBackup());copy.saveEUTrainingProgram('eu-one',{deleted:false});
 const rows=mergeUSAgriPrograms(copy.getState().euTrainingPrograms,seeds);assert.equal(rows[0].country,'İtalya');
 assert.equal(filterUSAgriPrograms(rows,{country:'İspanya',usState:'all',application:'all'}).length,1);
 assert.equal(copy.getState().usTrainingPrograms[0].notes,'ABD özel');
 const html=renderUSAgricultureMasters(null,[],{country:'all',usState:'all',application:'all'},new Set(),{},{training:true,europe:true,catalog:seeds,href:euTrainingHref});
 assert.match(html,/Avrupa’da şarap/);assert.match(html,/usm-filter-country/);assert.match(html,/İtalya/);assert.ok(!html.includes('YALNIZ ABD'));
 const old=copy.exportBackup();delete old.state.euTrainingPrograms;copy.importBackup(old);assert.deepEqual(copy.getState().euTrainingPrograms,[]);
});
test('card creation is a dialog in edit mode and card menus are absent outside edit mode',()=>{
 const card={id:'europe-card',title:'Avrupa’da şarap ve büyükbaş eğitimleri',description:'',notes:''};
 const normal=renderManualAgriculture([card]);assert.match(normal,/study=eu-training/);assert.ok(!normal.includes('manual-card-menu'));assert.ok(!normal.includes('card-add-open'));
 const editing=renderManualAgriculture([card],'agriculture',true);assert.match(editing,/<dialog id="card-add-dialog"/);assert.match(editing,/agriculture-card-description/);assert.match(editing,/manual-card-menu/);
 assert.ok(editing.indexOf('card-add-open')<editing.indexOf('data-action="cards-edit"'));
 assert.match(renderManualAgriculture([{...card,title:'Başka başlık',euTrainingLink:true}]),/study=eu-training/);
});

test('Europe public catalog includes country, teaching language and verified source URLs',()=>{
 assert.equal(new Set(EU_TRAINING_PROGRAMS.map(p=>p.id)).size,EU_TRAINING_PROGRAMS.length);
 assert.ok(EU_TRAINING_PROGRAMS.some(p=>p.country==='İtalya'));assert.ok(EU_TRAINING_PROGRAMS.some(p=>p.country==='İspanya'));
 for(const p of EU_TRAINING_PROGRAMS){
  for(const key of ['country','usState','city','language','entry','transition','timing','format','duration','content'])assert.ok(p[key],p.id+' '+key);
  assert.ok(p.sources.length);for(const u of [p.programUrl,p.applicationUrl,...p.sources.map(s=>s[1])])assert.ok(['https:','http:'].includes(new URL(u).protocol));
 }
});
