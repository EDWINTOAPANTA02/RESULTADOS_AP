import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { mockDatabase, addExam, addAuditLog } from '../../data/mockDatabase';
import { useAuth } from '../../contexts/AuthContext';

const CreateExam = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    careerId: '',
    periodId: '',
    title: '',
    totalQuestions: 20,
    duration: 90,
    timezone: 'America/Guayaquil'
  });

  const myAssignments = mockDatabase.generatorAssignments.filter(a => a.generatorId === user.id && a.status === 'active');
  
  // Si solo tiene una asignación, seleccionarla automáticamente
  React.useEffect(() => {
    if (myAssignments.length === 1 && !formData.careerId) {
      const assignment = myAssignments[0];
      setFormData(prev => ({
        ...prev,
        careerId: assignment.careerId,
        periodId: assignment.periodId
      }));
    }
  }, [myAssignments.length]);

  const selectedAssignment = myAssignments.find(a => a.careerId === formData.careerId);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedAssignment) {
      alert('No tienes asignación para esta carrera');
      return;
    }

    const approvedQuestions = mockDatabase.questions.filter(q => 
      q.careerId === formData.careerId && 
      q.periodId === formData.periodId && 
      q.status === 'approved'
    );

    if (approvedQuestions.length < formData.totalQuestions) {
      alert(`No hay suficientes preguntas aprobadas para este período. Disponibles: ${approvedQuestions.length}`);
      return;
    }

    // Shuffle and select questions
    const shuffled = [...approvedQuestions].sort(() => Math.random() - 0.5);
    const selectedQuestions = shuffled.slice(0, formData.totalQuestions);

    const newExam = addExam({
      ...formData,
      generatorId: user.id,
      questionIds: selectedQuestions.map(q => q.id),
      versions: ['A', 'B', 'C'],
      status: 'active',
      createdAt: new Date().toISOString()
    });

    addAuditLog({
      userId: user.id,
      action: 'EXAM_GENERATED',
      details: `Generated exam "${formData.title}" with ${formData.totalQuestions} questions for period ${formData.periodId}`
    });

    alert('Examen generado exitosamente con 3 versiones (A, B, C)');
    navigate('/generator/exams');
  };

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Generador</span>
        <span>/</span>
        <span>Generar Examen</span>
      </div>

      <h1 style={{ marginBottom: '30px', color: 'var(--primary)' }}>Generar Nuevo Examen</h1>

      {myAssignments.length === 0 ? (
        <div className="card">
          <div className="alert alert-warning">
            No tienes asignaciones activas. Contacta al administrador.
          </div>
        </div>
      ) : (
        <>
          {myAssignments.length > 1 && (
            <div className="card" style={{ marginBottom: '20px' }}>
              <h3 style={{ marginBottom: '16px', color: 'var(--primary)' }}>Selecciona la Carrera:</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                {myAssignments.map(assign => {
                  const career = mockDatabase.careers.find(c => c.id === assign.careerId);
                  const period = mockDatabase.academicPeriods.find(p => p.id === assign.periodId);
                  const approvedCount = mockDatabase.questions.filter(q => 
                    q.careerId === assign.careerId && 
                    q.periodId === assign.periodId && 
                    q.status === 'approved'
                  ).length;
                  const isSelected = formData.careerId === assign.careerId;
                  
                  return (
                    <div
                      key={assign.id}
                      onClick={() => setFormData({ 
                        ...formData, 
                        careerId: assign.careerId,
                        periodId: assign.periodId
                      })}
                      style={{
                        padding: '20px',
                        background: isSelected ? 'var(--primary)' : 'var(--light-bg)',
                        color: isSelected ? 'white' : 'var(--text-primary)',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        border: `2px solid ${isSelected ? 'var(--primary)' : '#ddd'}`,
                        transition: 'all 0.3s'
                      }}
                    >
                      <div style={{ fontWeight: '600', marginBottom: '8px' }}>{career?.name}</div>
                      <div style={{ fontSize: '14px', opacity: 0.9 }}>Período: {period?.name}</div>
                      <div style={{ fontSize: '14px', opacity: 0.9 }}>{approvedCount} preguntas disponibles</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {myAssignments.length === 1 && (
            <div className="card" style={{ marginBottom: '20px', background: 'var(--primary)', color: 'white' }}>
              <h3 style={{ marginBottom: '8px' }}>
                {mockDatabase.careers.find(c => c.id === myAssignments[0].careerId)?.name}
              </h3>
              <div>Período: {mockDatabase.academicPeriods.find(p => p.id === myAssignments[0].periodId)?.name}</div>
              <div>
                {mockDatabase.questions.filter(q => 
                  q.careerId === myAssignments[0].careerId && 
                  q.periodId === myAssignments[0].periodId && 
                  q.status === 'approved'
                ).length} preguntas aprobadas disponibles
              </div>
            </div>
          )}

          <div className="card">
            <form onSubmit={handleSubmit}>
              {formData.careerId && formData.periodId && (
                <>
                  <div className="input-group">
                    <label>Título del Examen *</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Ej: Examen de Competencias - Computación"
                      required
                  />
                </div>

                <div className="input-group">
                  <label>Número de Preguntas *</label>
                  <input
                    type="number"
                    min="5"
                    max="50"
                    value={formData.totalQuestions}
                    onChange={(e) => setFormData({ ...formData, totalQuestions: parseInt(e.target.value) })}
                    required
                  />
                  <small style={{ color: 'var(--text-secondary)' }}>
                    Preguntas disponibles: {mockDatabase.questions.filter(q => 
                      q.careerId === formData.careerId && 
                      q.periodId === formData.periodId && 
                      q.status === 'approved'
                    ).length}
                  </small>
                </div>

                <div className="input-group">
                  <label>Duración (minutos) *</label>
                  <input
                    type="number"
                    min="30"
                    max="180"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Zona Horaria *</label>
                  <select
                    value={formData.timezone}
                    onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                    required
                  >
                    <option value="America/Guayaquil">Ecuador (GMT-5)</option>
                    <option value="America/Bogota">Colombia (GMT-5)</option>
                    <option value="America/Lima">Perú (GMT-5)</option>
                    <option value="America/New_York">New York (GMT-4)</option>
                  </select>
                </div>

                <div className="alert alert-info">
                  <strong>ℹ️ Información:</strong> Se generarán automáticamente 3 versiones del examen (A, B, C) con las preguntas en orden aleatorio.
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: '30px' }}>
                  <button type="submit" className="btn btn-primary">
                    Generar Examen
                  </button>
                  <button 
                    type="button" 
                    onClick={() => navigate('/generator')} 
                    className="btn btn-outline"
                  >
                    Cancelar
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
        </>
      )}
    </Layout>
  );
};

export default CreateExam;
