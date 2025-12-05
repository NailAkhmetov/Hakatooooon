import React, { useEffect, useState } from 'react';

const ExchangePage = () => {
  const [programs, setPrograms] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await fetch('/api/exchange');
      const data = await res.json();
      setPrograms(data);
    };
    load();
  }, []);

  return (
    <div className="fade-in">
      <h1 className="page-title">Международный обмен</h1>
      <p className="page-subtitle">
        Программы академической мобильности для школьников и студентов. Уточнить детали поможет ИИ-помощник.
      </p>
      <div className="grid">
        {programs.map((p, idx) => (
          <div className="card" key={idx}>
            <div className="badge">{p.university}</div>
            <h3>{p.name}</h3>
            <p style={{ fontSize: 13, color: '#777' }}>{p.city}</p>
            <p><strong>Для кого:</strong> {p.forWhom}</p>
            <p>{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExchangePage;