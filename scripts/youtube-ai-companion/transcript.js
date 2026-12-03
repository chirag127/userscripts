/* Pure transcript and evidence validation; shared by browser and tests. */
(function (root) {
  'use strict';
  const categories = ['sponsor', 'selfpromo', 'interaction', 'intro', 'outro', 'preview', 'hook', 'tangent', 'filler', 'chapter', 'highlight'];
  function normalize(rows) {
    if (!Array.isArray(rows) || !rows.length) throw new Error('No transcript cues found.');
    return rows.map((row, index) => {
      if (!row || typeof row !== 'object' || typeof row.start !== 'number' || typeof row.end !== 'number') throw new Error('Invalid transcript cue ' + index);
      const start = row.start, end = row.end;
      if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end <= start || typeof row.text !== 'string' || !row.text.trim()) throw new Error('Invalid transcript cue ' + index);
      return { id: 'cue-' + index, start, end, text: row.text.trim() };
    }).sort((a, b) => a.start - b.start);
  }
  function time(value) {
    if (typeof value !== 'string') throw new Error('Invalid timestamp');
    const stamp = value.trim().replace(',', '.');
    if (!/^\d+:\d{2}(?::\d{2})?(?:\.\d+)?$/.test(stamp)) throw new Error('Invalid timestamp');
    const parts = stamp.split(':').map(Number);
    if (parts.some(n => !Number.isFinite(n)) || parts.slice(1).some(n => n >= 60)) throw new Error('Invalid timestamp');
    const seconds = parts.reduce((total, n) => total * 60 + n, 0);
    if (!Number.isFinite(seconds)) throw new Error('Invalid timestamp');
    return seconds;
  }
  function captionText(text) {
    // Strip actual cue markup before decoding so escaped literal tags stay literal text.
    const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', lrm: '‎', rlm: '‏' };
    return text.replace(/<[^>]*>/g, '').replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp|lrm|rlm);/gi, (match, entity) => {
      if (entity[0] !== '#') return entities[entity.toLowerCase()];
      const code = entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2), 16) : Number(entity.slice(1));
      return code > 0 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff) ? String.fromCodePoint(code) : '�';
    });
  }
  function parse(text) {
    const input = text.trim();
    if (input.startsWith('[')) return normalize(JSON.parse(input));
    const rows = [];
    const lines = input.replace(/\r\n?/g, '\n').split('\n');
    for (let i = 0; i < lines.length; i++) {
      // Metadata blocks are not cues, even when their text contains a timing line.
      if (/^(?:NOTE(?:[ \t].*)?|STYLE|REGION)$/.test(lines[i].trim())) {
        while (i + 1 < lines.length && lines[i + 1].trim()) i++;
        continue;
      }
      if (!lines[i].includes('-->')) continue;
      const [start, rest] = lines[i].split('-->');
      const end = rest.trim().split(/\s+/)[0];
      const body = [];
      while (i + 1 < lines.length && lines[i + 1].trim()) body.push(lines[++i]);
      rows.push({ start: time(start), end: time(end), text: captionText(body.join(' ')) });
    }
    return normalize(rows);
  }
  function validate(text, cues) {
    const data = JSON.parse(text);
    const byId = new Map(cues.map(c => [c.id, c]));
    if (!data || !Array.isArray(data.claims) || !Array.isArray(data.segments)) throw new Error('Expected claims and segments arrays');
    function evidence(ids) {
      if (!Array.isArray(ids) || !ids.length || ids.some(id => !byId.has(id))) throw new Error('Missing or unknown evidence');
      return [...new Set(ids)];
    }
    const claims = data.claims.map(c => {
      if (typeof c.text !== 'string' || !c.text.trim()) throw new Error('Empty claim');
      return { text: c.text, evidence: evidence(c.evidence) };
    });
    const segments = data.segments.map(s => {
      const ids = evidence(s.evidence);
      const spans = ids.map(id => byId.get(id)).sort((a, b) => a.start - b.start);
      // Bounds alone are insufficient: distant citations must not authorize skipping the gap.
      let coveredUntil = s.start;
      for (const span of spans) {
        if (span.end <= coveredUntil) continue;
        if (span.start > coveredUntil) break;
        coveredUntil = span.end;
      }
      if (coveredUntil < s.end) throw new Error('Segment crosses an uncited gap');
      if (!categories.includes(s.category) || !Number.isFinite(s.start) || !Number.isFinite(s.end) || s.start < Math.min(...spans.map(c => c.start)) || s.end > Math.max(...spans.map(c => c.end)) || s.end <= s.start) throw new Error('Invalid segment bounds or category');
      return { category: s.category, start: s.start, end: s.end, evidence: ids };
    });
    return { claims, segments };
  }
  const api = { categories, normalize, parse, time, validate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.YacTranscript = api;
})(globalThis);
