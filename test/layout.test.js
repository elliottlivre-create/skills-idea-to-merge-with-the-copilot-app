import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('base layout styles are global so they apply to slotted page content', async () => {
  const layout = await readFile(new URL('../src/layouts/Base.astro', import.meta.url), 'utf8');

  assert.match(layout, /<style\b[^>]*\bis:global\b[^>]*>/);
});
