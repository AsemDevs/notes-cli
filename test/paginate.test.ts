import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pageCount, paginate } from '../src/paginate.ts';

test('returns a full first page', () => {
  assert.deepEqual(paginate([1, 2, 3, 4, 5], 1, 2), [1, 2]);
});

test('counts pages', () => {
  assert.equal(pageCount(25, 10), 3);
});
