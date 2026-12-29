import test from 'node:test';
import assert from 'node:assert/strict';
import { createZip } from '../zip.js';

test('batch ZIP uses valid ZIP signatures, UTF-8 names, and central directory',async()=>{
  const blob=createZip([{name:'a.txt',text:'hello'},{name:'notes.txt',text:'🌱'}]);
  assert.equal(blob.type,'application/zip');
  const bytes=new Uint8Array(await blob.arrayBuffer());
  const view=new DataView(bytes.buffer);
  const decode=new TextDecoder(),crc32=data=>{let crc=0xffffffff;for(const byte of data){crc^=byte;for(let bit=0;bit<8;bit++)crc=(crc&1)?(crc>>>1)^0xedb88320:crc>>>1}return (crc^0xffffffff)>>>0};let offset=0;
  for(const expected of [{name:'a.txt',text:'hello'},{name:'notes.txt',text:'🌱'}]){assert.equal(view.getUint32(offset,true),0x04034b50);assert.equal(view.getUint16(offset+8,true),0,'entries are stored without compression');const size=view.getUint32(offset+18,true),nameLength=view.getUint16(offset+26,true),extraLength=view.getUint16(offset+28,true),name=decode.decode(bytes.subarray(offset+30,offset+30+nameLength)),dataStart=offset+30+nameLength+extraLength,data=bytes.subarray(dataStart,dataStart+size);assert.equal(name,expected.name);assert.equal(decode.decode(data),expected.text);assert.equal(view.getUint32(offset+14,true),crc32(data),'entry CRC matches content');offset=dataStart+size}
  assert.equal(view.getUint32(offset,true),0x02014b50,'central directory starts after local entries');assert.equal(view.getUint32(bytes.length-22,true),0x06054b50);assert.equal(view.getUint16(bytes.length-12,true),2,'archive lists two files');
});
