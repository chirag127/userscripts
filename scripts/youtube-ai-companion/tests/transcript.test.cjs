const { test } = require('node:test');
const assert = require('node:assert/strict');
const t = require('../transcript.js');
const p = require('../providers.js');
test('parses VTT and SRT timestamps without executing markup', () => {
  assert.deepEqual(t.parse('WEBVTT\n\n00:01.000 --> 00:03.500\n<b>Hello</b>'), [{id:'cue-0',start:1,end:3.5,text:'Hello'}]);
  assert.equal(t.time('01:02:03,500'), 3723.5);
});
test('rejects empty or backwards transcript', () => {
  assert.throws(() => t.parse(''));
  assert.throws(() => t.normalize([{start:5,end:2,text:'x'}]));
});
test('rejects invented evidence and out-of-evidence segment bounds', () => {
  const cues=t.normalize([{start:1,end:3,text:'Sponsor'}]);
  assert.throws(() => t.validate(JSON.stringify({claims:[{text:'x',evidence:['missing']}],segments:[]}),cues));
  assert.throws(() => t.validate(JSON.stringify({claims:[],segments:[{category:'sponsor',start:0,end:3,evidence:['cue-0']}]}),cues));
  assert.equal(t.validate(JSON.stringify({claims:[{text:'Sponsor',evidence:['cue-0']}],segments:[]}),cues).claims.length,1);
});
test('rejects unsafe endpoints', () => {
  for(const url of ['http://example.com/v1','https://user:pass@example.com','https://example.com?key=secret']) assert.throws(()=>p.endpoint(url));
  assert.equal(p.endpoint('http://localhost:1337/v1/'),'http://localhost:1337/v1');
});
test('fallback preserves order and never carries a key to another endpoint', async () => {
  const seen=[];
  const result=await p.complete({providers:[{id:'local',type:'g4f',endpoint:'http://localhost:1337/v1'},{id:'custom',type:'openai',endpoint:'https://example.com/v1',model:'chosen'}],messages:[],getKey:async e=>e.includes('localhost')?'local-secret':'',request:async r=>{seen.push(r);return seen.length===1?{status:503,text:''}:{status:200,text:JSON.stringify({choices:[{message:{content:'ok'}}]})};}});
  assert.equal(result.provider,'custom');
  assert.equal(JSON.parse(seen[0].body).model,'auto');
  assert.equal(seen[0].headers.Authorization,'Bearer local-secret');
  assert.equal(seen[1].headers.Authorization,undefined);
});
test('cancellation does not fall through to another provider',async()=>{
  const controller=new AbortController();controller.abort();
  await assert.rejects(p.complete({providers:[{id:'x',type:'g4f',endpoint:'http://localhost:1337/v1'}],signal:controller.signal}),/Cancelled/);
});
