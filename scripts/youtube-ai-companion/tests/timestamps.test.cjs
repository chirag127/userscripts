'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { time } = require('../transcript.js');
test('rejects malformed timestamp fields rather than silently shifting evidence', () => {
  for (const stamp of ['1:', ':01', '1:60', '1:99:00', '1:2', '1e2:00', '1.5:00', '-1:00', 'Infinity:00']) {
    assert.throws(() => time(stamp), /Invalid timestamp/, stamp);
  }
});
test('accepts long minute timestamps and fractional seconds', () => {
  assert.equal(time('120:01.125'), 7201.125);
  assert.equal(time('01:02:03,500'), 3723.5);
});
