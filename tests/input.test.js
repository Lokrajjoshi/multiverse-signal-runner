import test from 'node:test';
import assert from 'node:assert/strict';
import { clearInputAndPause } from '../src/input.js';

function setup({ running = true, paused = false } = {}) {
  const keys = new Set(['ArrowRight', 'ShiftLeft']);
  const game = {
    running,
    paused,
    pauseButton: { textContent: 'PAUSE' },
    setPaused(value) { this.paused = value; },
  };
  return { keys, game };
}

test('focus loss clears held controls and pauses an active run', () => {
  const { keys, game } = setup();

  clearInputAndPause(keys, game);

  assert.equal(keys.size, 0);
  assert.equal(game.paused, true);
  assert.equal(game.pauseButton.textContent, 'RESUME');
});

test('focus loss keeps a manually paused run paused', () => {
  const { keys, game } = setup({ paused: true });

  clearInputAndPause(keys, game);

  assert.equal(keys.size, 0);
  assert.equal(game.paused, true);
  assert.equal(game.pauseButton.textContent, 'PAUSE');
});

test('focus loss only clears controls before a run starts', () => {
  const { keys, game } = setup({ running: false });

  clearInputAndPause(keys, game);

  assert.equal(keys.size, 0);
  assert.equal(game.paused, false);
  assert.equal(game.pauseButton.textContent, 'PAUSE');
});
