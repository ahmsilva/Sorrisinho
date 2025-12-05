import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Layout.css';

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="layout">
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <Link to={user?.role === 'ADMIN' ? "/app/dashboard" : "/app/appointments"}>
                <h1>🦷 Sorrisinho</h1>
              </Link>
            </div>

            <nav className="nav">
              {user?.role === 'ADMIN' && (
                <Link to="/app/dashboard" className="nav-link">
                  Dashboard
                </Link>
              )}
              {user?.role === 'ADMIN' && (
                <Link to="/app/appointments" className="nav-link">
                  Consultas Agendadas
                </Link>
              )}
              {user?.role === 'RESPONSIBLE' && (
                <>
                  <Link to="/app/appointments" className="nav-link">
                    Minhas Consultas
                  </Link>
                  <Link to="/app/patients" className="nav-link">
                    Meus Dependentes
                  </Link>
                </>
              )}
            </nav>

            <div className="user-menu">
              <div className="user-info">
                <span className="user-name">{user?.nome}</span>
                <span className="user-role">
                  {user?.role === 'ADMIN' ? 'Dentista' : 'Responsável'}
                </span>
              </div>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">
                Sair
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          <Outlet />
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Sorrisinho. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

