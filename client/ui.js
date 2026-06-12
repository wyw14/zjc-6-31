const CARD_EMOJIS = {
  1: '🐶',
  2: '🐱',
  3: '🐼',
  4: '🦊',
  5: '🦁',
  6: '🐸',
  7: '🐵',
  8: '🐨'
};

class GameUI {
  static TOTAL_PAIRS = 8;
  constructor() {
    this.gameBoard = document.getElementById('gameBoard');
    this.timerEl = document.getElementById('timer');
    this.movesEl = document.getElementById('moves');
    this.matchedEl = document.getElementById('matched');
    this.restartBtn = document.getElementById('restartBtn');
    this.leaderboardBtn = document.getElementById('leaderboardBtn');
    this.winModal = document.getElementById('winModal');
    this.leaderboardModal = document.getElementById('leaderboardModal');
    this.finalTimeEl = document.getElementById('finalTime');
    this.finalMovesEl = document.getElementById('finalMoves');
    this.playerNameInput = document.getElementById('playerName');
    this.submitScoreBtn = document.getElementById('submitScoreBtn');
    this.playAgainBtn = document.getElementById('playAgainBtn');
    this.closeLeaderboardBtn = document.getElementById('closeLeaderboardBtn');
    this.leaderboardList = document.getElementById('leaderboardList');

    this.cardElements = [];
    this.handlers = {};
  }

  on(event, callback) {
    this.handlers[event] = callback;
  }

  bindEvents() {
    this.restartBtn.addEventListener('click', () => {
      if (this.handlers.restart) this.handlers.restart();
    });
    this.playAgainBtn.addEventListener('click', () => {
      this.hideWinModal();
      if (this.handlers.restart) this.handlers.restart();
    });
    this.leaderboardBtn.addEventListener('click', () => {
      if (this.handlers.showLeaderboard) this.handlers.showLeaderboard();
    });
    this.closeLeaderboardBtn.addEventListener('click', () => {
      this.hideLeaderboard();
    });
    this.submitScoreBtn.addEventListener('click', () => {
      const playerName = this.playerNameInput.value.trim() || '匿名玩家';
      if (this.handlers.submitScore) this.handlers.submitScore(playerName);
    });
  }

  resetBoard() {
    this.cardElements = [];
    this.gameBoard.innerHTML = '';
    this.movesEl.textContent = '0';
    this.matchedEl.textContent = `0/${GameUI.TOTAL_PAIRS}`;
    this.updateTimerDisplay(0);
  }

  renderCards(cards) {
    this.cardElements = cards.map((cardData, index) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.dataset.id = cardData.id;
      card.dataset.index = index;

      const cardBack = document.createElement('div');
      cardBack.className = 'card-face card-back';

      const cardFront = document.createElement('div');
      cardFront.className = 'card-face card-front';
      cardFront.textContent = CARD_EMOJIS[cardData.id] || '❓';

      card.appendChild(cardBack);
      card.appendChild(cardFront);

      card.addEventListener('click', () => {
        if (this.handlers.cardClick) this.handlers.cardClick(index);
      });

      this.gameBoard.appendChild(card);
      return card;
    });
  }

  flipCard(index) {
    this.cardElements[index].classList.add('flipped');
  }

  unflipCard(index) {
    this.cardElements[index].classList.remove('flipped');
  }

  markMatched(index) {
    this.cardElements[index].classList.add('matched');
  }

  updateMoves(moves) {
    this.movesEl.textContent = moves;
  }

  updateMatched(matchedPairs) {
    this.matchedEl.textContent = `${matchedPairs}/${GameUI.TOTAL_PAIRS}`;
  }

  updateTimerDisplay(elapsedTimeMs) {
    const totalSeconds = Math.floor(elapsedTimeMs / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    this.timerEl.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  showWinModal(timeStr, moves) {
    this.finalTimeEl.textContent = timeStr;
    this.finalMovesEl.textContent = moves;
    setTimeout(() => {
      this.winModal.classList.remove('hidden');
    }, 500);
  }

  hideWinModal() {
    this.winModal.classList.add('hidden');
  }

  showLeaderboard(leaderboard) {
    this.renderLeaderboard(leaderboard);
    this.leaderboardModal.classList.remove('hidden');
  }

  hideLeaderboard() {
    this.leaderboardModal.classList.add('hidden');
  }

  renderLeaderboard(leaderboard) {
    if (!leaderboard || leaderboard.length === 0) {
      this.leaderboardList.innerHTML = '<li class="empty-message">暂无记录，快来挑战吧！</li>';
      return;
    }

    this.leaderboardList.innerHTML = '';

    leaderboard.forEach((entry, index) => {
      const li = document.createElement('li');
      li.className = 'rank-item';

      const minutes = Math.floor(entry.time / 60);
      const seconds = entry.time % 60;
      const timeStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

      li.innerHTML = `
        <span class="rank-name">
          <span class="rank">#${index + 1}</span>
          <span class="name">${entry.playerName}</span>
        </span>
        <span class="time">${timeStr}</span>
      `;

      this.leaderboardList.appendChild(li);
    });
  }

  showLeaderboardError() {
    this.leaderboardList.innerHTML = '<li>加载排行榜失败</li>';
  }

  showRankAlert(rank) {
    alert(`恭喜！你排名第 ${rank} 名！`);
  }

  showSubmitError() {
    alert('提交成绩失败，请稍后重试');
  }

  formatTime(elapsedTimeMs) {
    const totalSeconds = Math.floor(elapsedTimeMs / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
}
