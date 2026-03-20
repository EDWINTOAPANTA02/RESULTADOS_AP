import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { mockDatabase } from '../../data/mockDatabase';
import { useAuth } from '../../contexts/AuthContext';

const MyQuestions = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState('all');

  const myQuestions = mockDatabase.questions.filter(q => q.elaboratorId === user.id);
  
  const filteredQuestions = filterStatus === 'all' 
    ? myQuestions 
    : myQuestions.filter(q => q.status === filterStatus);

  const getStatusBadge = (status) => {
    const badges = {
      pending: { class: 'warning', text: 'Pendiente' },
      approved: { class: 'success', text: 'Aprobada' },
      rejected: { class: 'danger', text: 'Rechazada' }
    };
    return badges[status] || badges.pending;
  };

  const getDifficultyBadge = (difficulty) => {
    const badges = {
      easy: { class: 'success', text: 'Fácil' },
      medium: { class: 'warning', text: 'Media' },
      hard: { class: 'danger', text: 'Difícil' }
    };
    return badges[difficulty] || badges.medium;
  };

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Elaborador</span>
        <span>/</span>
        <span>Mis Preguntas</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: 'var(--primary)' }}>Mis Preguntas</h1>
        <button onClick={() => navigate('/elaborator/create')} className="btn btn-primary">
          ➕ Crear Pregunta
        </button>
      </div>

      <div className="card">
        <div style={{ marginBottom: '20px', display: 'flex', gap: '16px', alignItems: 'center' }}>
          <label style={{ fontWeight: '500' }}>Filtrar por estado:</label>
          <select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #ddd' }}
          >
            <option value="all">Todas ({myQuestions.length})</option>
            <option value="pending">Pendientes ({myQuestions.filter(q => q.status === 'pending').length})</option>
            <option value="approved">Aprobadas ({myQuestions.filter(q => q.status === 'approved').length})</option>
            <option value="rejected">Rechazadas ({myQuestions.filter(q => q.status === 'rejected').length})</option>
          </select>
        </div>

        {filteredQuestions.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {filteredQuestions.map(question => {
              const career = mockDatabase.careers.find(c => c.id === question.careerId);
              const statusBadge = getStatusBadge(question.status);
              const difficultyBadge = getDifficultyBadge(question.difficulty);

              return (
                <div key={question.id} className="card" style={{ 
                  borderLeft: `4px solid ${question.status === 'approved' ? 'var(--green-success)' : question.status === 'rejected' ? 'var(--red)' : 'var(--secondary)'}`,
                  padding: '20px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <div>
                      <span className={`badge badge-${statusBadge.class}`}>{statusBadge.text}</span>
                      <span className={`badge badge-${difficultyBadge.class}`} style={{ marginLeft: '8px' }}>
                        {difficultyBadge.text}
                      </span>
                      <span style={{ marginLeft: '12px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                        {career?.name}
                      </span>
                    </div>
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                      {question.id}
                    </span>
                  </div>

                  <div style={{ marginBottom: '12px' }}>
                    <strong style={{ color: 'var(--primary)' }}>Pregunta:</strong>
                    <p style={{ marginTop: '8px', color: 'var(--text-primary)' }}>{question.question}</p>
                  </div>

                  <div style={{ marginBottom: '12px' }}>
                    <strong style={{ color: 'var(--primary)' }}>Opciones:</strong>
                    <ol style={{ marginTop: '8px', paddingLeft: '20px' }}>
                      {question.options.map((option, index) => (
                        <li key={index} style={{ 
                          color: index === question.correctAnswer ? 'var(--green-success)' : 'var(--text-primary)',
                          fontWeight: index === question.correctAnswer ? '600' : '400',
                          marginBottom: '4px'
                        }}>
                          {option} {index === question.correctAnswer && '✓'}
                        </li>
                      ))}
                    </ol>
                  </div>

                  {question.feedback && (
                    <div style={{ 
                      marginTop: '12px', 
                      padding: '12px', 
                      background: 'var(--light-bg)', 
                      borderRadius: '6px',
                      borderLeft: '3px solid var(--primary)'
                    }}>
                      <strong style={{ color: 'var(--primary)' }}>Retroalimentación del Validador:</strong>
                      <p style={{ marginTop: '8px', color: 'var(--text-primary)' }}>{question.feedback}</p>
                      {question.validatedAt && (
                        <small style={{ color: 'var(--text-secondary)' }}>
                          Validado el {new Date(question.validatedAt).toLocaleString('es-ES')}
                        </small>
                      )}
                    </div>
                  )}

                  <div style={{ marginTop: '12px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                    Creada el {new Date(question.createdAt).toLocaleString('es-ES')}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-secondary)' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📝</div>
            <h3>No hay preguntas</h3>
            <p style={{ marginTop: '8px' }}>
              {filterStatus === 'all' 
                ? 'Aún no has creado ninguna pregunta' 
                : `No tienes preguntas ${filterStatus === 'pending' ? 'pendientes' : filterStatus === 'approved' ? 'aprobadas' : 'rechazadas'}`}
            </p>
            <button onClick={() => navigate('/elaborator/create')} className="btn btn-primary" style={{ marginTop: '20px' }}>
              Crear Primera Pregunta
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default MyQuestions;
