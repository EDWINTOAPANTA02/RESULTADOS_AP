import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Login.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    const result = login(username, password);
    
    if (result.success) {
      const roleRoutes = {
        administrator: '/admin',
        elaborator: '/elaborator',
        validator: '/validator',
        generator: '/generator',
        student: '/student',
        visualizer: '/visualizer'
      };
      navigate(roleRoutes[result.user.role] || '/');
    } else {
      setError(result.message);
    }
  };

  const testCredentials = [
    { role: 'Administrador', username: 'admin', password: 'admin123' },
    { role: 'Elaborador', username: 'elaborador1', password: 'elab123' },
    { role: 'Validador', username: 'validador1', password: 'valid123' },
    { role: 'Generador', username: 'generador1', password: 'gen123' },
    { role: 'Estudiante', username: 'estudiante1', password: 'est123' },
    { role: 'Visualizador', username: 'visualizador1', password: 'vis123' }
  ];

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <img src="/upec-logo.svg" alt="UPEC" className="login-logo" />
          <h1>Universidad Politécnica Estatal del Carchi</h1>
          <h2>Sistema de Evaluación por Competencias</h2>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="alert alert-error">{error}</div>}
          
          <div className="input-group">
            <label>Usuario</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ingrese su usuario"
              required
            />
          </div>

          <div className="input-group">
            <label>Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ingrese su contraseña"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Iniciar Sesión
          </button>
        </form>

        <div className="test-credentials">
          <h3>Credenciales de Prueba</h3>
          <div className="credentials-grid">
            {testCredentials.map((cred, index) => (
              <div key={index} className="credential-item">
                <strong>{cred.role}</strong>
                <div className="credential-details">
                  <span>👤 {cred.username}</span>
                  <span>🔑 {cred.password}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
