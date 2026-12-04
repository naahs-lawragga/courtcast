import assert from 'node:assert/strict';
import fs from 'node:fs';
const page=fs.readFileSync('index.html','utf8');
const filename='courtcast-ball-v12.6.png';
const png=fs.readFileSync(filename);
function crc32(data){let c=0xffffffff;for(const b of data){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}return(c^0xffffffff)>>>0}
function checkPng(buffer){assert.equal(buffer.subarray(0,8).toString('hex'),'89504e470d0a1a0a');let offset=8,types=[];while(offset+12<=buffer.length){const len=buffer.readUInt32BE(offset),type=buffer.toString('ascii',offset+4,offset+8);assert.ok(offset+12+len<=buffer.length,'Truncated PNG '+type);assert.equal(crc32(buffer.subarray(offset+4,offset+8+len)),buffer.readUInt32BE(offset+8+len),'Bad PNG CRC: '+type);types.push(type);offset+=len+12;if(type==='IEND')break;}assert.equal(types.at(-1),'IEND');assert.equal(offset,buffer.length);assert.ok(types.includes('tRNS'),'Expected transparent background')}
checkPng(png);
assert.ok(page.includes('class="ball" src="./'+filename+'"'));
assert.ok(page.includes('rel="icon" type="image/png" sizes="72x72" href="./'+filename+'"'));
const inline=[...page.matchAll(/<image href="(data:image\/png;base64,[^"]+)"/g)].map(x=>x[1]);
assert.equal(inline.length,3,'Expected court, release and waiting basketballs');
for(const uri of inline){const encoded=uri.split(',')[1];checkPng(Buffer.from(encoded,'base64'));assert.deepEqual(Buffer.from(encoded,'base64'),png)}
assert.equal((page.match(/class="latest">Current/g)||[]).length,1);
console.log('CourtCast PNG and SVG image references verified.');
