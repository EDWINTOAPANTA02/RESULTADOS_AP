import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import './Layout.css';

const Layout = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, changeLanguage, t } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getMenuItems = () => {
    const roleMenus = {
      administrator: [
        { path: '/admin', icon: '📊', label: 'Dashboard' },
        { path: '/admin/hierarchy', icon: '🏛️', label: 'Jerarquía' },
        { path: '/admin/users', icon: '👥', label: 'Usuarios' },
        { path: '/admin/assignments', icon: '📝', label: 'Asignaciones' },
        { path: '/admin/analytics', icon: '📈', label: 'Analíticas' },
        { path: '/admin/audit', icon: '📋', label: 'Auditoría' }
      ],
      elaborator: [
        { path: '/elaborator', icon: '📊', label: 'Dashboard' },
        { path: '/elaborator/questions', icon: '❓', label: 'Mis Preguntas' },
        { path: '/elaborator/create', icon: '➕', label: 'Crear Pregunta' }
      ],
      validator: [
        { path: '/validator', icon: '📊', label: 'Dashboard' },
        { path: '/validator/review', icon: '✅', label: 'Revisar Preguntas' }
      ],
      generator: [
        { path: '/generator', icon: '📊', label: 'Dashboard' },
        { path: '/generator/create', icon: '📝', label: 'Generar Examen' },
        { path: '/generator/exams', icon: '📄', label: 'Exámenes' }
      ],
      student: [
        { path: '/student', icon: '📊', label: 'Dashboard' },
        { path: '/student/exams', icon: '📝', label: 'Mis Exámenes' }
      ],
      visualizer: [
        { path: '/visualizer', icon: '📊', label: 'Dashboard' },
        { path: '/visualizer/analytics', icon: '📈', label: 'Analíticas' },
        { path: '/visualizer/reports', icon: '📄', label: 'Reportes' }
      ]
    };
    return roleMenus[user?.role] || [];
  };

  return (
    <div className="layout">
      <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <img src="/upec-logo.svg" alt="UPEC" className="logo" />
          {!sidebarCollapsed && <span className="logo-text">UPEC</span>}
        </div>
        <nav className="sidebar-nav">
          {getMenuItems().map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`nav-item ${window.location.pathname === item.path ? 'active' : ''}`}
              title={item.label}
            >
              <span className="nav-icon">{item.icon}</span>
              {!sidebarCollapsed && <span className="nav-label">{item.label}</span>}
            </button>
          ))}
        </nav>
        <button
          className="sidebar-toggle"
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        >
          {sidebarCollapsed ? '→' : '←'}
        </button>
      </aside>

      <div className="main-container">
        <header className="header">
          <div className="header-left">
            <h1 className="system-title">Sistema de Evaluación por Competencias</h1>
          </div>
          <div className="header-right">
            <button onClick={toggleTheme} className="icon-btn" title="Cambiar tema">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            <select
              value={language}
              onChange={(e) => changeLanguage(e.target.value)}
              className="language-selector"
            >
              <option value="es">🇪🇸 ES</option>
              <option value="en">🇬🇧 EN</option>
            </select>
            <div className="user-info">
              <span className="user-name">{user?.name}</span>
              <span className="user-role">{user?.role}</span>
            </div>
            <button onClick={handleLogout} className="btn btn-danger btn-sm">
              {t('logout')}
            </button>
          </div>
        </header>

        <main className="content">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
