import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SurveyPage = () => {
  const navigate = useNavigate();
  const [isApplicant, setIsApplicant] = useState(null);
  const [age, setAge] = useState('');
  const [currentCity, setCurrentCity] = useState('');
  const [targetCity, setTargetCity] = useState('');
  const [track, setTrack] = useState('');
  const [saving, setSaving] = useState(false);

  const token = localStorage.getItem('datahub_token');

  const saveSurvey = async (data) => {
    if (!token) {
      navigate('/');
      return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/survey', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify(data)
      });
      await res.json();
      navigate('/home');
    } catch (e) {
      navigate('/home');
    } finally {
      setSaving(false);
    }
  };

  const handleNext = () => {
    if (isApplicant === false) {
      saveSurvey({ isApplicant: false });
    } else {
      saveSurvey({ isApplicant: true, age, currentCity, targetCity, track });
    }
  };

  return (
    <div className="card fade-in" style={{ maxWidth: 600, margin: '40px auto' }}>
      <div className="badge">Шаг 2 • Опрос</div>
      <h1 className="page-title">Познакомимся ближе</h1>
      <p className="page-subtitle">
        Небольшой опрос поможет ИИ-помощнику лучше подбирать вузы и программы под вас.
      </p>
      <div className="grid" style={{ gap: 12 }}>
        <label>
          Вы абитуриент?
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <button
              type="button"
              className={`btn ${isApplicant === true ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setIsApplicant(true)}
            >
              Да
            </button>
            <button
              type="button"
              className={`btn ${isApplicant === false ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setIsApplicant(false)}
            >
              Нет
            </button>
          </div>
        </label>

        {isApplicant && (
          <>
            <label>
              Возраст
              <input type="number" value={age} onChange={e => setAge(e.target.value)} />
            </label>
            <label>
              Город, где вы сейчас учитесь/живёте
              <input value={currentCity} onChange={e => setCurrentCity(e.target.value)} />
            </label>
            <label>
              Город, куда хотели бы поступить
              <input value={targetCity} onChange={e => setTargetCity(e.target.value)} />
            </label>
            <label>
              Направление интереса
              <select value={track} onChange={e => setTrack(e.target.value)}>
                <option value="">Выберите направление</option>
                <option value="it">IT</option>
                <option value="technical">Технические</option>
                <option value="humanitarian">Гуманитарные</option>
                <option value="language">Языковые</option>
                <option value="business">Бизнес и экономика</option>
              </select>
            </label>
          </>
        )}

        <button
          className="btn btn-primary"
          disabled={isApplicant === null || saving}
          onClick={handleNext}
        >
          {saving ? 'Сохраняем...' : 'Продолжить'}
        </button>
      </div>
    </div>
  );
};

export default SurveyPage;