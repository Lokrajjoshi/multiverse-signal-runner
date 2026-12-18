/** Release held controls and pause fairly when the game loses focus. */
export function clearInputAndPause(keys, game) {
  keys.clear();
  if (game.running && !game.paused) {
    game.setPaused(true);
    game.pauseButton.textContent = 'RESUME';
  }
}
