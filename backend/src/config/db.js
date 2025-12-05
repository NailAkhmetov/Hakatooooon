const uri = process.env.MONGO_URI;

import mongoose from 'mongoose';

import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/datahub';
  try {
    await mongoose.connect(uri, {
      dbName: 'datahub'
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('Mongo connection error:', err.message);
    console.error('Запускаем сервер без БД (демо-режим).');
    // Не выбрасываем ошибку, чтобы сервер продолжил работу
  }

};

export default connectDB;