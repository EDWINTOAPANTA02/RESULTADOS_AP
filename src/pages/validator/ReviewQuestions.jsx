import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { mockDatabase, updateQuestion, addAuditLog } from '../../data/mockDatabase';
import { useAuth } from '../../contexts/AuthContext';

const ReviewQuestions = () => {
  const { user } = useAuth();
  const [selectedCareer, setSelectedCareer] = useState('');
  const [reviewingQuestion, setReviewingQuestion] = useState(null);
  const [feedback, setFeedback] = useState('');

  const myAssignments = mockDatabase.validatorAssignments.filter(a => a.validatorId === user.id && a.status === 'active');
  const assignedCareerIds = myAssignments.map(a => a.careerId);
  
  // Obtener todas las preguntas pendientes de las carreras asignadas
  const allPendingQuestions = mockDatabase.questions.filter(q => 
    assignedCareerIds.includes(q.careerId) && q.status === 'pending'
  );

  // Filtrar por carrera seleccionada
  const questionsToReview = selectedCareer 
    ? allPendingQuestions.filter(q => q.careerId === selectedCareer)
    : [];

  const handleApprove = () => {
    if (!feedback.trim()) {
      alert('Por favor proporciona retroalimentación');
      return;
    }

    updateQuestion(reviewingQuestion.id, {
      status: 'approved',
      feedback: feedback,
      validatedAt: new Date().toISOString(),
      validatorId: user.id
    });

    addAuditLog({
      userId: user.id,
      action: 'QUESTION_APPROVED',
      details: `Approved question ${reviewingQuestion.id}`
    });

    alert('Pregunta aprobada exitosamente');
    setReviewingQuestion(null);
    setFeedback('');
  };

  const handleReject = () => {
    if (!feedback.trim()) {
      alert('Por favor proporciona retroalimentación explicando el motivo del rechazo');
      return;
    }

    updateQuestion(reviewingQuestion.id, {
      status: 'rejected',
      feedback: feedback,
      validatedAt: new Date().toISOString(),
      validatorId: user.id
    });

    addAuditLog({
      userId: user.id,
      action: 'QUESTION_REJECTED',
      details: `Rejected question ${reviewingQuestion.id}`
    });

    alert('Pregunta rechazada. El elaborador recibirá tu retroalimentación.');
    setReviewingQuestion(null);
    setFeedback('');
  };

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Validador</span>
        <span>/</span>
        <span>Revisar Preguntas</span>
      </div>

      <h1 style={{ marginBottom: '30px', color: 'var(--primary)' }}>Revisar Preguntas</h1>

      {myAssignments.length === 0 ? (
        <div className="card">
          <div className="alert alert-warning">
            No tienes carreras asignadas. Contacta al administrador.
          </div>
        </div>
      ) : (
        <>
          {/* Selector de Carrera con Tarjetas */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Selecciona una Carrera para Validar</h2>
            <div className="grid grid-3">
              {myAssignments.map(assign => {
                const career = mockDatabase.careers.find(c => c.id === assign.careerId);
                const period = mockDatabase.academicPeriods.find(p => p.id === assign.periodId);
                const pendingCount = allPendingQuestions.filter(q => q.careerId === assign.careerId).length;
                const isSelected = selectedCareer === assign.careerId;

                return (
                  <div
                    key={assign.id}
                    onClick={() => setSelectedCareer(assign.careerId)}
                    style={{
                      padding: '24px',
                      background: isSelected ? 'var(--primary)' : 'var(--light-bg)',
                      color: isSelected ? 'white' : 'var(--text-primary)',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      border: isSelected ? '3px solid var(--secondary)' : '2px solid transparent',
                      transition: 'all 0.3s ease',
                      position: 'relative'
                    }}
                    onMouseEnter={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.borderColor = 'var(--primary)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.borderColor = 'transparent';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }
                    }}
                  >
                    {isSelected && (
                      <div style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        fontSize: '24px'
                      }}>
                        ✓
                      </div>
                    )}
                    <h3 style={{ 
                      marginBottom: '12px', 
                      fontSize: '18px',
                      color: isSelected ? 'white' : 'var(--primary)'
                    }}>
                      {career?.name}
                    </h3>
                    <div style={{ 
                      fontSize: '14px', 
                      marginBottom: '8px',
                      opacity: isSelected ? 0.9 : 0.7
                    }}>
                      Período: {period?.name}
                    </div>
                    <div style={{
                      marginTop: '16px',
                      padding: '12px',
                      background: isSelected ? 'rgba(255, 255, 255, 0.2)' : 'white',
                      borderRadius: '6px',
                      textAlign: 'center'
                    }}>
                      <div style={{ 
                        fontSize: '32px', 
                        fontWeight: '700',
                        color: isSelected ? 'var(--secondary)' : 'var(--primary)'
                      }}>
                        {pendingCount}
                      </div>
                      <div style={{ 
                        fontSize: '14px',
                        color: isSelected ? 'white' : 'var(--text-secondary)'
                      }}>
                        Preguntas Pendientes
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Preguntas de la Carrera Seleccionada */}
          {selectedCareer ? (
            <div className="card">
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                marginBottom: '20px',
                paddingBottom: '16px',
                borderBottom: '2px solid var(--light-bg)'
              }}>
                <h2 style={{ color: 'var(--primary)' }}>
                  Preguntas Pendientes ({questionsToReview.length})
                </h2>
                <button 
                  onClick={() => setSelectedCareer('')}
                  className="btn btn-outline"
                >
                  Cambiar Carrera
                </button>
              </div>

              {questionsToReview.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {questionsToReview.map(question => {
                    const elaborator = mockDatabase.users.find(u => u.id === question.elaboratorId);
                    const period = mockDatabase.academicPeriods.find(p => p.id === question.periodId);

                    return (
                      <div key={question.id} className="card" style={{ 
                        borderLeft: '4px solid var(--secondary)',
                        padding: '20px'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                          <div>
                            <span className="badge badge-warning">Pendiente</span>
                            <span className="badge badge-info" style={{ marginLeft: '8px' }}>
                              {question.difficulty === 'easy' ? 'Fácil' : question.difficulty === 'medium' ? 'Media' : 'Difícil'}
                            </span>
                            <span className="badge badge-secondary" style={{ marginLeft: '8px' }}>
                              {period?.name}
                            </span>
                          </div>
                          <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                            {question.id}
                          </span>
                        </div>

                        <div style={{ marginBottom: '12px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                          <strong>Elaborador:</strong> {elaborator?.name}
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
                                {option} {index === question.correctAnswer && '✓ (Correcta)'}
                              </li>
                            ))}
                          </ol>
                        </div>

                        <div style={{ marginTop: '12px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                          Creada el {new Date(question.createdAt).toLocaleString('es-ES')}
                        </div>

                        <div style={{ marginTop: '16px' }}>
                          <button 
                            onClick={() => {
                              setReviewingQuestion(question);
                              setFeedback('');
                            }} 
                            className="btn btn-primary"
                          >
                            Revisar Pregunta
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-secondary)' }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
                  <h3>No hay preguntas pendientes para esta carrera</h3>
                  <p style={{ marginTop: '8px' }}>Todas las preguntas han sido validadas</p>
                </div>
              )}
            </div>
          ) : (
            <div className="card">
              <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-secondary)' }}>
                <div style={{ fontSize: '64px', marginBottom: '16px' }}>👆</div>
                <h3>Selecciona una carrera para comenzar</h3>
                <p style={{ marginTop: '8px' }}>Elige una de las carreras asignadas arriba para ver las preguntas pendientes</p>
              </div>
            </div>
          )}
        </>
      )}

      {reviewingQuestion && (
        <div className="modal-overlay" onClick={() => setReviewingQuestion(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '700px' }}>
            <div className="modal-header">
              <h2>Validar Pregunta</h2>
              <button onClick={() => setReviewingQuestion(null)} className="close-btn">×</button>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <strong style={{ color: 'var(--primary)' }}>Pregunta:</strong>
              <p style={{ marginTop: '8px' }}>{reviewingQuestion.question}</p>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <strong style={{ color: 'var(--primary)' }}>Opciones:</strong>
              <ol style={{ marginTop: '8px', paddingLeft: '20px' }}>
                {reviewingQuestion.options.map((option, index) => (
                  <li key={index} style={{ 
                    color: index === reviewingQuestion.correctAnswer ? 'var(--green-success)' : 'var(--text-primary)',
                    fontWeight: index === reviewingQuestion.correctAnswer ? '600' : '400',
                    marginBottom: '4px'
                  }}>
                    {option} {index === reviewingQuestion.correctAnswer && '✓'}
                  </li>
                ))}
              </ol>
            </div>

            <div className="input-group">
              <label>Retroalimentación * (obligatoria)</label>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                rows="4"
                placeholder="Proporciona retroalimentación constructiva al elaborador..."
                required
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button onClick={handleApprove} className="btn btn-success">
                ✅ Aprobar
              </button>
              <button onClick={handleReject} className="btn btn-danger">
                ❌ Rechazar
              </button>
              <button onClick={() => setReviewingQuestion(null)} className="btn btn-outline">
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default ReviewQuestions;
