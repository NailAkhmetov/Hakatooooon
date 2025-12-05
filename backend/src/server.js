import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import connectDB from './config/db.js';

import authRoutes from './routes/authRoutes.js';
import surveyRoutes from './routes/surveyRoutes.js';
import universityRoutes from './routes/universityRoutes.js';
import assistantRoutes from './routes/assistantRoutes.js';
import exchangeRoutes from './routes/exchangeRoutes.js';
import comparisonRoutes from './routes/comparisonRoutes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({ message: 'DataHub API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/survey', surveyRoutes);
app.use('/api/universities', universityRoutes);
app.use('/api/assistant', assistantRoutes);
app.use('/api/exchange', exchangeRoutes);
app.use('/api/compare', comparisonRoutes);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
