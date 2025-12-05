import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ user, onLogout, onOpenAssistant }) => {
  return (
    <div className="navbar">
      <div className="navbar-inner">
        <div className="nav-logo">
          <span style={{ color: '#e53935' }}>DATA</span>HUB • Вузы РК
        </div>
        <div className="nav-links">
          <Link className="nav-link" to="/home">Главная</Link>
          <Link className="nav-link" to="/universities">Все вузы</Link>
          <Link className="nav-link" to="/compare">Сравнение</Link>
          <Link className="nav-link" to="/tours">3D-Туры</Link>
          <Link className="nav-link" to="/exchange">Междунар. обмен</Link>
          <button className="btn btn-outline" onClick={onOpenAssistant}>
            ИИ-помощник
          </button>
          {user ? (
            <>
              <span style={{ fontSize: 12, opacity: 0.7 }}>Привет, {user.username}</span>
              <button className="btn btn-outline" onClick={onLogout}>Выйти</button>
            </>
          ) : (
            <Link className="nav-link" to="/">Вход</Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;