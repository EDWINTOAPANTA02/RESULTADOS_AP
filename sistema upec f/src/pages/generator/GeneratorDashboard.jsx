import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { mockDatabase } from '../../data/mockDatabase';
import { useAuth } from '../../contexts/AuthContext';

const GeneratorDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const myAssignments = mockDatabase.generatorAssignments.filter(a => a.generatorId === user.id);
  const myExams = mockDatabase.exams.filter(e => e.generatorId === user.id);

  const stats = {
    assignments: myAssignments.length,
    examsGenerated: myExams.length,
    activeExams: myExams.filter(e => e.status === 'active').length,
    totalSubmissions: mockDatabase.examSubmissions.filter(s => 
      myExams.some(e => e.id === s.examId)
    ).length
  };

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Generador</span>
        <span>/</span>
        <span>Dashboard</span>
      </div>

      <h1 style={{ marginBottom: '30px', color: 'var(--primary)' }}>Panel del Generador de Exámenes</h1>

      <div className="grid grid-4" style={{ marginBottom: '30px' }}>
        <div className="stat-card">
          <h3>Asignaciones</h3>
          <div className="value">{stats.assignments}</div>
        </div>
        <div className="stat-card">
          <h3>Exámenes Generados</h3>
          <div className="value">{stats.examsGenerated}</div>
        </div>
        <div className="stat-card">
          <h3>Exámenes Activos</h3>
          <div className="value" style={{ color: 'var(--green-success)' }}>{stats.activeExams}</div>
        </div>
        <div className="stat-card">
          <h3>Total Aplicaciones</h3>
          <div className="value" style={{ color: 'var(--secondary)' }}>{stats.totalSubmissions}</div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Mis Asignaciones</h2>
          {myAssignments.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {myAssignments.map(assign => {
                const career = mockDatabase.careers.find(c => c.id === assign.careerId);
                const approvedQuestions = mockDatabase.questions.filter(q => 
                  q.careerId === assign.careerId && q.status === 'approved'
                ).length;
                
                return (
                  <div key={assign.id} style={{ 
                    padding: '16px', 
                    background: 'var(--light-bg)', 
                    borderRadius: '8px',
                    borderLeft: '4px solid var(--primary)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <strong style={{ color: 'var(--primary)' }}>{career?.name}</strong>
                      <span className="badge badge-success">{approvedQuestions} preguntas</span>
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
            <button onClick={() => navigate('/generator/create')} className="btn btn-primary">
              ➕ Generar Nuevo Examen
            </button>
            <button onClick={() => navigate('/generator/exams')} className="btn btn-secondary">
              📄 Ver Mis Exámenes
            </button>
          </div>

          <div style={{ marginTop: '30px' }}>
            <h3 style={{ marginBottom: '16px', color: 'var(--primary)', fontSize: '16px' }}>
              Exámenes Recientes
            </h3>
            {myExams.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {myExams.slice(-3).reverse().map(exam => (
                  <div key={exam.id} style={{ 
                    padding: '12px', 
                    background: 'var(--light-bg)', 
                    borderRadius: '6px',
                    borderLeft: '3px solid var(--secondary)'
                  }}>
                    <div style={{ fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>
                      {exam.title}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                      {exam.totalQuestions} preguntas • {exam.duration} min
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                No has generado exámenes aún
              </p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default GeneratorDashboard;
