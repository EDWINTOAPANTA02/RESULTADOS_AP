import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { mockDatabase, addAuditLog } from '../../data/mockDatabase';
import { useAuth } from '../../contexts/AuthContext';

const AdminAssignments = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('elaborators');
  const [showModal, setShowModal] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState(null);
  const [formData, setFormData] = useState({});

  const openCreateModal = () => {
    setEditingAssignment(null);
    setFormData({});
    setShowModal(true);
  };

  const openEditModal = (type, assignment) => {
    setEditingAssignment(assignment);
    if (type === 'elaborator') {
      setFormData({
        elaboratorId: assignment.elaboratorId,
        careerId: assignment.careerId,
        periodId: assignment.periodId,
        questionLimit: assignment.questionLimit,
        deadline: assignment.deadline
      });
    } else if (type === 'validator') {
      setFormData({
        validatorId: assignment.validatorId,
        careerId: assignment.careerId,
        periodId: assignment.periodId
      });
    } else {
      setFormData({
        generatorId: assignment.generatorId,
        careerId: assignment.careerId,
        periodId: assignment.periodId
      });
    }
    setShowModal(true);
  };

  const handleSubmitElaborator = (e) => {
    e.preventDefault();
    
    if (editingAssignment) {
      const assignIndex = mockDatabase.elaboratorAssignments.findIndex(a => a.id === editingAssignment.id);
      if (assignIndex !== -1) {
        mockDatabase.elaboratorAssignments[assignIndex] = {
          ...mockDatabase.elaboratorAssignments[assignIndex],
          ...formData
        };
        addAuditLog({
          userId: user.id,
          action: 'ELABORATOR_UPDATED',
          details: `Updated elaborator assignment`
        });
        alert('Asignación actualizada exitosamente');
      }
    } else {
      const newAssignment = {
        ...formData,
        id: `assign-${Date.now()}`,
        status: 'active',
        createdAt: new Date().toISOString(),
        questionsCreated: 0
      };
      
      mockDatabase.elaboratorAssignments.push(newAssignment);
      addAuditLog({
        userId: user.id,
        action: 'ELABORATOR_ASSIGNED',
        details: `Assigned elaborator to career with limit ${formData.questionLimit}`
      });
      alert('Elaborador asignado exitosamente');
    }
    
    setShowModal(false);
    setEditingAssignment(null);
    setFormData({});
  };

  const handleSubmitValidator = (e) => {
    e.preventDefault();
    
    if (editingAssignment) {
      const assignIndex = mockDatabase.validatorAssignments.findIndex(a => a.id === editingAssignment.id);
      if (assignIndex !== -1) {
        mockDatabase.validatorAssignments[assignIndex] = {
          ...mockDatabase.validatorAssignments[assignIndex],
          ...formData
        };
        addAuditLog({
          userId: user.id,
          action: 'VALIDATOR_UPDATED',
          details: `Updated validator assignment`
        });
        alert('Asignación actualizada exitosamente');
      }
    } else {
      const newAssignment = {
        ...formData,
        id: `valid-${Date.now()}`,
        status: 'active',
        createdAt: new Date().toISOString()
      };
      
      mockDatabase.validatorAssignments.push(newAssignment);
      addAuditLog({
        userId: user.id,
        action: 'VALIDATOR_ASSIGNED',
        details: `Assigned validator to career`
      });
      alert('Validador asignado exitosamente');
    }
    
    setShowModal(false);
    setEditingAssignment(null);
    setFormData({});
  };

  const handleSubmitGenerator = (e) => {
    e.preventDefault();
    
    if (editingAssignment) {
      const assignIndex = mockDatabase.generatorAssignments.findIndex(a => a.id === editingAssignment.id);
      if (assignIndex !== -1) {
        mockDatabase.generatorAssignments[assignIndex] = {
          ...mockDatabase.generatorAssignments[assignIndex],
          ...formData
        };
        addAuditLog({
          userId: user.id,
          action: 'GENERATOR_UPDATED',
          details: `Updated generator assignment`
        });
        alert('Asignación actualizada exitosamente');
      }
    } else {
      const newAssignment = {
        ...formData,
        id: `gen-${Date.now()}`,
        status: 'active',
        createdAt: new Date().toISOString()
      };
      
      mockDatabase.generatorAssignments.push(newAssignment);
      addAuditLog({
        userId: user.id,
        action: 'GENERATOR_ASSIGNED',
        details: `Assigned generator to career`
      });
      alert('Generador asignado exitosamente');
    }
    
    setShowModal(false);
    setEditingAssignment(null);
    setFormData({});
  };

  const elaborators = mockDatabase.users.filter(u => u.role === 'elaborator');
  const validators = mockDatabase.users.filter(u => u.role === 'validator');
  const generators = mockDatabase.users.filter(u => u.role === 'generator');

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Administrador</span>
        <span>/</span>
        <span>Asignaciones</span>
      </div>

      <h1 style={{ marginBottom: '30px', color: 'var(--primary)' }}>Gestión de Asignaciones</h1>

      <div className="card">
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', borderBottom: '2px solid var(--light-bg)' }}>
          {[
            { key: 'elaborators', label: 'Elaboradores' },
            { key: 'validators', label: 'Validadores' },
            { key: 'generators', label: 'Generadores' }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                padding: '12px 24px',
                background: activeTab === tab.key ? 'var(--primary)' : 'transparent',
                color: activeTab === tab.key ? 'white' : 'var(--text-primary)',
                border: 'none',
                borderRadius: '6px 6px 0 0',
                cursor: 'pointer',
                fontWeight: activeTab === tab.key ? '600' : '400'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{ marginBottom: '20px' }}>
          <button onClick={openCreateModal} className="btn btn-primary">
            ➕ Nueva Asignación
          </button>
        </div>

        {activeTab === 'elaborators' && (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Elaborador</th>
                  <th>Carrera</th>
                  <th>Período</th>
                  <th>Límite Preguntas</th>
                  <th>Creadas</th>
                  <th>Fecha Límite</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {mockDatabase.elaboratorAssignments.map(assign => {
                  const elab = mockDatabase.users.find(u => u.id === assign.elaboratorId);
                  const career = mockDatabase.careers.find(c => c.id === assign.careerId);
                  const period = mockDatabase.academicPeriods.find(p => p.id === assign.periodId);
                  const progress = (assign.questionsCreated / assign.questionLimit * 100).toFixed(0);
                  
                  return (
                    <tr key={assign.id}>
                      <td>{elab?.name}</td>
                      <td>{career?.name}</td>
                      <td><span className="badge badge-info">{period?.name}</span></td>
                      <td>{assign.questionLimit}</td>
                      <td>
                        <span className="badge badge-info">{assign.questionsCreated}</span>
                        <span style={{ marginLeft: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                          ({progress}%)
                        </span>
                      </td>
                      <td>{new Date(assign.deadline).toLocaleDateString('es-ES')}</td>
                      <td>
                        <span className={`badge badge-${assign.status === 'active' ? 'success' : 'danger'}`}>
                          {assign.status === 'active' ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td>
                        <button onClick={() => openEditModal('elaborator', assign)} className="btn btn-sm btn-outline">Editar</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'validators' && (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Validador</th>
                  <th>Carrera</th>
                  <th>Período</th>
                  <th>Fecha Asignación</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {mockDatabase.validatorAssignments.map(assign => {
                  const validator = mockDatabase.users.find(u => u.id === assign.validatorId);
                  const career = mockDatabase.careers.find(c => c.id === assign.careerId);
                  const period = mockDatabase.academicPeriods.find(p => p.id === assign.periodId);
                  
                  return (
                    <tr key={assign.id}>
                      <td>{validator?.name}</td>
                      <td>{career?.name}</td>
                      <td><span className="badge badge-info">{period?.name}</span></td>
                      <td>{new Date(assign.createdAt).toLocaleDateString('es-ES')}</td>
                      <td>
                        <span className={`badge badge-${assign.status === 'active' ? 'success' : 'danger'}`}>
                          {assign.status === 'active' ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td>
                        <button onClick={() => openEditModal('validator', assign)} className="btn btn-sm btn-outline">Editar</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'generators' && (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Generador</th>
                  <th>Carrera</th>
                  <th>Período</th>
                  <th>Fecha Asignación</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {mockDatabase.generatorAssignments.map(assign => {
                  const generator = mockDatabase.users.find(u => u.id === assign.generatorId);
                  const career = mockDatabase.careers.find(c => c.id === assign.careerId);
                  const period = mockDatabase.academicPeriods.find(p => p.id === assign.periodId);
                  
                  return (
                    <tr key={assign.id}>
                      <td>{generator?.name}</td>
                      <td>{career?.name}</td>
                      <td><span className="badge badge-info">{period?.name}</span></td>
                      <td>{new Date(assign.createdAt).toLocaleDateString('es-ES')}</td>
                      <td>
                        <span className={`badge badge-${assign.status === 'active' ? 'success' : 'danger'}`}>
                          {assign.status === 'active' ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td>
                        <button onClick={() => openEditModal('generator', assign)} className="btn btn-sm btn-outline">Editar</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingAssignment ? 'Editar' : 'Nueva'} Asignación - {activeTab === 'elaborators' ? 'Elaborador' : activeTab === 'validators' ? 'Validador' : 'Generador'}</h2>
              <button onClick={() => setShowModal(false)} className="close-btn">×</button>
            </div>
            <form onSubmit={activeTab === 'elaborators' ? handleSubmitElaborator : activeTab === 'validators' ? handleSubmitValidator : handleSubmitGenerator}>
              <div className="input-group">
                <label>{activeTab === 'elaborators' ? 'Elaborador' : activeTab === 'validators' ? 'Validador' : 'Generador'}</label>
                <select
                  value={formData[activeTab === 'elaborators' ? 'elaboratorId' : activeTab === 'validators' ? 'validatorId' : 'generatorId'] || ''}
                  onChange={(e) => setFormData({...formData, [activeTab === 'elaborators' ? 'elaboratorId' : activeTab === 'validators' ? 'validatorId' : 'generatorId']: e.target.value})}
                  required
                  disabled={editingAssignment !== null}
                >
                  <option value="">Seleccione...</option>
                  {(activeTab === 'elaborators' ? elaborators : activeTab === 'validators' ? validators : generators).map(u => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </select>
              </div>
              <div className="input-group">
                <label>Carrera</label>
                <select
                  value={formData.careerId || ''}
                  onChange={(e) => setFormData({...formData, careerId: e.target.value})}
                  required
                >
                  <option value="">Seleccione...</option>
                  {mockDatabase.careers.map(career => (
                    <option key={career.id} value={career.id}>{career.name}</option>
                  ))}
                </select>
              </div>
              <div className="input-group">
                <label>Período Académico</label>
                <select
                  value={formData.periodId || ''}
                  onChange={(e) => setFormData({...formData, periodId: e.target.value})}
                  required
                >
                  <option value="">Seleccione...</option>
                  {mockDatabase.academicPeriods.map(period => (
                    <option key={period.id} value={period.id}>{period.name} ({period.status})</option>
                  ))}
                </select>
              </div>
              {activeTab === 'elaborators' && (
                <>
                  <div className="input-group">
                    <label>Límite de Preguntas</label>
                    <input
                      type="number"
                      min="1"
                      value={formData.questionLimit || ''}
                      onChange={(e) => setFormData({...formData, questionLimit: parseInt(e.target.value)})}
                      required
                    />
                  </div>
                  <div className="input-group">
                    <label>Fecha Límite</label>
                    <input
                      type="date"
                      value={formData.deadline || ''}
                      onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                      required
                    />
                  </div>
                </>
              )}
              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button type="submit" className="btn btn-primary">
                  {editingAssignment ? 'Actualizar' : 'Asignar'}
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-outline">
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default AdminAssignments;
