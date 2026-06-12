const express = require('express');
const GameService = require('./gameService');

function createGameRoutes() {
  const router = express.Router();
  const gameService = new GameService();

  router.get('/shuffle', (req, res) => {
    const cards = gameService.shuffleCards();
    res.json({ cards: cards });
  });

  router.post('/score', (req, res) => {
    const { time, playerName } = req.body;
    const result = gameService.submitScore(time, playerName);

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.json({
      success: true,
      rank: result.rank,
      leaderboard: result.leaderboard
    });
  });

  router.get('/leaderboard', (req, res) => {
    const leaderboard = gameService.getLeaderboard();
    res.json({ leaderboard: leaderboard });
  });

  return router;
}

module.exports = createGameRoutes;
