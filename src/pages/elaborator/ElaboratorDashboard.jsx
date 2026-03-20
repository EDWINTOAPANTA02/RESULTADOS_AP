import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { mockDatabase } from '../../data/mockDatabase';
import { useAuth } from '../../contexts/AuthContext';

const ElaboratorDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const myAssignments = mockDatabase.elaboratorAssignments.filter(a => a.elaboratorId === user.id);
  const myQuestions = mockDatabase.questions.filter(q => q.elaboratorId === user.id);
  
  const stats = {
    assignments: myAssignments.length,
    totalQuestions: myQuestions.length,
    approved: myQuestions.filter(q => q.status === 'approved').length,
    pending: myQuestions.filter(q => q.status === 'pending').length,
    rejected: myQuestions.filter(q => q.status === 'rejected').length
  };

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Elaborador</span>
        <span>/</span>
        <span>Dashboard</span>
      </div>

      <h1 style={{ marginBottom: '30px', color: 'var(--primary)' }}>Panel del Elaborador</h1>

      <div className="grid grid-4" style={{ marginBottom: '30px' }}>
        <div className="stat-card">
          <h3>Asignaciones</h3>
          <div className="value">{stats.assignments}</div>
        </div>
        <div className="stat-card">
          <h3>Total Preguntas</h3>
          <div className="value">{stats.totalQuestions}</div>
        </div>
        <div className="stat-card">
          <h3>Aprobadas</h3>
          <div className="value" style={{ color: 'var(--green-success)' }}>{stats.approved}</div>
        </div>
        <div className="stat-card">
          <h3>Pendientes</h3>
          <div className="value" style={{ color: 'var(--secondary)' }}>{stats.pending}</div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Mis Asignaciones</h2>
          {myAssignments.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {myAssignments.map(assign => {
                const career = mockDatabase.careers.find(c => c.id === assign.careerId);
                const progress = (assign.questionsCreated / assign.questionLimit * 100).toFixed(0);
                const isExpired = new Date(assign.deadline) < new Date();
                
                return (
                  <div key={assign.id} style={{ 
                    padding: '16px', 
                    background: 'var(--light-bg)', 
                    borderRadius: '8px',
                    borderLeft: `4px solid ${isExpired ? 'var(--red)' : 'var(--primary)'}`
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <strong style={{ color: 'var(--primary)' }}>{career?.name}</strong>
                      <span className={`badge badge-${isExpired ? 'danger' : 'success'}`}>
                        {isExpired ? 'Expirado' : 'Activo'}
                      </span>
                    </div>
                    <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                      Límite: {assign.questionLimit} preguntas | Creadas: {assign.questionsCreated}
                    </div>
                    <div style={{ background: '#e0e0e0', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{ 
                        width: `${progress}%`, 
                        height: '100%', 
                        background: progress >= 100 ? 'var(--green-success)' : 'var(--primary)',
                        transition: 'width 0.3s'
                      }}></div>
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      Fecha límite: {new Date(assign.deadline).toLocaleDateString('es-ES')}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p style={{ color: 'var(--text-secondary)' }}>No tienes asignaciones activas</p>
          )}
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Acciones Rápidas</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button onClick={() => navigate('/elaborator/create')} className="btn btn-primary">
              ➕ Crear Nueva Pregunta
            </button>
            <button onClick={() => navigate('/elaborator/questions')} className="btn btn-secondary">
              📝 Ver Mis Preguntas
            </button>
          </div>

          <div style={{ marginTop: '30px' }}>
            <h3 style={{ marginBottom: '16px', color: 'var(--primary)', fontSize: '16px' }}>
              Estado de Preguntas
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: 'var(--light-bg)', borderRadius: '4px' }}>
                <span>Aprobadas</span>
                <span className="badge badge-success">{stats.approved}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: 'var(--light-bg)', borderRadius: '4px' }}>
                <span>Pendientes</span>
                <span className="badge badge-warning">{stats.pending}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: 'var(--light-bg)', borderRadius: '4px' }}>
                <span>Rechazadas</span>
                <span className="badge badge-danger">{stats.rejected}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ElaboratorDashboard;
