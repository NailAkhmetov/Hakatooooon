import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const UniversitiesPage = () => {
  const [universities, setUniversities] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUniversities = async () => {
      try {
        const res = await fetch("/api/universities");
        const data = await res.json();
        setUniversities(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchUniversities();
  }, []);

  return (
    <div className="container" style={{ paddingTop: "40px" }}>
      <h1 className="page-title">Все вузы Казахстана</h1>
      <p className="page-subtitle">
        Выберите университет, чтобы посмотреть условия поступления, документы и отзывы студентов.
      </p>

      {/* Сетка */}
      <div className="university-grid">
        {universities.map((uni) => (
          <div
            key={uni._id}
            className="university-card"
            onClick={() => navigate(`/universities/${uni._id}`)}
          >
            {uni.popularityRank && (
              <div className="rank-badge">
                #{uni.popularityRank} В КАТАЛОГЕ
              </div>
            )}

            <h2 className="uni-name">{uni.name}</h2>
            <p className="uni-location">
              {uni.city}, {uni.country}
            </p>

            <div className="direction-tags">
              {(uni.directions || []).map((dir) => (
                <span key={dir} className="tag">
                  {dir}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UniversitiesPage;
