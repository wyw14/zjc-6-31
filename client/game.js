const ui = new GameUI();
const gameState = new GameState();

function connectLayers() {
  ui.bindEvents();

  ui.on('cardClick', (index) => {
    gameState.flipCard(index);
  });

  ui.on('restart', initGame);

  ui.on('submitScore', async (playerName) => {
    const timeInSeconds = gameState.getTimeInSeconds();
    try {
      const result = await GameAPI.submitScore(timeInSeconds, playerName);
      if (result.success) {
        ui.showRankAlert(result.rank);
        ui.hideWinModal();
        await handleShowLeaderboard();
      }
    } catch (error) {
      ui.showSubmitError();
    }
  });

  ui.on('showLeaderboard', handleShowLeaderboard);

  gameState.on('cardsReady', (cards) => {
    ui.resetBoard();
    ui.renderCards(cards);
  });

  gameState.on('cardFlipped', (index) => {
    ui.flipCard(index);
  });

  gameState.on('movesChanged', (moves) => {
    ui.updateMoves(moves);
  });

  gameState.on('cardsMatched', ({ idx1, idx2, matchedPairs }) => {
    ui.markMatched(idx1);
    ui.markMatched(idx2);
    ui.updateMatched(matchedPairs);
  });

  gameState.on('cardsUnmatched', ({ idx1, idx2 }) => {
    ui.unflipCard(idx1);
    ui.unflipCard(idx2);
  });

  gameState.on('timeChanged', (elapsedTimeMs) => {
    ui.updateTimerDisplay(elapsedTimeMs);
  });

  gameState.on('gameEnded', ({ time, moves }) => {
    const timeStr = ui.formatTime(time);
    ui.showWinModal(timeStr, moves);
  });
}

async function handleShowLeaderboard() {
  try {
    const leaderboard = await GameAPI.fetchLeaderboard();
    ui.showLeaderboard(leaderboard);
  } catch (error) {
    ui.showLeaderboardError();
    ui.showLeaderboard([]);
  }
}

async function initGame() {
  gameState.destroy();
  gameState.reset();
  const shuffledCards = await GameAPI.fetchShuffledCards();
  gameState.setCards(shuffledCards);
}

connectLayers();
initGame();
