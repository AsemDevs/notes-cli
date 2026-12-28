import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseArgs } from '../src/args.ts';

test('splits words and flags', () => {
  assert.deepEqual(parseArgs(['add', 'oat', 'milk', '--tag=home']), {
    command: 'add',
    words: ['oat', 'milk'],
    flags: { tag: 'home' },
  });
});
