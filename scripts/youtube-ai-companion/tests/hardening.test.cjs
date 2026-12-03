'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const P = require('../providers.js');
const T = require('../transcript.js');
const providers = [
  {id:'first',type:'g4f',endpoint:'http://localhost:1337/v1'},
  {id:'second',type:'openai',endpoint:'https://example.com/v1',model:'chosen'}
];
const response = () => ({status:200,text:JSON.stringify({choices:[{message:{content:'ok'}}]})});
for (const stage of ['key', 'request', 'validate']) {
  test('cancellation settles a stalled ' + stage + ' without fallback', async () => {
    const controller = new AbortController();
    let started;
    const ready = new Promise(resolve => { started = resolve; });
    const stall = () => { started(); return new Promise(() => {}); };
    let requests = 0;
    const pending = P.complete({providers,messages:[],signal:controller.signal,
      getKey: stage === 'key' ? stall : async () => '',
      request: () => { requests++; return stage === 'request' ? stall() : response(); },
      validate: stage === 'validate' ? stall : x => x});
    await ready;
    controller.abort();
    await assert.rejects(pending, /Cancelled/);
    assert.equal(requests, stage === 'key' ? 0 : 1);
  });
}
test('async validation failure advances fallback and resolves the value', async () => {
  let calls = 0;
  const result = await P.complete({providers,messages:[],getKey:async () => '',request:response,
    validate:async text => { if (++calls === 1) throw new Error('invalid'); return {text}; }});
  assert.equal(result.provider, 'second');
  assert.deepEqual(result.value, {text:'ok'});
});
test('missing and nonnumeric HTTP statuses do not count as success', async () => {
  for (const status of [undefined, NaN, '200', null]) {
    let calls = 0;
    const result = await P.complete({providers,messages:[],getKey:async () => '',
      request:() => ++calls === 1 ? {...response(),status} : response()});
    assert.equal(result.provider, 'second');
  }
});
test('caption markup is stripped before entities are decoded', () => {
  const cues = T.parse('WEBVTT\n\n00:01.000 --> 00:03.000\n<b>A &amp; B</b> &lt;i&gt; &#x1f600; &#39;');
  assert.equal(cues[0].text, "A & B <i> 😀 '");
});
test('VTT metadata timing lines cannot become evidence', () => {
  const cues = T.parse('WEBVTT\n\nNOTE ignored\n00:00.000 --> 00:59.000\nNot evidence\n\n00:01.000 --> 00:02.000\nActual caption');
  assert.equal(cues.length, 1);
  assert.equal(cues[0].text, 'Actual caption');
});
test('CR-only captions preserve cue boundaries', () => {
  const cues = T.parse('1\r00:01,000 --> 00:02,000\rFirst\r\r2\r00:03,000 --> 00:04,000\rSecond');
  assert.equal(cues.length, 2);
});
test('cue normalization rejects coercible invalid timing values', () => {
  for (const start of [null, '', false, '1', [], {}]) {
    assert.throws(() => T.normalize([{start,end:3,text:'caption'}]), /Invalid transcript cue/);
  }
  assert.throws(() => T.normalize([null]), /Invalid transcript cue/);
});
test('timestamp conversion rejects overflow and nonstring input', () => {
  assert.throws(() => T.time('9'.repeat(308) + ':00'), /Invalid timestamp/);
  assert.throws(() => T.time(null), /Invalid timestamp/);
});
