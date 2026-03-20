import React from 'react';
import { useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center',
      flexDirection: 'column',
      gap: '20px',
      padding: '20px'
    }}>
      <h1 style={{ fontSize: '72px', color: 'var(--red)' }}>403</h1>
      <h2 style={{ color: 'var(--text-primary)' }}>Acceso No Autorizado</h2>
      <p style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>
        No tienes permisos para acceder a esta página
      </p>
      <button onClick={() => navigate(-1)} className="btn btn-primary">
        Volver
      </button>
    </div>
  );
};

export default Unauthorized;
