import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import aiRoutes from './routes/aiRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'Okai.co AI Microservice', timestamp: new Date().toISOString() });
});

app.use('/api/ai', aiRoutes);

app.listen(PORT, () => {
  console.log(`🤖 Okai.co AI Microservice running on port ${PORT}`);
});
