import React from 'react';
import Layout from '../../components/Layout';
import { mockDatabase } from '../../data/mockDatabase';
import { useAuth } from '../../contexts/AuthContext';

const MyExams = () => {
  const { user } = useAuth();
  const myExams = mockDatabase.exams.filter(e => e.generatorId === user.id);

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Generador</span>
        <span>/</span>
        <span>Mis Exámenes</span>
      </div>

      <h1 style={{ marginBottom: '30px', color: 'var(--primary)' }}>Mis Exámenes Generados</h1>

      <div className="card">
        {myExams.length > 0 ? (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Título</th>
                  <th>Carrera</th>
                  <th>Preguntas</th>
                  <th>Duración</th>
                  <th>Versiones</th>
                  <th>Aplicaciones</th>
                  <th>Estado</th>
                  <th>Fecha Creación</th>
                </tr>
              </thead>
              <tbody>
                {myExams.map(exam => {
                  const career = mockDatabase.careers.find(c => c.id === exam.careerId);
                  const submissions = mockDatabase.examSubmissions.filter(s => s.examId === exam.id);
                  
                  return (
                    <tr key={exam.id}>
                      <td style={{ fontFamily: 'monospace' }}>{exam.id}</td>
                      <td>{exam.title}</td>
                      <td>{career?.name}</td>
                      <td>{exam.totalQuestions}</td>
                      <td>{exam.duration} min</td>
                      <td>
                        {exam.versions.map(v => (
                          <span key={v} className="badge badge-secondary" style={{ marginRight: '4px' }}>
                            {v}
                          </span>
                        ))}
                      </td>
                      <td>
                        <span className="badge badge-info">{submissions.length}</span>
                      </td>
                      <td>
                        <span className={`badge badge-${exam.status === 'active' ? 'success' : 'danger'}`}>
                          {exam.status === 'active' ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td>{new Date(exam.createdAt).toLocaleDateString('es-ES')}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-secondary)' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📝</div>
            <h3>No has generado exámenes</h3>
            <p style={{ marginTop: '8px' }}>Comienza generando tu primer examen</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default MyExams;
