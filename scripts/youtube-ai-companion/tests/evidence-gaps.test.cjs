'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const T = require('../transcript.js');
const result = (start, end) => JSON.stringify({claims:[], segments:[{category:'sponsor',start,end,evidence:['cue-0','cue-1']}]});
test('distant evidence cannot authorize skipping uncited content', () => {
  const cues = T.normalize([{start:0,end:3,text:'Sponsor'},{start:30,end:33,text:'Sponsor'}]);
  assert.throws(() => T.validate(result(1,32), cues), /uncited gap/);
});
test('adjacent evidence can cover a continuous segment', () => {
  const cues = T.normalize([{start:0,end:3,text:'Sponsor'},{start:3,end:6,text:'Offer'}]);
  assert.equal(T.validate(result(1,5), cues).segments.length, 1);
});
