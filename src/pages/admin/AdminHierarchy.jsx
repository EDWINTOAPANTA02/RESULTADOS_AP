import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { mockDatabase, addAuditLog } from '../../data/mockDatabase';
import { useAuth } from '../../contexts/AuthContext';

const AdminHierarchy = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('institutions');
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [modalType, setModalType] = useState('');
  const [formData, setFormData] = useState({});

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    if (item) {
      setFormData({
        code: item.code,
        name: item.name,
        institutionId: item.institutionId || '',
        campusId: item.campusId || '',
        facultyId: item.facultyId || ''
      });
    } else {
      setFormData({});
    }
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingItem) {
      // Editar existente
      const itemIndex = mockDatabase[modalType].findIndex(i => i.id === editingItem.id);
      if (itemIndex !== -1) {
        mockDatabase[modalType][itemIndex] = {
          ...mockDatabase[modalType][itemIndex],
          ...formData
        };
        addAuditLog({
          userId: user.id,
          action: `${modalType.toUpperCase()}_UPDATED`,
          details: `Updated ${modalType.slice(0, -1)}: ${formData.name || formData.code}`
        });
        alert(`${modalType.slice(0, -1)} actualizado exitosamente`);
      }
    } else {
      // Crear nuevo
      const newId = `${modalType}-${Date.now()}`;
      const newItem = { ...formData, id: newId, status: 'active', createdAt: new Date().toISOString() };
      
      mockDatabase[modalType].push(newItem);
      addAuditLog({
        userId: user.id,
        action: `${modalType.toUpperCase()}_CREATED`,
        details: `Created ${modalType.slice(0, -1)}: ${formData.name || formData.code}`
      });
      alert(`${modalType.slice(0, -1)} creado exitosamente`);
    }
    
    setShowModal(false);
    setEditingItem(null);
  };

  const renderTable = (data, columns) => (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            {columns.map(col => <th key={col.key}>{col.label}</th>)}
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map(item => (
              <tr key={item.id}>
                {columns.map(col => (
                  <td key={col.key}>{item[col.key]}</td>
                ))}
                <td>
                  <span className={`badge badge-${item.status === 'active' ? 'success' : 'danger'}`}>
                    {item.status === 'active' ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td>
                  <button onClick={() => openModal(activeTab, item)} className="btn btn-sm btn-outline">Editar</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length + 2} style={{ textAlign: 'center', padding: '20px' }}>
                No hay datos disponibles
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Administrador</span>
        <span>/</span>
        <span>Jerarquía Institucional</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: 'var(--primary)' }}>Gestión de Jerarquía</h1>
      </div>

      <div className="card">
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', borderBottom: '2px solid var(--light-bg)' }}>
          {[
            { key: 'institutions', label: 'Instituciones' },
            { key: 'campuses', label: 'Campus' },
            { key: 'faculties', label: 'Facultades' },
            { key: 'careers', label: 'Carreras' }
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
          <button onClick={() => openModal(activeTab)} className="btn btn-primary">
            ➕ Crear {activeTab === 'institutions' ? 'Institución' : 
                     activeTab === 'campuses' ? 'Campus' :
                     activeTab === 'faculties' ? 'Facultad' : 'Carrera'}
          </button>
        </div>

        {activeTab === 'institutions' && renderTable(mockDatabase.institutions, [
          { key: 'code', label: 'Código' },
          { key: 'name', label: 'Nombre' }
        ])}

        {activeTab === 'campuses' && renderTable(mockDatabase.campuses, [
          { key: 'code', label: 'Código' },
          { key: 'name', label: 'Nombre' },
          { key: 'institutionId', label: 'Institución' }
        ])}

        {activeTab === 'faculties' && renderTable(mockDatabase.faculties, [
          { key: 'code', label: 'Código' },
          { key: 'name', label: 'Nombre' },
          { key: 'campusId', label: 'Campus' }
        ])}

        {activeTab === 'careers' && renderTable(mockDatabase.careers, [
          { key: 'code', label: 'Código' },
          { key: 'name', label: 'Nombre' },
          { key: 'facultyId', label: 'Facultad' }
        ])}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingItem ? 'Editar' : 'Crear'} {modalType.slice(0, -1)}</h2>
              <button onClick={() => setShowModal(false)} className="close-btn">×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label>Código</label>
                <input
                  type="text"
                  value={formData.code || ''}
                  onChange={(e) => setFormData({...formData, code: e.target.value})}
                  required
                />
              </div>
              <div className="input-group">
                <label>Nombre</label>
                <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              {modalType === 'campuses' && (
                <div className="input-group">
                  <label>Institución</label>
                  <select
                    value={formData.institutionId || ''}
                    onChange={(e) => setFormData({...formData, institutionId: e.target.value})}
                    required
                  >
                    <option value="">Seleccione...</option>
                    {mockDatabase.institutions.map(inst => (
                      <option key={inst.id} value={inst.id}>{inst.name}</option>
                    ))}
                  </select>
                </div>
              )}
              {modalType === 'faculties' && (
                <div className="input-group">
                  <label>Campus</label>
                  <select
                    value={formData.campusId || ''}
                    onChange={(e) => setFormData({...formData, campusId: e.target.value})}
                    required
                  >
                    <option value="">Seleccione...</option>
                    {mockDatabase.campuses.map(camp => (
                      <option key={camp.id} value={camp.id}>{camp.name}</option>
                    ))}
                  </select>
                </div>
              )}
              {modalType === 'careers' && (
                <div className="input-group">
                  <label>Facultad</label>
                  <select
                    value={formData.facultyId || ''}
                    onChange={(e) => setFormData({...formData, facultyId: e.target.value})}
                    required
                  >
                    <option value="">Seleccione...</option>
                    {mockDatabase.faculties.map(fac => (
                      <option key={fac.id} value={fac.id}>{fac.name}</option>
                    ))}
                  </select>
                </div>
              )}
              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button type="submit" className="btn btn-primary">
                  {editingItem ? 'Actualizar' : 'Guardar'}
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

export default AdminHierarchy;
