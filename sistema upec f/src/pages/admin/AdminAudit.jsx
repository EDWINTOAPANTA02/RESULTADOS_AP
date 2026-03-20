import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { mockDatabase } from '../../data/mockDatabase';

const AdminAudit = () => {
  const [filterAction, setFilterAction] = useState('all');
  const [filterUser, setFilterUser] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const actions = ['USER_CREATED', 'QUESTION_CREATED', 'QUESTION_APPROVED', 'QUESTION_REJECTED', 
                   'EXAM_GENERATED', 'EXAM_SUBMITTED', 'ELABORATOR_ASSIGNED', 'VALIDATOR_ASSIGNED', 
                   'GENERATOR_ASSIGNED', 'EXAM_STARTED'];

  let filteredLogs = [...mockDatabase.auditLogs].reverse();

  if (filterAction !== 'all') {
    filteredLogs = filteredLogs.filter(log => log.action === filterAction);
  }

  if (filterUser !== 'all') {
    filteredLogs = filteredLogs.filter(log => log.userId === filterUser);
  }

  if (searchTerm) {
    filteredLogs = filteredLogs.filter(log => 
      log.details.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  const getActionBadge = (action) => {
    const badges = {
      USER_CREATED: 'success',
      QUESTION_CREATED: 'info',
      QUESTION_APPROVED: 'success',
      QUESTION_REJECTED: 'danger',
      EXAM_GENERATED: 'secondary',
      EXAM_SUBMITTED: 'info',
      ELABORATOR_ASSIGNED: 'success',
      VALIDATOR_ASSIGNED: 'success',
      GENERATOR_ASSIGNED: 'success',
      EXAM_STARTED: 'warning'
    };
    return badges[action] || 'info';
  };

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Administrador</span>
        <span>/</span>
        <span>Auditoría</span>
      </div>

      <h1 style={{ marginBottom: '30px', color: 'var(--primary)' }}>Registro de Auditoría</h1>

      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label>Buscar</label>
            <input
              type="text"
              placeholder="Buscar en detalles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label>Filtrar por Acción</label>
            <select value={filterAction} onChange={(e) => setFilterAction(e.target.value)}>
              <option value="all">Todas las acciones</option>
              {actions.map(action => (
                <option key={action} value={action}>{action.replace(/_/g, ' ')}</option>
              ))}
            </select>
          </div>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label>Filtrar por Usuario</label>
            <select value={filterUser} onChange={(e) => setFilterUser(e.target.value)}>
              <option value="all">Todos los usuarios</option>
              {mockDatabase.users.map(u => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ marginBottom: '16px', color: 'var(--text-secondary)' }}>
          Mostrando {filteredLogs.length} de {mockDatabase.auditLogs.length} registros
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Fecha y Hora</th>
                <th>Usuario</th>
                <th>Acción</th>
                <th>Detalles</th>
                <th>IP</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.length > 0 ? (
                filteredLogs.map(log => {
                  const logUser = mockDatabase.users.find(u => u.id === log.userId);
                  return (
                    <tr key={log.id}>
                      <td>{new Date(log.timestamp).toLocaleString('es-ES')}</td>
                      <td>{logUser?.name || 'Sistema'}</td>
                      <td>
                        <span className={`badge badge-${getActionBadge(log.action)}`}>
                          {log.action.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td>{log.details}</td>
                      <td style={{ fontFamily: 'monospace', fontSize: '12px' }}>{log.ip}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                    No se encontraron registros
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default AdminAudit;
