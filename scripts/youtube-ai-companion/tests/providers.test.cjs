'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const P = require('../providers.js');
const providers = [
  { id: 'first', type: 'g4f', endpoint: 'http://localhost:1337/v1' },
  { id: 'second', type: 'openai', endpoint: 'https://example.com/v1', model: 'chosen' }
];
test('cancellation during credential lookup sends no request', async () => {
  const controller = new AbortController();
  let calls = 0;
  await assert.rejects(P.complete({ providers, messages: [], signal: controller.signal,
    getKey: async () => { controller.abort(); return ''; },
    request: async () => { calls++; } }), /Cancelled/);
  assert.equal(calls, 0);
});
test('non-Error failures still allow fallback without leaking data', async () => {
  let calls = 0;
  const result = await P.complete({ providers, messages: [], getKey: async () => '',
    request: async () => { if (++calls === 1) throw null; return response('ok'); } });
  assert.equal(result.provider, 'second');
});
const response = content => ({ status: 200, text: JSON.stringify({ choices: [{ message: { content } }] }) });
test('invalid structured output triggers the next configured provider', async () => {
  let calls = 0;
  const result = await P.complete({ providers, messages: [], getKey: async () => '',
    request: async () => response(++calls === 1 ? 'not JSON' : '{"ok":true}'), validate: JSON.parse });
  assert.equal(calls, 2);
  assert.equal(result.provider, 'second');
  assert.deepEqual(result.value, { ok: true });
});
test('disabled providers receive neither credentials nor requests', async () => {
  const seen = [];
  const result = await P.complete({ providers: providers.map((p, i) => ({ ...p, enabled: i !== 0 })), messages: [],
    getKey: async endpoint => { seen.push(endpoint); return ''; }, request: async () => response('ok') });
  assert.equal(result.provider, 'second');
  assert.deepEqual(seen, ['https://example.com/v1']);
});
test('provider failures do not expose response bodies or thrown secrets', async () => {
  await assert.rejects(P.complete({ providers, messages: [], getKey: async () => '',
    request: async () => { throw new Error('private-token-123'); } }), error => {
      assert.equal(error.message.includes('private-token-123'), false);
      assert.match(error.message, /No provider succeeded/);
      return true;
    });
});
test('truncated completions are rejected instead of displayed', async () => {
  let calls = 0;
  const result = await P.complete({ providers, messages: [], getKey: async () => '', request: async () => {
    if (++calls === 1) return { status: 200, text: JSON.stringify({ choices: [{ finish_reason: 'length', message: { content: 'partial' } }] }) };
    return response('complete');
  } });
  assert.equal(result.value, 'complete');
  assert.equal(result.failures.length, 1);
});
