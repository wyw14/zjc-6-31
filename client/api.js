const API_BASE_URL = 'http://localhost:3000/api';

const GameAPI = {
  async fetchShuffledCards() {
    try {
      const response = await fetch(`${API_BASE_URL}/shuffle`);
      const data = await response.json();
      return data.cards;
    } catch (error) {
      console.error('获取洗牌数据失败:', error);
      return this._fallbackShuffle();
    }
  },

  async submitScore(timeInSeconds, playerName) {
    try {
      const response = await fetch(`${API_BASE_URL}/score`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          time: timeInSeconds,
          playerName: playerName
        })
      });
      return await response.json();
    } catch (error) {
      console.error('提交成绩失败:', error);
      throw error;
    }
  },

  async fetchLeaderboard() {
    try {
      const response = await fetch(`${API_BASE_URL}/leaderboard`);
      const data = await response.json();
      return data.leaderboard;
    } catch (error) {
      console.error('获取排行榜失败:', error);
      throw error;
    }
  },

  _fallbackShuffle() {
    const fallbackCards = [];
    for (let i = 1; i <= 8; i++) {
      fallbackCards.push(i, i);
    }
    for (let i = fallbackCards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [fallbackCards[i], fallbackCards[j]] = [fallbackCards[j], fallbackCards[i]];
    }
    return fallbackCards;
  }
};
