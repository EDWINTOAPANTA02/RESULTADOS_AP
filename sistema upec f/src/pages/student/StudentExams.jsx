import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { mockDatabase, addSubmission, addAuditLog } from '../../data/mockDatabase';
import { useAuth } from '../../contexts/AuthContext';

const StudentExams = () => {
  const { user } = useAuth();
  const [activeExam, setActiveExam] = useState(null);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(null);
  const [tabChanges, setTabChanges] = useState(0);
  const [timerInterval, setTimerInterval] = useState(null);

  const myExams = mockDatabase.exams.filter(e => e.careerId === user.careerId);
  const mySubmissions = mockDatabase.examSubmissions.filter(s => s.studentId === user.id);

  const startExam = (exam) => {
    const version = ['A', 'B', 'C'][Math.floor(Math.random() * 3)];
    setActiveExam({ ...exam, version });
    setAnswers({});
    setTimeLeft(exam.duration * 60);
    setTabChanges(0);

    addAuditLog({
      userId: user.id,
      action: 'EXAM_STARTED',
      details: `Started exam ${exam.id} version ${version}`
    });

    // Simulate countdown
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmit(true, interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    setTimerInterval(interval);
  };

  const handleSubmit = (autoSubmit = false, intervalToClear = null) => {
    // Limpiar el intervalo del temporizador
    if (intervalToClear) {
      clearInterval(intervalToClear);
    } else if (timerInterval) {
      clearInterval(timerInterval);
    }

    const questions = mockDatabase.questions.filter(q => 
      activeExam.questionIds.includes(q.id)
    );

    let score = 0;
    const answerArray = [];
    
    questions.forEach((q, index) => {
      const answer = answers[index] !== undefined ? answers[index] : -1;
      answerArray.push(answer);
      if (answer === q.correctAnswer) score++;
    });

    addSubmission({
      examId: activeExam.id,
      studentId: user.id,
      version: activeExam.version,
      answers: answerArray,
      score: score,
      totalQuestions: questions.length,
      startedAt: new Date(Date.now() - (activeExam.duration * 60 - timeLeft) * 1000).toISOString(),
      submittedAt: new Date().toISOString(),
      status: 'completed',
      tabChanges: tabChanges
    });

    addAuditLog({
      userId: user.id,
      action: 'EXAM_SUBMITTED',
      details: `Submitted exam ${activeExam.id} with score ${score}/${questions.length}`
    });

    // Limpiar estados primero
    setActiveExam(null);
    setAnswers({});
    setTimeLeft(null);
    setTimerInterval(null);

    // Mostrar alerta después de limpiar estados
    setTimeout(() => {
      alert(autoSubmit 
        ? `Tiempo agotado. Examen enviado automáticamente.\n✅ Examen completado`
        : `✅ Examen enviado exitosamente.\nExamen completado`
      );
    }, 100);
  };

  if (activeExam) {
    const questions = mockDatabase.questions.filter(q => 
      activeExam.questionIds.includes(q.id)
    );
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    return (
      <Layout>
        <div style={{ 
          position: 'sticky', 
          top: 'var(--header-height)', 
          background: 'var(--white)', 
          padding: '20px', 
          boxShadow: 'var(--shadow-md)',
          zIndex: 50,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h2 style={{ color: 'var(--primary)', marginBottom: '4px' }}>{activeExam.title}</h2>
            <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
              Versión {activeExam.version} • {questions.length} preguntas
            </span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ 
              fontSize: '32px', 
              fontWeight: '700', 
              color: timeLeft < 300 ? 'var(--red)' : 'var(--primary)',
              fontFamily: 'monospace'
            }}>
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </div>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Tiempo restante
            </span>
          </div>
        </div>

        <div style={{ padding: '30px' }}>
          {questions.map((question, index) => (
            <div key={index} className="card" style={{ marginBottom: '20px' }}>
              <div style={{ marginBottom: '16px' }}>
                <span className="badge badge-primary">Pregunta {index + 1}</span>
                <span className="badge badge-secondary" style={{ marginLeft: '8px' }}>
                  {question.difficulty === 'easy' ? 'Fácil' : question.difficulty === 'medium' ? 'Media' : 'Difícil'}
                </span>
              </div>
              <h3 style={{ marginBottom: '20px', color: 'var(--text-primary)' }}>
                {question.question}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {question.options.map((option, optIndex) => (
                  <label key={optIndex} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    padding: '12px', 
                    background: answers[index] === optIndex ? 'var(--primary)' : 'var(--light-bg)',
                    color: answers[index] === optIndex ? 'white' : 'var(--text-primary)',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    transition: 'var(--transition)'
                  }}>
                    <input
                      type="radio"
                      name={`question-${index}`}
                      checked={answers[index] === optIndex}
                      onChange={() => setAnswers({ ...answers, [index]: optIndex })}
                      style={{ marginRight: '12px' }}
                    />
                    {option}
                  </label>
                ))}
              </div>
            </div>
          ))}

          <div className="card" style={{ background: 'var(--primary)', color: 'white', textAlign: 'center' }}>
            <h3 style={{ marginBottom: '16px' }}>¿Listo para enviar?</h3>
            <p style={{ marginBottom: '20px', opacity: 0.9 }}>
              Has respondido {Object.keys(answers).length} de {questions.length} preguntas
            </p>
            <button 
              onClick={() => {
                if (window.confirm('¿Estás seguro de enviar el examen? No podrás modificar tus respuestas.')) {
                  handleSubmit(false);
                }
              }}
              className="btn btn-secondary"
              style={{ fontSize: '16px', padding: '12px 32px' }}
            >
              Enviar Examen
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Estudiante</span>
        <span>/</span>
        <span>Mis Exámenes</span>
      </div>

      <h1 style={{ marginBottom: '30px', color: 'var(--primary)' }}>Mis Exámenes</h1>

      <div className="grid grid-2">
        {myExams.map(exam => {
          const submission = mySubmissions.find(s => s.examId === exam.id);
          
          return (
            <div key={exam.id} className="card" style={{ 
              borderLeft: `4px solid ${submission ? 'var(--green-success)' : 'var(--primary)'}`
            }}>
              <div style={{ marginBottom: '12px' }}>
                {submission ? (
                  <span className="badge badge-success">Completado</span>
                ) : (
                  <span className="badge badge-warning">Pendiente</span>
                )}
              </div>
              <h2 style={{ color: 'var(--primary)', marginBottom: '12px' }}>{exam.title}</h2>
              <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                <div>📝 {exam.totalQuestions} preguntas</div>
                <div>⏱️ {exam.duration} minutos</div>
                <div>📅 Creado el {new Date(exam.createdAt).toLocaleDateString('es-ES')}</div>
              </div>
              
              {submission ? (
                <div style={{ 
                  padding: '16px', 
                  background: 'var(--light-bg)', 
                  borderRadius: '8px',
                  marginTop: '16px'
                }}>
                  <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--green-success)', marginBottom: '8px' }}>
                    ✅ Completado
                  </div>
                  <div style={{ fontSize: '16px', color: 'var(--text-secondary)' }}>
                    {submission.score} respuestas correctas de {submission.totalQuestions}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '8px' }}>
                    Completado el {new Date(submission.submittedAt).toLocaleString('es-ES')}
                  </div>
                </div>
              ) : (
                <button 
                  onClick={() => startExam(exam)}
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: '16px' }}
                >
                  Iniciar Examen
                </button>
              )}
            </div>
          );
        })}
      </div>

      {myExams.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>📝</div>
          <h3 style={{ color: 'var(--text-secondary)' }}>No hay exámenes disponibles</h3>
          <p style={{ marginTop: '8px', color: 'var(--text-secondary)' }}>
            Aún no se han generado exámenes para tu carrera
          </p>
        </div>
      )}
    </Layout>
  );
};

export default StudentExams;
