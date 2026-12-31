import test from 'node:test';
import assert from 'node:assert/strict';
import { formatBookmark, loadBookmarks, normalizeUrl } from '../src/lib/bookmarks.js';

test('normalizes a URL with or without https to the same value', () => {
  assert.equal(normalizeUrl('example.com/path'), 'https://example.com/path');
  assert.equal(normalizeUrl('https://example.com/path'), 'https://example.com/path');
});

test('recovers gracefully from empty, corrupted, legacy, and non-array storage values', () => {
  for (const rawValue of ['', null, '{not json', '"legacy value"', '{"url":"https://example.com"}']) {
    assert.deepEqual(loadBookmarks(rawValue), []);
  }
});

test('drops malformed entries while retaining validated bookmarks', () => {
  assert.deepEqual(
    loadBookmarks(JSON.stringify([
      { url: 'https://example.com', slug: 'mona-7fk2' },
      { url: 'javascript:alert(1)', slug: 'mona-abcd' },
      { url: 'https://example.org', slug: 'invalid' },
      null
    ])),
    [{ url: 'https://example.com/', slug: 'mona-7fk2' }]
  );
});

test('formats a saved bookmark with the exact visible separator', () => {
  assert.equal(
    formatBookmark({ url: 'https://www.example.com', slug: 'mona-7fk2' }),
    'https://www.example.com :: mona-7fk2'
  );
});
