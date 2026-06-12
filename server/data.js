const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'leaderboard.json');
const MAX_ENTRIES = 10;

class LeaderboardRepository {
  constructor() {
    this.leaderboard = this._load();
  }

  _load() {
    try {
      if (fs.existsSync(DATA_FILE)) {
        const data = fs.readFileSync(DATA_FILE, 'utf-8');
        return JSON.parse(data);
      }
    } catch (error) {
      console.error('加载排行榜数据失败，使用空数据:', error.message);
    }
    return [];
  }

  _save() {
    try {
      fs.writeFileSync(DATA_FILE, JSON.stringify(this.leaderboard, null, 2));
    } catch (error) {
      console.error('保存排行榜数据失败:', error.message);
    }
  }

  getAll() {
    return [...this.leaderboard];
  }

  add(entry) {
    this.leaderboard.push(entry);
    this.leaderboard.sort((a, b) => a.time - b.time);
    this.leaderboard = this.leaderboard.slice(0, MAX_ENTRIES);
    this._save();
    return this.leaderboard.findIndex(e => e.id === entry.id) + 1;
  }

  clear() {
    this.leaderboard = [];
    this._save();
  }
}

module.exports = LeaderboardRepository;
