import assert from 'node:assert/strict';
import test from 'node:test';
import { formatBookmark, normalizeUrl, parseStoredBookmarks } from '../src/lib/bookmarks.js';

test('URLs with and without https normalize to the same saved value', () => {
  assert.equal(normalizeUrl('https://www.example.com'), 'https://www.example.com/');
  assert.equal(normalizeUrl('www.example.com'), 'https://www.example.com/');
});

test('empty, corrupted, legacy, and non-array storage values recover as an empty list', () => {
  for (const rawValue of [null, '', '{broken', '"legacy value"', '{"bookmarks":[]}', '42']) {
    assert.deepEqual(parseStoredBookmarks(rawValue), []);
  }
});

test('storage loading retains only valid bookmark objects', () => {
  const rawValue = JSON.stringify([
    { url: 'www.example.com', slug: 'mona-7fk2' },
    { url: 'javascript:alert(1)', slug: 'mona-abcd' },
    { url: 'https://example.com', slug: 'invalid' },
    'legacy entry',
  ]);

  assert.deepEqual(parseStoredBookmarks(rawValue), [
    { url: 'https://www.example.com/', slug: 'mona-7fk2' },
  ]);
});

test('bookmark formatting uses the exact visible separator', () => {
  assert.equal(
    formatBookmark({ url: 'https://www.example.com/', slug: 'mona-7fk2' }),
    'https://www.example.com/ :: mona-7fk2',
  );
});
