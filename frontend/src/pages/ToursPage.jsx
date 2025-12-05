import React, { useEffect, useState } from 'react';

const ToursPage = () => {
  const [universities, setUniversities] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const load = async () => {
      const res = await fetch('/api/universities');
      const data = await res.json();
      setUniversities(data.filter(u => u.hasVirtualTour));
    };
    load();
  }, []);

  return (
    <div className="fade-in">
      <h1 className="page-title">3D-туры по кампусам</h1>
      <p className="page-subtitle">
        Выберите университет, чтобы открыть интерактивную карту или видео-тур. Сейчас мы используем заглушку, но на хакатоне можно подключить реальные 3D-тур ссылки.
      </p>
      <div className="grid grid-2">
        {universities.map(u => (
          <div className="card" key={u._id} onClick={() => setSelected(u)} style={{ cursor: 'pointer' }}>
            <h3>{u.name}</h3>
            <p style={{ fontSize: 13, color: '#777' }}>{u.city}</p>
            <p>Нажмите, чтобы открыть пример 3D-тура.</p>
          </div>
        ))}
      </div>

      {selected && (
        <div className="card" style={{ marginTop: 24 }}>
          <h3>Виртуальный тур: {selected.name}</h3>
          <p>Здесь может быть встроенный 3D-тур (Panorama, YouTube 360, Google Maps и т.д.).</p>
          <div style={{ marginTop: 10, borderRadius: 16, overflow: 'hidden', background: '#000', aspectRatio: '16 / 9' }}>
            <div style={{ color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              3D-тур (демо-заглушка)
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ToursPage;