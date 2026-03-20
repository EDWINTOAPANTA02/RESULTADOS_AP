import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { mockDatabase, addQuestion, addAuditLog } from '../../data/mockDatabase';
import { useAuth } from '../../contexts/AuthContext';
import { getComponentsByCareer, getSubcomponentsByComponent, getTopicsBySubcomponent } from '../../data/competencyStructures';

const CreateQuestion = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    careerId: '',
    periodId: '',
    componentId: '',
    subcomponentId: '',
    topicId: '',
    question: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    difficulty: 'medium'
  });

  const myAssignments = mockDatabase.elaboratorAssignments.filter(a => a.elaboratorId === user.id && a.status === 'active');
  const selectedAssignment = myAssignments.find(a => a.careerId === formData.careerId);
  const canCreate = selectedAssignment && selectedAssignment.questionsCreated < selectedAssignment.questionLimit;
  const isExpired = selectedAssignment && new Date(selectedAssignment.deadline) < new Date();

  const components = formData.careerId ? getComponentsByCareer(formData.careerId) : [];
  const subcomponents = formData.componentId ? getSubcomponentsByComponent(formData.careerId, formData.componentId) : [];
  const topics = formData.subcomponentId ? getTopicsBySubcomponent(formData.careerId, formData.subcomponentId) : [];

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData({ ...formData, options: newOptions });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!canCreate) {
      alert('Has alcanzado el límite de preguntas para esta asignación');
      return;
    }

    if (isExpired) {
      alert('La fecha límite para esta asignación ha expirado');
      return;
    }

    if (!formData.periodId) {
      alert('Debes seleccionar un período académico');
      return;
    }

    const newQuestion = addQuestion({
      ...formData,
      elaboratorId: user.id,
      status: 'pending',
      createdAt: new Date().toISOString()
    });

    // Update assignment
    selectedAssignment.questionsCreated = (selectedAssignment.questionsCreated || 0) + 1;

    addAuditLog({
      userId: user.id,
      action: 'QUESTION_CREATED',
      details: `Created question ${newQuestion.id} for career`
    });

    alert('Pregunta creada exitosamente. Será enviada a validación.');
    navigate('/elaborator/questions');
  };

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Elaborador</span>
        <span>/</span>
        <span>Crear Pregunta</span>
      </div>

      <h1 style={{ marginBottom: '30px', color: 'var(--primary)' }}>Crear Nueva Pregunta</h1>

      {myAssignments.length === 0 ? (
        <div className="card">
          <div className="alert alert-warning">
            No tienes asignaciones activas. Contacta al administrador.
          </div>
        </div>
      ) : (
        <div className="card">
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Carrera *</label>
              <select
                value={formData.careerId}
                onChange={(e) => setFormData({ ...formData, careerId: e.target.value, componentId: '', subcomponentId: '', topicId: '' })}
                required
              >
                <option value="">Seleccione una carrera...</option>
                {myAssignments.map(assign => {
                  const career = mockDatabase.careers.find(c => c.id === assign.careerId);
                  return (
                    <option key={assign.id} value={assign.careerId}>
                      {career?.name} ({assign.questionsCreated}/{assign.questionLimit})
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="input-group">
              <label>Período Académico *</label>
              <select
                value={formData.periodId}
                onChange={(e) => setFormData({ ...formData, periodId: e.target.value })}
                required
              >
                <option value="">Seleccione un período...</option>
                {mockDatabase.academicPeriods.filter(p => p.status === 'active').map(period => (
                  <option key={period.id} value={period.id}>
                    {period.name} ({period.startDate} - {period.endDate})
                  </option>
                ))}
              </select>
            </div>

            {formData.careerId && (
              <>
                {selectedAssignment && (
                  <div className="alert alert-info" style={{ marginBottom: '20px' }}>
                    <strong>Asignación:</strong> {selectedAssignment.questionsCreated}/{selectedAssignment.questionLimit} preguntas creadas
                    <br />
                    <strong>Fecha límite:</strong> {new Date(selectedAssignment.deadline).toLocaleDateString('es-ES')}
                    {isExpired && <span style={{ color: 'var(--red)', marginLeft: '10px' }}>⚠️ EXPIRADO</span>}
                  </div>
                )}

                <div className="input-group">
                  <label>Componente *</label>
                  <select
                    value={formData.componentId}
                    onChange={(e) => setFormData({ ...formData, componentId: e.target.value, subcomponentId: '', topicId: '' })}
                    required
                  >
                    <option value="">Seleccione un componente...</option>
                    {components.map(comp => (
                      <option key={comp.id} value={comp.id}>{comp.name}</option>
                    ))}
                  </select>
                </div>

                {formData.componentId && (
                  <div className="input-group">
                    <label>Subcomponente *</label>
                    <select
                      value={formData.subcomponentId}
                      onChange={(e) => setFormData({ ...formData, subcomponentId: e.target.value, topicId: '' })}
                      required
                    >
                      <option value="">Seleccione un subcomponente...</option>
                      {subcomponents.map(sub => (
                        <option key={sub.id} value={sub.id}>{sub.name}</option>
                      ))}
                    </select>
                  </div>
                )}

                {formData.subcomponentId && (
                  <div className="input-group">
                    <label>Tema *</label>
                    <select
                      value={formData.topicId}
                      onChange={(e) => setFormData({ ...formData, topicId: e.target.value })}
                      required
                    >
                      <option value="">Seleccione un tema...</option>
                      {topics.map(topic => (
                        <option key={topic.id} value={topic.id}>
                          {topic.name} - {topic.operationalDefinition}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="input-group">
                  <label>Pregunta *</label>
                  <textarea
                    value={formData.question}
                    onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                    rows="3"
                    placeholder="Escriba la pregunta que evalúa la competencia..."
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Opciones de Respuesta *</label>
                  {formData.options.map((option, index) => (
                    <div key={index} style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                      <input
                        type="radio"
                        name="correctAnswer"
                        checked={formData.correctAnswer === index}
                        onChange={() => setFormData({ ...formData, correctAnswer: index })}
                        style={{ width: 'auto' }}
                      />
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => handleOptionChange(index, e.target.value)}
                        placeholder={`Opción ${index + 1}`}
                        required
                      />
                    </div>
                  ))}
                  <small style={{ color: 'var(--text-secondary)' }}>
                    Seleccione la opción correcta marcando el círculo
                  </small>
                </div>

                <div className="input-group">
                  <label>Dificultad *</label>
                  <select
                    value={formData.difficulty}
                    onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                    required
                  >
                    <option value="easy">Fácil</option>
                    <option value="medium">Media</option>
                    <option value="hard">Difícil</option>
                  </select>
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: '30px' }}>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={!canCreate || isExpired}
                  >
                    Crear Pregunta
                  </button>
                  <button 
                    type="button" 
                    onClick={() => navigate('/elaborator/questions')} 
                    className="btn btn-outline"
                  >
                    Cancelar
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      )}
    </Layout>
  );
};

export default CreateQuestion;
