import React, { useEffect, useState } from 'react';

const ComparePage = () => {
  const [universities, setUniversities] = useState([]);
  const [first, setFirst] = useState('');
  const [second, setSecond] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    const load = async () => {
      const res = await fetch('/api/universities');
      const data = await res.json();
      setUniversities(data);
      if (data.length >= 2) {
        setFirst(data[0]._id);
        setSecond(data[1]._id);
      }
    };
    load();
  }, []);

  const compare = async () => {
    const res = await fetch('/api/compare', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ firstId: first, secondId: second })
    });
    const data = await res.json();
    setResult(data);
  };

  return (
    <div className="fade-in">
      <h1 className="page-title">Сравнение вузов</h1>
      <p className="page-subtitle">
        Сначала мы показываем популярные вузы, затем вы можете выбрать любые два университета и получить таблицу сравнения.
      </p>
      <div className="card" style={{ marginBottom: 20 }}>
        <h3>Выбор вузов для сравнения</h3>
        <div className="grid grid-2">
          <div>
            <label>Первый вуз</label>
            <select value={first} onChange={e => setFirst(e.target.value)}>
              {universities.map(u => (
                <option key={u._id} value={u._id}>{u.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label>Второй вуз</label>
            <select value={second} onChange={e => setSecond(e.target.value)}>
              {universities.map(u => (
                <option key={u._id} value={u._id}>{u.name}</option>
              ))}
            </select>
          </div>
        </div>
        <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={compare}>
          Сравнить
        </button>
      </div>

      {result && (
        <div className="card">
          <h3>{result.first.name} vs {result.second.name}</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: 8 }}>Критерий</th>
                <th style={{ textAlign: 'left', padding: 8 }}>{result.first.name}</th>
                <th style={{ textAlign: 'left', padding: 8 }}>{result.second.name}</th>
              </tr>
            </thead>
            <tbody>
              {result.comparison.map((row, idx) => (
                <tr key={idx} style={{ borderTop: '1px solid #eee' }}>
                  <td style={{ padding: 8 }}>{row.criterion}</td>
                  <td style={{ padding: 8 }}>{row.first}</td>
                  <td style={{ padding: 8 }}>{row.second}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ComparePage;