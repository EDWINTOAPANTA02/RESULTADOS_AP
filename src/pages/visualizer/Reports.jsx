import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { mockDatabase } from '../../data/mockDatabase';

const Reports = () => {
  const [reportType, setReportType] = useState('individual');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedCareer, setSelectedCareer] = useState('car-14');

  const students = mockDatabase.users.filter(u => u.role === 'student');
  const careers = mockDatabase.careers;

  const generateIndividualReport = () => {
    const student = mockDatabase.users.find(u => u.id === selectedStudent);
    if (!student) {
      alert('Seleccione un estudiante');
      return;
    }

    const submissions = mockDatabase.examSubmissions.filter(s => s.studentId === selectedStudent);
    const career = mockDatabase.careers.find(c => c.id === student.careerId);

    const reportData = {
      student: student.name,
      career: career?.name,
      examsCompleted: submissions.length,
      averageScore: submissions.length > 0 
        ? (submissions.reduce((sum, s) => sum + (s.score / s.totalQuestions * 100), 0) / submissions.length).toFixed(1)
        : 0,
      bestScore: submissions.length > 0
        ? Math.max(...submissions.map(s => (s.score / s.totalQuestions * 100))).toFixed(1)
        : 0,
      submissions: submissions.map(sub => {
        const exam = mockDatabase.exams.find(e => e.id === sub.examId);
        return {
          exam: exam?.title,
          score: sub.score,
          total: sub.totalQuestions,
          percentage: (sub.score / sub.totalQuestions * 100).toFixed(1),
          date: new Date(sub.submittedAt).toLocaleDateString('es-ES')
        };
      })
    };

    console.log('Individual Report:', reportData);
    alert('Reporte individual generado. Ver consola para detalles.');
  };

  const generateCareerReport = () => {
    const career = mockDatabase.careers.find(c => c.id === selectedCareer);
    const careerStudents = mockDatabase.users.filter(u => u.role === 'student' && u.careerId === selectedCareer);
    const submissions = mockDatabase.examSubmissions.filter(s => 
      careerStudents.some(st => st.id === s.studentId)
    );

    const reportData = {
      career: career?.name,
      totalStudents: careerStudents.length,
      studentsWithExams: new Set(submissions.map(s => s.studentId)).size,
      totalExams: submissions.length,
      averageScore: submissions.length > 0
        ? (submissions.reduce((sum, s) => sum + (s.score / s.totalQuestions * 100), 0) / submissions.length).toFixed(1)
        : 0,
      studentPerformance: careerStudents.map(student => {
        const studentSubs = submissions.filter(s => s.studentId === student.id);
        return {
          name: student.name,
          exams: studentSubs.length,
          average: studentSubs.length > 0
            ? (studentSubs.reduce((sum, s) => sum + (s.score / s.totalQuestions * 100), 0) / studentSubs.length).toFixed(1)
            : 0
        };
      }).filter(s => s.exams > 0)
    };

    console.log('Career Report:', reportData);
    alert('Reporte consolidado de carrera generado. Ver consola para detalles.');
  };

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Visualizador</span>
        <span>/</span>
        <span>Reportes</span>
      </div>

      <h1 style={{ marginBottom: '30px', color: 'var(--primary)' }}>Generación de Reportes</h1>

      <div className="card">
        <div className="input-group">
          <label>Tipo de Reporte</label>
          <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
            <option value="individual">Reporte Individual de Competencias</option>
            <option value="career">Reporte Consolidado por Carrera</option>
            <option value="component">Desglose por Componente</option>
            <option value="subcomponent">Desglose por Subcomponente</option>
          </select>
        </div>

        {reportType === 'individual' && (
          <>
            <div className="input-group">
              <label>Seleccionar Estudiante</label>
              <select value={selectedStudent} onChange={(e) => setSelectedStudent(e.target.value)}>
                <option value="">Seleccione un estudiante...</option>
                {students.map(student => (
                  <option key={student.id} value={student.id}>{student.name}</option>
                ))}
              </select>
            </div>
            <button onClick={generateIndividualReport} className="btn btn-primary">
              📄 Generar Reporte Individual
            </button>
          </>
        )}

        {(reportType === 'career' || reportType === 'component' || reportType === 'subcomponent') && (
          <>
            <div className="input-group">
              <label>Seleccionar Carrera</label>
              <select value={selectedCareer} onChange={(e) => setSelectedCareer(e.target.value)}>
                {careers.map(career => (
                  <option key={career.id} value={career.id}>{career.name}</option>
                ))}
              </select>
            </div>
            <button onClick={generateCareerReport} className="btn btn-primary">
              📄 Generar Reporte de Carrera
            </button>
          </>
        )}

        <div className="alert alert-info" style={{ marginTop: '20px' }}>
          <strong>ℹ️ Simulación de Exportación:</strong> Los reportes se generan y muestran en la consola del navegador. 
          En un sistema real, estos se exportarían a PDF o Excel.
        </div>
      </div>

      <div className="card" style={{ marginTop: '30px' }}>
        <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Tipos de Reportes Disponibles</h2>
        <div className="grid grid-2">
          <div style={{ padding: '16px', background: 'var(--light-bg)', borderRadius: '8px', borderLeft: '4px solid var(--primary)' }}>
            <h3 style={{ color: 'var(--primary)', marginBottom: '8px', fontSize: '16px' }}>
              Reporte Individual
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
              Análisis detallado del desempeño de un estudiante específico por competencias
            </p>
          </div>
          <div style={{ padding: '16px', background: 'var(--light-bg)', borderRadius: '8px', borderLeft: '4px solid var(--primary)' }}>
            <h3 style={{ color: 'var(--primary)', marginBottom: '8px', fontSize: '16px' }}>
              Reporte Consolidado
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
              Resumen del rendimiento general de todos los estudiantes de una carrera
            </p>
          </div>
          <div style={{ padding: '16px', background: 'var(--light-bg)', borderRadius: '8px', borderLeft: '4px solid var(--primary)' }}>
            <h3 style={{ color: 'var(--primary)', marginBottom: '8px', fontSize: '16px' }}>
              Desglose por Componente
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
              Análisis detallado del rendimiento en cada componente de competencia
            </p>
          </div>
          <div style={{ padding: '16px', background: 'var(--light-bg)', borderRadius: '8px', borderLeft: '4px solid var(--primary)' }}>
            <h3 style={{ color: 'var(--primary)', marginBottom: '8px', fontSize: '16px' }}>
              Desglose por Subcomponente
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
              Análisis granular del rendimiento en subcomponentes específicos
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Reports;
