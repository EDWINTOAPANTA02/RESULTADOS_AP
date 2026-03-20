import React, { useState } from 'react';
import Layout from '../../components/Layout';
import RadarChart from '../../components/RadarChart';
import { mockDatabase } from '../../data/mockDatabase';
import { getComponentsByCareer } from '../../data/competencyStructures';

const Analytics = () => {
  const [selectedCareer, setSelectedCareer] = useState('car-14');
  const [selectedPeriod, setSelectedPeriod] = useState('period-1');

  const career = mockDatabase.careers.find(c => c.id === selectedCareer);
  const period = mockDatabase.academicPeriods.find(p => p.id === selectedPeriod);
  const students = mockDatabase.users.filter(u => u.role === 'student' && u.careerId === selectedCareer);
  const exams = mockDatabase.exams.filter(e => e.careerId === selectedCareer && e.periodId === selectedPeriod);
  const submissions = mockDatabase.examSubmissions.filter(s => 
    students.some(st => st.id === s.studentId) && exams.some(e => e.id === s.examId)
  );

  // Calculate statistics
  const studentScores = students.map(student => {
    const studentSubmissions = submissions.filter(s => s.studentId === student.id);
    const avgScore = studentSubmissions.length > 0
      ? studentSubmissions.reduce((sum, s) => sum + (s.score / s.totalQuestions * 100), 0) / studentSubmissions.length
      : 0;
    return { student, avgScore, submissions: studentSubmissions.length };
  }).filter(s => s.submissions > 0);

  const bestStudent = studentScores.length > 0 
    ? studentScores.reduce((best, current) => current.avgScore > best.avgScore ? current : best)
    : null;

  const lowestScore = studentScores.length > 0
    ? Math.min(...studentScores.map(s => s.avgScore))
    : 0;

  const averagePerformance = studentScores.length > 0
    ? studentScores.reduce((sum, s) => sum + s.avgScore, 0) / studentScores.length
    : 0;

  // Component analysis
  const components = getComponentsByCareer(selectedCareer);
  const componentPerformance = components.map(comp => {
    const compQuestions = mockDatabase.questions.filter(q => 
      q.componentId === comp.id && q.status === 'approved'
    );
    
    let totalCorrect = 0;
    let totalAnswered = 0;

    submissions.forEach(sub => {
      const exam = mockDatabase.exams.find(e => e.id === sub.examId);
      if (exam) {
        exam.questionIds.forEach((qId, index) => {
          const question = mockDatabase.questions.find(q => q.id === qId);
          if (question && question.componentId === comp.id) {
            totalAnswered++;
            if (sub.answers[index] === question.correctAnswer) {
              totalCorrect++;
            }
          }
        });
      }
    });

    const performance = totalAnswered > 0 ? (totalCorrect / totalAnswered * 100) : 0;
    return { component: comp, performance, totalAnswered };
  }).filter(c => c.totalAnswered > 0);

  const strongestCompetency = componentPerformance.length > 0
    ? componentPerformance.reduce((best, current) => current.performance > best.performance ? current : best)
    : null;

  const weakestCompetency = componentPerformance.length > 0
    ? componentPerformance.reduce((worst, current) => current.performance < worst.performance ? current : worst)
    : null;

  const professionalReadiness = averagePerformance >= 70 ? 'Alto' : averagePerformance >= 50 ? 'Medio' : 'Bajo';

  // Prepare radar chart data
  const radarData = componentPerformance.map(cp => ({
    label: cp.component.name,
    value: cp.performance
  }));

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Visualizador</span>
        <span>/</span>
        <span>Analíticas por Competencias</span>
      </div>

      <h1 style={{ marginBottom: '30px', color: 'var(--primary)' }}>Analíticas por Competencias</h1>

      <div className="card" style={{ marginBottom: '30px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label>Seleccionar Carrera</label>
            <select value={selectedCareer} onChange={(e) => setSelectedCareer(e.target.value)}>
              {mockDatabase.careers.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label>Período Académico</label>
            <select value={selectedPeriod} onChange={(e) => setSelectedPeriod(e.target.value)}>
              {mockDatabase.academicPeriods.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>
        {career?.name} - Período {period?.name}
      </h2>

      <div className="grid grid-4" style={{ marginBottom: '30px' }}>
        <div className="stat-card">
          <h3>Mejor Estudiante</h3>
          <div style={{ fontSize: '16px', fontWeight: '600', color: 'var(--primary)', marginBottom: '4px' }}>
            {bestStudent?.student.name || 'N/A'}
          </div>
          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--green-success)' }}>
            {bestStudent ? bestStudent.avgScore.toFixed(1) : 0}%
          </div>
        </div>
        <div className="stat-card">
          <h3>Nota Más Baja</h3>
          <div className="value" style={{ color: 'var(--red)' }}>{lowestScore.toFixed(1)}%</div>
        </div>
        <div className="stat-card">
          <h3>Promedio General</h3>
          <div className="value" style={{ color: 'var(--secondary)' }}>{averagePerformance.toFixed(1)}%</div>
        </div>
        <div className="stat-card">
          <h3>Preparación Profesional</h3>
          <div className="value" style={{ 
            color: professionalReadiness === 'Alto' ? 'var(--green-success)' : 
                   professionalReadiness === 'Medio' ? 'var(--secondary)' : 'var(--red)',
            fontSize: '28px'
          }}>
            {professionalReadiness}
          </div>
        </div>
      </div>

      <div className="grid grid-2" style={{ marginBottom: '30px' }}>
        <div className="card">
          <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Competencia Más Fuerte</h2>
          {strongestCompetency ? (
            <div style={{ padding: '20px', background: 'var(--light-bg)', borderRadius: '8px', borderLeft: '4px solid var(--green-success)' }}>
              <h3 style={{ color: 'var(--primary)', marginBottom: '12px' }}>
                {strongestCompetency.component.name}
              </h3>
              <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--green-success)', marginBottom: '8px' }}>
                {strongestCompetency.performance.toFixed(1)}%
              </div>
              <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                Basado en {strongestCompetency.totalAnswered} respuestas
              </div>
            </div>
          ) : (
            <p style={{ color: 'var(--text-secondary)' }}>No hay datos suficientes</p>
          )}
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Competencia Más Débil</h2>
          {weakestCompetency ? (
            <div style={{ padding: '20px', background: 'var(--light-bg)', borderRadius: '8px', borderLeft: '4px solid var(--red)' }}>
              <h3 style={{ color: 'var(--primary)', marginBottom: '12px' }}>
                {weakestCompetency.component.name}
              </h3>
              <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--red)', marginBottom: '8px' }}>
                {weakestCompetency.performance.toFixed(1)}%
              </div>
              <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                Basado en {weakestCompetency.totalAnswered} respuestas
              </div>
            </div>
          ) : (
            <p style={{ color: 'var(--text-secondary)' }}>No hay datos suficientes</p>
          )}
        </div>
      </div>

      {radarData.length > 0 && (
        <div className="card" style={{ marginBottom: '30px' }}>
          <h2 style={{ marginBottom: '20px', color: 'var(--primary)', textAlign: 'center' }}>
            Gráfico de Competencias (Radar)
          </h2>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <RadarChart data={radarData} width={500} height={500} />
          </div>
          <div style={{ marginTop: '20px', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '14px' }}>
            Visualización del rendimiento por componente de competencia
          </div>
        </div>
      )}

      <div className="card">
        <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Rendimiento por Componente</h2>
        {componentPerformance.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {componentPerformance.map(({ component, performance, totalAnswered }) => (
              <div key={component.id} style={{ padding: '16px', background: 'var(--light-bg)', borderRadius: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <strong style={{ color: 'var(--primary)' }}>{component.name}</strong>
                  <span style={{ fontSize: '18px', fontWeight: '700', color: 'var(--primary)' }}>
                    {performance.toFixed(1)}%
                  </span>
                </div>
                <div style={{ background: '#e0e0e0', height: '12px', borderRadius: '6px', overflow: 'hidden' }}>
                  <div style={{ 
                    width: `${performance}%`, 
                    height: '100%', 
                    background: performance >= 70 ? 'var(--green-success)' : performance >= 50 ? 'var(--secondary)' : 'var(--red)',
                    transition: 'width 0.3s'
                  }}></div>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '8px' }}>
                  {totalAnswered} respuestas analizadas
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '40px' }}>
            No hay datos suficientes para mostrar analíticas
          </p>
        )}
      </div>

      <div className="card" style={{ marginTop: '30px' }}>
        <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Mapa de Brechas de Competencias</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          {componentPerformance.map(({ component, performance }) => (
            <div key={component.id} style={{ 
              padding: '20px', 
              background: performance >= 70 ? '#d4edda' : performance >= 50 ? '#fff3cd' : '#f8d7da',
              borderRadius: '8px',
              textAlign: 'center',
              border: `2px solid ${performance >= 70 ? 'var(--green-success)' : performance >= 50 ? 'var(--secondary)' : 'var(--red)'}`
            }}>
              <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: 'var(--text-primary)' }}>
                {component.name}
              </div>
              <div style={{ 
                fontSize: '28px', 
                fontWeight: '700', 
                color: performance >= 70 ? 'var(--green-success)' : performance >= 50 ? '#856404' : 'var(--red)'
              }}>
                {performance.toFixed(0)}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Analytics;
