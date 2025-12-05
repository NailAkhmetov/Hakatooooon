import express from 'express';
import University from '../models/University.js';

const router = express.Router();

// Seed endpoint (optional)
router.get('/seed', async (req, res) => {
  try {
    await University.deleteMany({});

    const sample = [
      {
        name: 'Казахский Национальный Университет им. аль-Фараби',
        city: 'Алматы',
        country: 'Казахстан',
        popularityRank: 1,
        type: 'Национальный',
        tuition: 900000,
        language: ['Казахский', 'Русский', 'Английский'],
        directions: ['IT', 'Технические', 'Гуманитарные'],
        hasVirtualTour: true,
        admission: {
          requirements: 'ЕНТ, мотивационное письмо для некоторых программ.',
          documents: 'Аттестат, результаты ЕНТ, удостоверение личности.',
          deadlines: 'Июль–август.'
        },
        reviews: [
          { author: 'Айгерим', text: 'Сильные преподаватели и активная студенческая жизнь.', rating: 5 }
        ],
        exchangePrograms: [
          { name: 'Академическая мобильность', forWhom: 'Студенты 2–3 курсов', description: 'Семестр в партнерском вузе за рубежом.' }
        ]
      },
      {
        name: 'Назарбаев Университет',
        city: 'Астана',
        country: 'Казахстан',
        popularityRank: 2,
        type: 'Исследовательский',
        tuition: 0,
        language: ['Английский'],
        directions: ['IT', 'Инженерия', 'Медицина'],
        hasVirtualTour: true,
        admission: {
          requirements: 'Тесты NUET, IELTS/TOEFL, конкуренция высокая.',
          documents: 'Аттестат, результаты тестов, мотивационное письмо, рекомендации.',
          deadlines: 'Декабрь–март.'
        },
        reviews: [
          { author: 'Дамир', text: 'Очень современный кампус и сильные программы.', rating: 5 }
        ],
        exchangePrograms: [
          { name: 'Global Exchange', forWhom: 'Студенты бакалавриата', description: 'Обучение в топовых вузах Европы и Азии.' }
        ]
      },
      {
        name: 'Карагандинский Технический Университет',
        city: 'Караганда',
        country: 'Казахстан',
        popularityRank: 3,
        type: 'Технический',
        tuition: 750000,
        language: ['Казахский', 'Русский'],
        directions: ['Технические', 'Инженерия'],
        hasVirtualTour: false,
        admission: {
          requirements: 'ЕНТ, профильные предметы по физике и математике.',
          documents: 'Аттестат, ЕНТ, фото, мед. справка.',
          deadlines: 'Июль.'
        },
        reviews: [
          { author: 'Асхат', text: 'Сильная база по инженерным специальностям.', rating: 4 }
        ],
        exchangePrograms: []
      },
      {
        name: 'Южно-Казахстанский Государственный Университет',
        city: 'Шымкент',
        country: 'Казахстан',
        popularityRank: 4,
        type: 'Государственный',
        tuition: 600000,
        language: ['Казахский', 'Русский'],
        directions: ['Педагогика', 'Гуманитарные', 'IT'],
        hasVirtualTour: false,
        admission: {
          requirements: 'ЕНТ, для педагогики — доп. тестирование.',
          documents: 'Аттестат, ЕНТ, фото, мед. справка.',
          deadlines: 'Июль–август.'
        },
        reviews: [
          { author: 'Гульнар', text: 'Хороший выбор для педагогических направлений.', rating: 4 }
        ],
        exchangePrograms: [
          { name: 'Учительский обмен', forWhom: 'Студенты пед. направлений', description: 'Краткосрочные программы практики в школах других городов.' }
        ]
      },
      {
        name: 'Satbayev University',
        city: 'Алматы',
        country: 'Казахстан',
        popularityRank: 5,
        type: 'Технический',
        tuition: 850000,
        language: ['Казахский', 'Русский', 'Английский'],
        directions: ['Инженерия', 'IT', 'Геология'],
        hasVirtualTour: true,
        admission: {
          requirements: 'ЕНТ с упором на математику и физику.',
          documents: 'Аттестат, ЕНТ, мед. справка, фото.',
          deadlines: 'Июль.'
        },
        reviews: [
          { author: 'Ерасыл', text: 'Мощная инженерная школа и проекты с индустрией.', rating: 5 }
        ],
        exchangePrograms: [
          { name: 'Technical Mobility', forWhom: 'Студенты 3 курса', description: 'Семестр в технических вузах Европы.' }
        ]
      },
      {
        name: 'Almaty Management University (AlmaU)',
        city: 'Алматы',
        country: 'Казахстан',
        popularityRank: 6,
        type: 'Частный',
        tuition: 1200000,
        language: ['Казахский', 'Русский', 'Английский'],
        directions: ['Бизнес', 'Менеджмент', 'Маркетинг'],
        hasVirtualTour: false,
        admission: {
          requirements: 'ЕНТ, внутреннее собеседование, портфолио для некоторых программ.',
          documents: 'Аттестат, ЕНТ, мотивационное письмо.',
          deadlines: 'Июнь–август.'
        },
        reviews: [
          { author: 'Жания', text: 'Современный кампус и сильный фокус на бизнесе.', rating: 4 }
        ],
        exchangePrograms: [
          { name: 'Business Exchange', forWhom: 'Студенты бизнес-направлений', description: 'Краткосрочные бизнес-стажировки за рубежом.' }
        ]
      },
      {
        name: 'Lomonosov Moscow State University',
        city: 'Москва',
        country: 'Россия',
        popularityRank: 7,
        type: 'Национальный',
        tuition: 300000,
        language: ['Русский'],
        directions: ['Физика', 'Математика', 'Филология', 'Право'],
        hasVirtualTour: true,
        admission: {
          requirements: 'Вступительные экзамены МГУ, высокая конкуренция.',
          documents: 'Аттестат, результаты экзаменов, фото.',
          deadlines: 'Июнь–июль.'
        },
        reviews: [
          { author: 'Алексей', text: 'Очень сильная классическая школа.', rating: 5 }
        ],
        exchangePrograms: [
          { name: 'СНГ-обмен', forWhom: 'Студенты старших курсов', description: 'Семестр в вузах стран СНГ.' }
        ]
      },
      {
        name: 'University of London',
        city: 'Лондон',
        country: 'Великобритания',
        popularityRank: 8,
        type: 'Исследовательский',
        tuition: 10000000,
        language: ['Английский'],
        directions: ['Бизнес', 'Право', 'Социальные науки', 'IT'],
        hasVirtualTour: true,
        admission: {
          requirements: 'IELTS/TOEFL, A-levels или эквивалент, мотивационное письмо.',
          documents: 'Сертификаты, транскрипты, рекомендации.',
          deadlines: 'Январь–март.'
        },
        reviews: [
          { author: 'Emily', text: 'Международная среда и огромное количество программ.', rating: 5 }
        ],
        exchangePrograms: [
          { name: 'Global Scholars', forWhom: 'Студенты с высоким GPA', description: 'Обучение по обмену в европейских и американских университетах.' }
        ]
      }
    ];

    await University.insertMany(sample);
    res.json({ message: 'Университеты добавлены', count: sample.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Ошибка seed' });
  }
});


router.get('/', async (req, res) => {
  try {
    const universities = await University.find({}).sort({ popularityRank: 1 });
    res.json(universities);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Ошибка загрузки вузов' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const uni = await University.findById(req.params.id);
    if (!uni) return res.status(404).json({ message: 'Вуз не найден' });
    res.json(uni);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Ошибка загрузки вуза' });
  }
});

export default router;