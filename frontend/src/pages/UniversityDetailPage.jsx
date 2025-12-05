import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const UniversityDetailPage = () => {
  const { id } = useParams();
  const [uni, setUni] = useState(null);

  useEffect(() => {
    const load = async () => {
      const res = await fetch('/api/universities/' + id);
      const data = await res.json();
      setUni(data);
    };
    load();
  }, [id]);

  if (!uni) return <div>Загрузка...</div>;

  return (
    <div className="card fade-in">
      <div className="badge">{uni.city}</div>
      <h1 className="page-title">{uni.name}</h1>
      <p className="page-subtitle">
        Тип: {uni.type} • Языки обучения: {uni.language?.join(', ')}
      </p>
      <h3>Критерии поступления</h3>
      <p>{uni.admission?.requirements}</p>
      <h4>Необходимые документы</h4>
      <p>{uni.admission?.documents}</p>
      <h4>Сроки подачи заявлений</h4>
      <p>{uni.admission?.deadlines}</p>

      <h3>Отзывы студентов</h3>
      {(!uni.reviews || uni.reviews.length === 0) && <p>Отзывов пока нет.</p>}
      {uni.reviews && uni.reviews.map((r, idx) => (
        <div key={idx} style={{ marginBottom: 10 }}>
          <strong>{r.author}</strong> • {r.rating} / 5
          <p style={{ marginTop: 4 }}>{r.text}</p>
        </div>
      ))}
    </div>
  );
};

export default UniversityDetailPage;