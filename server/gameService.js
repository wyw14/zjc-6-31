const LeaderboardRepository = require('./data');

const CARD_PAIRS = 8;

class GameService {
  constructor() {
    this.leaderboardRepo = new LeaderboardRepository();
  }

  shuffleCards() {
    const cardIds = [];
    for (let i = 1; i <= CARD_PAIRS; i++) {
      cardIds.push(i, i);
    }
    return this._shuffleArray(cardIds);
  }

  _shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  validateScore(time, playerName) {
    if (typeof time !== 'number' || time <= 0) {
      return { valid: false, error: '无效的成绩数据' };
    }
    return { valid: true };
  }

  submitScore(time, playerName) {
    const validation = this.validateScore(time, playerName);
    if (!validation.valid) {
      return { success: false, error: validation.error };
    }

    const entry = {
      id: Date.now(),
      time: time,
      playerName: playerName || '匿名玩家',
      date: new Date().toLocaleString('zh-CN')
    };

    const rank = this.leaderboardRepo.add(entry);
    const leaderboard = this.leaderboardRepo.getAll();

    return {
      success: true,
      rank: rank,
      leaderboard: leaderboard
    };
  }

  getLeaderboard() {
    return this.leaderboardRepo.getAll();
  }
}

module.exports = GameService;
