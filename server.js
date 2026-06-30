import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import handler from './api/analyze.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

app.use(express.json());

// 정적 파일 제공
app.use(express.static(__dirname));

// API 라우트 매핑
app.post('/api/analyze', async (req, res) => {
  const customRes = {
    status(code) {
      res.status(code);
      return this;
    },
    json(data) {
      res.json(data);
    }
  };
  
  try {
    await handler(req, customRes);
  } catch (error) {
    console.error('Server error during API execution:', error);
    res.status(500).json({ error: 'Internal Server Error: ' + error.message });
  }
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
