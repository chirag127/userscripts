/* Provider transport shared by the userscript and Node tests. No credentials in page storage. */
(function (root) {
  'use strict';
  function endpoint(value) {
    const u = new URL(value);
    if (u.username || u.password || u.search || u.hash) throw new Error('Use an endpoint without credentials, query, or fragment.');
    if (u.protocol !== 'https:' && !(u.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname))) throw new Error('Use HTTPS, or HTTP on loopback only.');
    return u.href.replace(/\/+$/, '');
  }
  function normalize(providers) {
    if (!Array.isArray(providers) || !providers.length) throw new Error('Configure at least one provider.');
    const ids = new Set();
    return providers.map(p => {
      if (!p || typeof p.id !== 'string' || !p.id.trim() || ids.has(p.id)) throw new Error('Provider IDs must be unique and nonempty.');
      ids.add(p.id);
      if (!['g4f', 'openai'].includes(p.type)) throw new Error('Unknown provider type.');
      const model = String(p.model || (p.type === 'g4f' ? 'auto' : '')).trim();
      if (!model) throw new Error('Choose a model for each custom provider.');
      return { id: p.id, type: p.type, endpoint: endpoint(p.endpoint), model, enabled: p.enabled !== false };
    });
  }
  // Race each asynchronous boundary against cancellation, even if a dependency ignores it.
  function cancellable(operation, signal) {
    if (signal?.aborted) return Promise.reject(new Error('Cancelled'));
    return new Promise((resolve, reject) => {
      const finish = fn => value => {
        signal?.removeEventListener('abort', abort);
        fn(value);
      };
      const abort = () => finish(reject)(new Error('Cancelled'));
      signal?.addEventListener('abort', abort, { once: true });
      Promise.resolve().then(() => {
        if (signal?.aborted) throw new Error('Cancelled');
        return operation();
      }).then(finish(resolve), finish(reject));
    });
  }
  async function complete({ providers, messages, getKey, request, signal, validate = x => x }) {
    const failures = [];
    for (const p of normalize(providers).filter(p => p.enabled)) {
      if (signal?.aborted) throw new Error('Cancelled');
      try {
        // A key is bound to the exact endpoint, never carried across fallback hosts.
        const key = await cancellable(() => getKey(p.endpoint), signal);
        if (signal?.aborted) throw new Error('Cancelled');
        const result = await cancellable(() => request({ url: p.endpoint + '/chat/completions', signal,
          headers: { 'Content-Type': 'application/json', ...(key ? { Authorization: 'Bearer ' + key } : {}) },
          body: JSON.stringify({ model: p.model, messages, stream: false }) }), signal);
        if (signal?.aborted) throw new Error('Cancelled');
        if (!result || !Number.isInteger(result.status)) throw new Error('Invalid response status');
        if (result.status < 200 || result.status >= 300) throw new Error('HTTP ' + result.status);
        const data = JSON.parse(result.text);
        if (data.choices?.[0]?.finish_reason === 'length') throw new Error('Output truncated');
        const text = data.choices?.[0]?.message?.content;
        if (typeof text !== 'string' || !text.trim()) throw new Error('Empty response');
        const value = await cancellable(() => validate(text), signal);
        if (signal?.aborted) throw new Error('Cancelled');
        return { provider: p.id, value, failures };
      } catch (error) {
        if (signal?.aborted) throw new Error('Cancelled');
        // Do not expose response bodies, keys, or provider-supplied error messages.
        failures.push({ provider: p.id, error: /^HTTP \d+$/.test(error?.message) ? error.message : 'Request or response validation failed' });
      }
    }
    throw new Error('No provider succeeded. ' + failures.map(f => f.provider + ': ' + f.error).join('; '));
  }
  const api = { endpoint, normalize, complete };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.YacProviders = api;
})(globalThis);
