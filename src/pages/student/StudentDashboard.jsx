import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { mockDatabase } from '../../data/mockDatabase';
import { useAuth } from '../../contexts/AuthContext';

const StudentDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const myExams = mockDatabase.exams.filter(e => e.careerId === user.careerId);
  const mySubmissions = mockDatabase.examSubmissions.filter(s => s.studentId === user.id);
  
  const completedExams = mySubmissions.filter(s => s.status === 'completed');
  const averageScore = completedExams.length > 0
    ? (completedExams.reduce((sum, s) => sum + (s.score / s.totalQuestions * 100), 0) / completedExams.length).toFixed(1)
    : 0;

  const stats = {
    availableExams: myExams.length,
    completed: completedExams.length,
    averageScore: averageScore,
    bestScore: completedExams.length > 0 
      ? Math.max(...completedExams.map(s => (s.score / s.totalQuestions * 100))).toFixed(1)
      : 0
  };

  const career = mockDatabase.careers.find(c => c.id === user.careerId);

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Estudiante</span>
        <span>/</span>
        <span>Dashboard</span>
      </div>

      <h1 style={{ marginBottom: '30px', color: 'var(--primary)' }}>Panel del Estudiante</h1>

      <div className="card" style={{ marginBottom: '30px', background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)', color: 'white' }}>
        <h2 style={{ marginBottom: '8px' }}>{user.name}</h2>
        <p style={{ opacity: 0.9 }}>Carrera: {career?.name}</p>
      </div>

      <div className="grid grid-4" style={{ marginBottom: '30px' }}>
        <div className="stat-card">
          <h3>Exámenes Disponibles</h3>
          <div className="value">{stats.availableExams}</div>
        </div>
        <div className="stat-card">
          <h3>Completados</h3>
          <div className="value" style={{ color: 'var(--green-success)' }}>{stats.completed}</div>
        </div>
        <div className="stat-card">
          <h3>Promedio</h3>
          <div className="value" style={{ color: 'var(--secondary)' }}>{stats.averageScore}%</div>
        </div>
        <div className="stat-card">
          <h3>Mejor Nota</h3>
          <div className="value" style={{ color: 'var(--primary)' }}>{stats.bestScore}%</div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Exámenes Disponibles</h2>
          {myExams.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {myExams.map(exam => {
                const submission = mySubmissions.find(s => s.examId === exam.id);
                
                return (
                  <div key={exam.id} style={{ 
                    padding: '16px', 
                    background: 'var(--light-bg)', 
                    borderRadius: '8px',
                    borderLeft: `4px solid ${submission ? 'var(--green-success)' : 'var(--primary)'}`
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <strong style={{ color: 'var(--primary)' }}>{exam.title}</strong>
                      {submission ? (
                        <span className="badge badge-success">Completado</span>
                      ) : (
                        <span className="badge badge-warning">Pendiente</span>
                      )}
                    </div>
                    <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                      {exam.totalQuestions} preguntas • {exam.duration} minutos
                    </div>
                    {submission && (
                      <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--green-success)' }}>
                        ✅ Completado: {submission.score}/{submission.totalQuestions} correctas
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <p style={{ color: 'var(--text-secondary)' }}>No hay exámenes disponibles</p>
          )}
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Acciones Rápidas</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button onClick={() => navigate('/student/exams')} className="btn btn-primary">
              📝 Ver Mis Exámenes
            </button>
          </div>

          {completedExams.length > 0 && (
            <div style={{ marginTop: '30px' }}>
              <h3 style={{ marginBottom: '16px', color: 'var(--primary)', fontSize: '16px' }}>
                Últimos Resultados
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {completedExams.slice(-3).reverse().map(submission => {
                  const exam = mockDatabase.exams.find(e => e.id === submission.examId);
                  const percentage = (submission.score / submission.totalQuestions * 100).toFixed(1);
                  
                  return (
                    <div key={submission.id} style={{ 
                      padding: '12px', 
                      background: 'var(--light-bg)', 
                      borderRadius: '6px',
                      borderLeft: '3px solid var(--green-success)'
                    }}>
                      <div style={{ fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>
                        {exam?.title}
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                        {submission.score}/{submission.totalQuestions} ({percentage}%)
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default StudentDashboard;
