import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('interactive surface keeps accessible focus and motion contracts', async () => {
  const [html, css] = await Promise.all([
    readFile(new URL('../index.html', import.meta.url), 'utf8'),
    readFile(new URL('../styles.css', import.meta.url), 'utf8')
  ]);

  assert.match(html, /aria-label="Pause game"/);
  assert.match(html, /aria-describedby="game-help"/);
  assert.match(html, /id="game-help"/);
  assert.match(html, /aria-label="Touch controls"/);
  assert.match(html, /aria-label="Move left"/);
  assert.match(html, /aria-label="Move right"/);
  assert.match(html, /aria-label="Initialise Multiverse Signal Runner mission"/);
  assert.match(html, /aria-label="Validate nearby anomaly"/);
  assert.match(css, /\.sr-only/);
  assert.match(css, /button:focus-visible,a:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
});
