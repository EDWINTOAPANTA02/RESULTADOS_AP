import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { mockDatabase } from '../../data/mockDatabase';

const AdminDashboard = () => {
  const navigate = useNavigate();

  const stats = {
    institutions: mockDatabase.institutions.length,
    campuses: mockDatabase.campuses.length,
    faculties: mockDatabase.faculties.length,
    careers: mockDatabase.careers.length,
    users: mockDatabase.users.length,
    questions: mockDatabase.questions.length,
    exams: mockDatabase.exams.length,
    activeAssignments: mockDatabase.elaboratorAssignments.filter(a => a.status === 'active').length
  };

  const recentLogs = mockDatabase.auditLogs.slice(-5).reverse();

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Administrador</span>
        <span>/</span>
        <span>Dashboard</span>
      </div>

      <h1 style={{ marginBottom: '30px', color: 'var(--primary)' }}>Panel de Administración</h1>

      <div className="grid grid-4" style={{ marginBottom: '30px' }}>
        <div className="stat-card">
          <h3>Instituciones</h3>
          <div className="value">{stats.institutions}</div>
        </div>
        <div className="stat-card">
          <h3>Campus</h3>
          <div className="value">{stats.campuses}</div>
        </div>
        <div className="stat-card">
          <h3>Facultades</h3>
          <div className="value">{stats.faculties}</div>
        </div>
        <div className="stat-card">
          <h3>Carreras</h3>
          <div className="value">{stats.careers}</div>
        </div>
      </div>

      <div className="grid grid-4" style={{ marginBottom: '30px' }}>
        <div className="stat-card">
          <h3>Usuarios</h3>
          <div className="value">{stats.users}</div>
        </div>
        <div className="stat-card">
          <h3>Preguntas</h3>
          <div className="value">{stats.questions}</div>
        </div>
        <div className="stat-card">
          <h3>Exámenes</h3>
          <div className="value">{stats.exams}</div>
        </div>
        <div className="stat-card">
          <h3>Asignaciones Activas</h3>
          <div className="value">{stats.activeAssignments}</div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Acciones Rápidas</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button onClick={() => navigate('/admin/hierarchy')} className="btn btn-primary">
              🏛️ Gestionar Jerarquía
            </button>
            <button onClick={() => navigate('/admin/users')} className="btn btn-primary">
              👥 Gestionar Usuarios
            </button>
            <button onClick={() => navigate('/admin/assignments')} className="btn btn-primary">
              📝 Gestionar Asignaciones
            </button>
            <button onClick={() => navigate('/admin/analytics')} className="btn btn-secondary">
              📈 Ver Analíticas
            </button>
            <button onClick={() => navigate('/admin/audit')} className="btn btn-outline">
              📋 Registro de Auditoría
            </button>
          </div>
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Actividad Reciente</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {recentLogs.length > 0 ? (
              recentLogs.map(log => (
                <div key={log.id} style={{ 
                  padding: '12px', 
                  background: 'var(--light-bg)', 
                  borderRadius: '6px',
                  borderLeft: '3px solid var(--primary)'
                }}>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    {new Date(log.timestamp).toLocaleString('es-ES')}
                  </div>
                  <div style={{ fontSize: '14px', color: 'var(--text-primary)' }}>
                    {log.details}
                  </div>
                </div>
              ))
            ) : (
              <p style={{ color: 'var(--text-secondary)' }}>No hay actividad reciente</p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
