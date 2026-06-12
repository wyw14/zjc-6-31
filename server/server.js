const express = require('express');
const cors = require('cors');
const path = require('path');
const createGameRoutes = require('./routes');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client')));

app.use('/api', createGameRoutes());

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});
