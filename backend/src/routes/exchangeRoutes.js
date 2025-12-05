import express from 'express';
import University from '../models/University.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const universities = await University.find({ 'exchangePrograms.0': { $exists: true } });
    const programs = universities.flatMap(u => 
      u.exchangePrograms.map(p => ({
        university: u.name,
        city: u.city,
        name: p.name,
        forWhom: p.forWhom,
        description: p.description
      }))
    );
    res.json(programs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Ошибка загрузки программ обмена' });
  }
});

export default router;