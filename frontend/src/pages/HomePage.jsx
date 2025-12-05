// frontend/src/pages/HomePage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="fade-in" style={{ paddingTop: "40px" }}>
      <h1 className="page-title">DataHub Вузов РК</h1>
      <p className="page-subtitle">
        Единый умный каталог университетов Казахстана: сравнение, поступление,
        3D-туры и международный обмен.
      </p>

      <div className="home-grid">
        <div className="home-card">
          <h3>1. Все вузы в одном месте</h3>
          <p>
            Просматривайте каталог университетов, их программы, языки обучения и
            условия поступления.
          </p>
          <button
            className="home-btn"
            onClick={() => navigate("/universities")}
          >
            Перейти к списку
          </button>
        </div>

        <div className="home-card">
          <h3>2. Сравнение вузов</h3>
          <p>
            Выберите два университета и получите сравнение по ключевым
            критериям: город, стоимость, языки, наличие 3D-туров.
          </p>
          <button className="home-btn" onClick={() => navigate("/compare")}>
            Сравнить вузы
          </button>
        </div>

        <div className="home-card">
          <h3>3. 3D-туры по кампусам</h3>
          <p>
            Погуляйте по кампусу, не выходя из дома. Виртуальные туры по
            современным университетам страны.
          </p>
          <button className="home-btn" onClick={() => navigate("/tours")}>
            Открыть 3D-туры
          </button>
        </div>

        <div className="home-card">
          <h3>4. Международный обмен</h3>
          <p>
            Найдите программы академической мобильности для школьников и
            студентов: семестр за рубежом, стажировки, обмены.
          </p>
          <button className="home-btn" onClick={() => navigate("/exchange")}>
            Программы обмена
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
