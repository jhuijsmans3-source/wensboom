import assert from 'node:assert/strict';
import test from 'node:test';
import { getProgress, statuses, validateConfig } from '../app/progress.ts';

test('unknown, zero, partial, complete, surplus and zero target', () => {
  assert.equal(getProgress(null, 100).percent, null);
  assert.equal(getProgress(8, null).percent, null);
  assert.equal(getProgress(0, 100).percent, 0);
  assert.equal(getProgress(25, 100).percent, 25);
  assert.equal(getProgress(2, 16).percent, 12.5);
  assert.deepEqual(getProgress(10, 10), { complete: true, percent: 100, extra: 0 });
  assert.deepEqual(getProgress(12, 10), { complete: true, percent: 100, extra: 2 });
  assert.deepEqual(getProgress(0, 0), { complete: true, percent: 100, extra: 0 });
});

test('config validates campaign status, counts and calendar date', () => {
  const config = { edition: 2026, deadline: '2026-12-17', receivedGifts: null, totalWishes: null };
  for (const status of statuses) assert.equal(validateConfig({ ...config, status }).status, status);
  assert.throws(() => validateConfig({ ...config, status: 'wrong' }));
  assert.throws(() => validateConfig({ ...config, status: 'active', deadline: '2026-02-30' }));
  for (const receivedGifts of [-1, 1.5, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => validateConfig({ ...config, status: 'active', receivedGifts }));
  }
  const wishes = { ...config, status: 'preparation', totalWishes: 16 };
  assert.equal(validateConfig({ ...wishes, filledWishes: 2 }).filledWishes, 2);
  assert.equal(validateConfig({ ...wishes, inProgressWishes: 7 }).inProgressWishes, 7);
  assert.throws(() => validateConfig({ ...wishes, filledWishes: 17 }));
  assert.throws(() => validateConfig({ ...wishes, filledWishes: -1 }));
  assert.throws(() => validateConfig({ ...wishes, inProgressWishes: 17 }));
  assert.throws(() => validateConfig({ ...wishes, inProgressWishes: -1 }));
});
