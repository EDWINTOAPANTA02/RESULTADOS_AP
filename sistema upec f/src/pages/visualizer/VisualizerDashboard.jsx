import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { mockDatabase } from '../../data/mockDatabase';

const VisualizerDashboard = () => {
  const navigate = useNavigate();

  const stats = {
    totalExams: mockDatabase.exams.length,
    totalSubmissions: mockDatabase.examSubmissions.length,
    totalStudents: mockDatabase.users.filter(u => u.role === 'student').length,
    totalQuestions: mockDatabase.questions.filter(q => q.status === 'approved').length
  };

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Visualizador</span>
        <span>/</span>
        <span>Dashboard</span>
      </div>

      <h1 style={{ marginBottom: '30px', color: 'var(--primary)' }}>Panel del Visualizador</h1>

      <div className="grid grid-4" style={{ marginBottom: '30px' }}>
        <div className="stat-card">
          <h3>Exámenes Generados</h3>
          <div className="value">{stats.totalExams}</div>
        </div>
        <div className="stat-card">
          <h3>Aplicaciones</h3>
          <div className="value" style={{ color: 'var(--secondary)' }}>{stats.totalSubmissions}</div>
        </div>
        <div className="stat-card">
          <h3>Estudiantes</h3>
          <div className="value" style={{ color: 'var(--primary)' }}>{stats.totalStudents}</div>
        </div>
        <div className="stat-card">
          <h3>Preguntas Aprobadas</h3>
          <div className="value" style={{ color: 'var(--green-success)' }}>{stats.totalQuestions}</div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Acciones Rápidas</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button onClick={() => navigate('/visualizer/analytics')} className="btn btn-primary">
              📈 Ver Analíticas por Competencias
            </button>
            <button onClick={() => navigate('/visualizer/reports')} className="btn btn-secondary">
              📄 Generar Reportes
            </button>
          </div>
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Resumen General</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ padding: '12px', background: 'var(--light-bg)', borderRadius: '6px' }}>
              <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Tasa de Completitud
              </div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--primary)' }}>
                {stats.totalExams > 0 ? ((stats.totalSubmissions / (stats.totalExams * stats.totalStudents)) * 100).toFixed(1) : 0}%
              </div>
            </div>
            <div style={{ padding: '12px', background: 'var(--light-bg)', borderRadius: '6px' }}>
              <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Promedio General
              </div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--green-success)' }}>
                {mockDatabase.examSubmissions.length > 0 
                  ? (mockDatabase.examSubmissions.reduce((sum, s) => sum + (s.score / s.totalQuestions * 100), 0) / mockDatabase.examSubmissions.length).toFixed(1)
                  : 0}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default VisualizerDashboard;
