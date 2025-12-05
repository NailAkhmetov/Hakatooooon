import express from 'express';
import auth from '../middleware.js';

const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const { isApplicant, age, currentCity, targetCity, track } = req.body;
    req.user.survey = { isApplicant, age, currentCity, targetCity, track };
    await req.user.save();
    res.json({ survey: req.user.survey });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Ошибка сохранения опроса' });
  }
});

export default router;