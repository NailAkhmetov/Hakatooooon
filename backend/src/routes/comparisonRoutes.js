import express from 'express';
import University from '../models/University.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { firstId, secondId } = req.body;
    const [u1, u2] = await Promise.all([
      University.findById(firstId),
      University.findById(secondId)
    ]);
    if (!u1 || !u2) return res.status(404).json({ message: 'Один из вузов не найден' });

    const comparison = [
      { criterion: 'Город', first: u1.city, second: u2.city },
      { criterion: 'Тип', first: u1.type, second: u2.type },
      { criterion: 'Языки обучения', first: u1.language.join(', '), second: u2.language.join(', ') },
      { criterion: 'Направления', first: u1.directions.join(', '), second: u2.directions.join(', ') },
      { criterion: 'Обучение (ориентировочная стоимость)', first: u1.tuition ? u1.tuition + ' тг/год' : 'Гранты/бесплатно', second: u2.tuition ? u2.tuition + ' тг/год' : 'Гранты/бесплатно' },
      { criterion: 'Виртуальный тур', first: u1.hasVirtualTour ? 'Есть' : 'Нет', second: u2.hasVirtualTour ? 'Есть' : 'Нет' }
    ];

    res.json({ first: { id: u1._id, name: u1.name }, second: { id: u2._id, name: u2.name }, comparison });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Ошибка сравнения' });
  }
});

export default router;