import test from 'node:test';
import assert from 'node:assert/strict';
import { STORAGE_VERSION, initializeStorage, getRaw, getJSON, setRaw, setJSON, exportLocalData, importLocalData, clearLocalData } from '../storage.js';

class MemoryStorage{
  values=new Map();get length(){return this.values.size}key(index){return [...this.values.keys()][index]??null}getItem(key){return this.values.get(String(key))??null}setItem(key,value){this.values.set(String(key),String(value))}removeItem(key){this.values.delete(String(key))}clear(){this.values.clear()}
}
function withStorage(callback){const previous=Object.getOwnPropertyDescriptor(globalThis,'localStorage'),fake=new MemoryStorage();Object.defineProperty(globalThis,'localStorage',{configurable:true,value:fake});try{callback(fake)}finally{if(previous)Object.defineProperty(globalThis,'localStorage',previous);else delete globalThis.localStorage}}

test('storage initialization migrates existing preferences into the versioned namespace',()=>withStorage(storage=>{
  storage.setItem('textkit-draft','draft text');storage.setItem('textkit-favorites','["uppercase"]');storage.setItem('textkit-theme','dark');
  assert.equal(initializeStorage(),true);assert.equal(getRaw('draft'),'draft text');assert.deepEqual(getJSON('favorites',[]),['uppercase']);assert.equal(getRaw('theme'),'dark');assert.equal(getRaw('schema'),String(STORAGE_VERSION));assert.equal(storage.getItem('textkit-draft'),null);
}));

test('corrupted JSON and wrong-shaped values recover to safe defaults; imports validate before applying',()=>withStorage(storage=>{
  initializeStorage();storage.setItem('textkit:v2:favorites','broken');assert.deepEqual(getJSON('favorites',[]),[]);storage.setItem('textkit:v2:documents','{}');assert.deepEqual(getJSON('documents',[]),[]);setJSON('documents',[{id:'a',title:'A',text:'hello'}]);setRaw('draft','hello');const backup=exportLocalData();assert.equal(backup.version,STORAGE_VERSION);assert.deepEqual(JSON.parse(backup.items.documents),[{id:'a',title:'A',text:'hello'}]);
  assert.throws(()=>importLocalData({version:2,items:{sessions:'{broken'}}),/Invalid stored data/u);
  assert.throws(()=>importLocalData({version:2,items:{draft:'must stay',favorites:'{}'}}),/Expected an array/u);assert.equal(getRaw('draft'),'hello','failed validation must not partially replace existing values');
  assert.equal(importLocalData({version:2,items:{draft:'restored',documents:'[{"id":"b","title":"B","text":"new"}]'}}),true);assert.equal(getRaw('draft'),'restored');assert.deepEqual(getJSON('documents',[]),[{id:'b',title:'B',text:'new'}]);
}));

test('clear data removes only TextKit-owned versioned keys',()=>withStorage(storage=>{
  initializeStorage();setRaw('draft','text');storage.setItem('another-app','leave me');assert.equal(clearLocalData(),true);assert.equal(getRaw('draft'),null);assert.equal(storage.getItem('another-app'),'leave me');
}));
