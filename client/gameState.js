class GameState {
  static TOTAL_PAIRS = 8;

  constructor() {
    this.listeners = {};
    this.reset();
  }

  reset() {
    this.cards = [];
    this.flippedCardIndices = [];
    this.matchedPairs = 0;
    this.moves = 0;
    this.elapsedTime = 0;
    this.gameStarted = false;
    this.isProcessing = false;
    this.timer = null;
    this.startTime = null;
  }

  on(event, callback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  emit(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(cb => cb(data));
    }
  }

  setCards(cardIds) {
    this.cards = cardIds.map((id, index) => ({
      id: id,
      index: index,
      flipped: false,
      matched: false
    }));
    this.emit('cardsReady', this.cards);
  }

  canFlipCard(index) {
    if (this.isProcessing) return false;
    if (this.cards[index].flipped) return false;
    if (this.cards[index].matched) return false;
    if (this.flippedCardIndices.length >= 2) return false;
    return true;
  }

  flipCard(index) {
    if (!this.canFlipCard(index)) return;

    if (!this.gameStarted) {
      this._startTimer();
      this.gameStarted = true;
    }

    this.cards[index].flipped = true;
    this.flippedCardIndices.push(index);
    this.emit('cardFlipped', index);

    if (this.flippedCardIndices.length === 2) {
      this.moves++;
      this.emit('movesChanged', this.moves);
      this._checkMatch();
    }
  }

  _checkMatch() {
    this.isProcessing = true;
    this.emit('processingChanged', true);

    const [idx1, idx2] = this.flippedCardIndices;
    const id1 = this.cards[idx1].id;
    const id2 = this.cards[idx2].id;

    if (id1 === id2) {
      setTimeout(() => {
        this.cards[idx1].matched = true;
        this.cards[idx2].matched = true;
        this.matchedPairs++;
        this.emit('cardsMatched', { idx1, idx2, matchedPairs: this.matchedPairs });
        this.flippedCardIndices = [];
        this.isProcessing = false;
        this.emit('processingChanged', false);

        if (this.matchedPairs === GameState.TOTAL_PAIRS) {
          this._endGame();
        }
      }, 500);
    } else {
      setTimeout(() => {
        this.cards[idx1].flipped = false;
        this.cards[idx2].flipped = false;
        this.emit('cardsUnmatched', { idx1, idx2 });
        this.flippedCardIndices = [];
        this.isProcessing = false;
        this.emit('processingChanged', false);
      }, 1000);
    }
  }

  _startTimer() {
    this.startTime = Date.now() - this.elapsedTime;
    this.timer = setInterval(() => {
      this.elapsedTime = Date.now() - this.startTime;
      this.emit('timeChanged', this.elapsedTime);
    }, 100);
  }

  _stopTimer() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  _endGame() {
    this._stopTimer();
    this.emit('gameEnded', {
      time: this.elapsedTime,
      moves: this.moves
    });
  }

  getTimeInSeconds() {
    return Math.floor(this.elapsedTime / 1000);
  }

  destroy() {
    this._stopTimer();
    this.listeners = {};
  }
}
