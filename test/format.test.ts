import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatNote, toCsv } from '../src/format.ts';

test('formats a tagged note', () => {
  assert.equal(formatNote({ id: 2, text: 'call Sam', tag: 'work' }), '2. call Sam [work]');
});

test('writes a CSV header and rows', () => {
  assert.equal(toCsv([{ id: 1, text: 'tea', tag: '' }]), 'id,text,tag\n1,tea,');
});
