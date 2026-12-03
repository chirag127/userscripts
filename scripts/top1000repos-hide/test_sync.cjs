const {readFileSync}=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const source=readFileSync(require('node:path').join(__dirname,'top1000repos-hide.user.js'),'utf8');
const files={};
function device(id, ids=[]) {
 const storage=new Map([['repo_id_blacklist',JSON.stringify(ids)]]);
 const cfg={enabled:true,token:'test-only',gist:'a'.repeat(32)};
 let api, reloads=0, requests=0;
 const ctx={console,window:{addEventListener:()=>{}},crypto:{randomUUID:()=>id},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},GM_getValue:()=>cfg,GM_registerMenuCommand:()=>{},GM_setValue:()=>{},navigator:{locks:{request:async(_,fn)=>fn()}},document:{body:{},querySelectorAll:()=>[]},MutationObserver:class{observe(){}},setInterval:()=>{},location:{reload:()=>reloads++},GM_xmlhttpRequest:r=>{requests++;if(r.method==='PATCH')Object.assign(files,JSON.parse(r.data).files);r.onload({status:200,responseText:JSON.stringify({public:false,files:structuredClone(files)})});}};
 vm.createContext(ctx);
 vm.runInContext(source.replace('  sync();\n})();','  globalThis.testAPI = {sync, capture, state, merge, validate};\n})();'),ctx);
 api=ctx.testAPI;
 return {sync:api.sync,api,cfg,storage,ids:()=>JSON.parse(storage.get('repo_id_blacklist')),set:ids=>storage.set('repo_id_blacklist',JSON.stringify(ids)),requests:()=>requests};
}
(async()=>{
 const a=device('A',[1]),b=device('B',[2]);
 a.api.capture(a.api.state());b.api.capture(b.api.state());
 await Promise.all([a.sync(),b.sync()]);await a.sync();await b.sync();
 assert.deepEqual(a.ids(),[1,2]);assert.deepEqual(b.ids(),[1,2]);
 a.set([2]);await a.sync();await b.sync();assert.deepEqual(b.ids(),[2],'unhide must propagate');
 b.set([1,2]);await b.sync();await a.sync();assert.deepEqual(a.ids(),[1,2],'later rehide must win');
 a.cfg.enabled=false;const count=a.requests();await a.sync();assert.equal(a.requests(),count,'disabled sync makes no request');
 assert.throws(()=>a.api.validate({version:1,events:{1:{hidden:true,clock:-1,device:'bad'}}}));
 files['top1000repos-device-broken.json']={content:'bad json'};
 b.set([1,2,3]);await b.sync();assert.deepEqual(b.ids(),[1,2,3],'malformed cloud preserves local data');
 assert.equal(Object.keys(files).length,3,'one independently patched file per device');
 console.log('PASS: concurrent device merge, unhide, rehide, opt-out, validation, malformed-cloud preservation');
})().catch(e=>{console.error(e);process.exitCode=1;});
