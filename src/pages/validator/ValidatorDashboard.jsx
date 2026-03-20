import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { mockDatabase } from '../../data/mockDatabase';
import { useAuth } from '../../contexts/AuthContext';

const ValidatorDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const myAssignments = mockDatabase.validatorAssignments.filter(a => a.validatorId === user.id);
  const assignedCareerIds = myAssignments.map(a => a.careerId);
  const questionsToReview = mockDatabase.questions.filter(q => 
    assignedCareerIds.includes(q.careerId) && q.status === 'pending'
  );
  const reviewedQuestions = mockDatabase.questions.filter(q => 
    q.validatorId === user.id
  );

  const stats = {
    assignments: myAssignments.length,
    pending: questionsToReview.length,
    approved: reviewedQuestions.filter(q => q.status === 'approved').length,
    rejected: reviewedQuestions.filter(q => q.status === 'rejected').length
  };

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Validador</span>
        <span>/</span>
        <span>Dashboard</span>
      </div>

      <h1 style={{ marginBottom: '30px', color: 'var(--primary)' }}>Panel del Validador</h1>

      <div className="grid grid-4" style={{ marginBottom: '30px' }}>
        <div className="stat-card">
          <h3>Asignaciones</h3>
          <div className="value">{stats.assignments}</div>
        </div>
        <div className="stat-card">
          <h3>Pendientes</h3>
          <div className="value" style={{ color: 'var(--secondary)' }}>{stats.pending}</div>
        </div>
        <div className="stat-card">
          <h3>Aprobadas</h3>
          <div className="value" style={{ color: 'var(--green-success)' }}>{stats.approved}</div>
        </div>
        <div className="stat-card">
          <h3>Rechazadas</h3>
          <div className="value" style={{ color: 'var(--red)' }}>{stats.rejected}</div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Mis Asignaciones</h2>
          {myAssignments.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {myAssignments.map(assign => {
                const career = mockDatabase.careers.find(c => c.id === assign.careerId);
                const pendingCount = questionsToReview.filter(q => q.careerId === assign.careerId).length;
                
                return (
                  <div key={assign.id} style={{ 
                    padding: '16px', 
                    background: 'var(--light-bg)', 
                    borderRadius: '8px',
                    borderLeft: '4px solid var(--primary)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <strong style={{ color: 'var(--primary)' }}>{career?.name}</strong>
                      <span className="badge badge-warning">{pendingCount} pendientes</span>
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                      Asignado el {new Date(assign.createdAt).toLocaleDateString('es-ES')}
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
            <button onClick={() => navigate('/validator/review')} className="btn btn-primary">
              ✅ Revisar Preguntas
            </button>
          </div>

          {stats.pending > 0 && (
            <div className="alert alert-warning" style={{ marginTop: '20px' }}>
              <strong>⚠️ Atención:</strong> Tienes {stats.pending} pregunta{stats.pending > 1 ? 's' : ''} pendiente{stats.pending > 1 ? 's' : ''} de revisión
            </div>
          )}

          <div style={{ marginTop: '30px' }}>
            <h3 style={{ marginBottom: '16px', color: 'var(--primary)', fontSize: '16px' }}>
              Resumen de Validaciones
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: 'var(--light-bg)', borderRadius: '4px' }}>
                <span>Total Revisadas</span>
                <span className="badge badge-info">{reviewedQuestions.length}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: 'var(--light-bg)', borderRadius: '4px' }}>
                <span>Tasa de Aprobación</span>
                <span className="badge badge-success">
                  {reviewedQuestions.length > 0 ? ((stats.approved / reviewedQuestions.length) * 100).toFixed(0) : 0}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ValidatorDashboard;
