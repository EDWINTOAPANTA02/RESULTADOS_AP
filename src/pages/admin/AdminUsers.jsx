import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { mockDatabase, addAuditLog } from '../../data/mockDatabase';
import { useAuth } from '../../contexts/AuthContext';

const AdminUsers = () => {
  const { user } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({});
  const [filterRole, setFilterRole] = useState('all');

  const roles = [
    { value: 'administrator', label: 'Administrador' },
    { value: 'elaborator', label: 'Elaborador' },
    { value: 'validator', label: 'Validador' },
    { value: 'generator', label: 'Generador de Exámenes' },
    { value: 'student', label: 'Estudiante' },
    { value: 'visualizer', label: 'Visualizador' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingUser) {
      // Editar usuario existente
      const userIndex = mockDatabase.users.findIndex(u => u.id === editingUser.id);
      if (userIndex !== -1) {
        mockDatabase.users[userIndex] = {
          ...mockDatabase.users[userIndex],
          ...formData
        };
        addAuditLog({
          userId: user.id,
          action: 'USER_UPDATED',
          details: `Updated user: ${formData.name} (${formData.role})`
        });
        alert('Usuario actualizado exitosamente');
      }
    } else {
      // Crear nuevo usuario
      const newUser = {
        ...formData,
        id: `user-${Date.now()}`,
        status: 'active',
        createdAt: new Date().toISOString()
      };
      
      mockDatabase.users.push(newUser);
      addAuditLog({
        userId: user.id,
        action: 'USER_CREATED',
        details: `Created user: ${formData.name} (${formData.role})`
      });
      alert('Usuario creado exitosamente');
    }
    
    setShowModal(false);
    setEditingUser(null);
    setFormData({});
  };

  const openCreateModal = () => {
    setEditingUser(null);
    setFormData({});
    setShowModal(true);
  };

  const openEditModal = (userToEdit) => {
    setEditingUser(userToEdit);
    setFormData({
      name: userToEdit.name,
      username: userToEdit.username,
      email: userToEdit.email,
      role: userToEdit.role,
      careerId: userToEdit.careerId || '',
      semester: userToEdit.semester || ''
    });
    setShowModal(true);
  };

  const filteredUsers = filterRole === 'all' 
    ? mockDatabase.users 
    : mockDatabase.users.filter(u => u.role === filterRole);

  return (
    <Layout>
      <div className="breadcrumb">
        <span>Administrador</span>
        <span>/</span>
        <span>Usuarios</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: 'var(--primary)' }}>Gestión de Usuarios</h1>
        <button onClick={openCreateModal} className="btn btn-primary">
          ➕ Crear Usuario
        </button>
      </div>

      <div className="card">
        <div style={{ marginBottom: '20px' }}>
          <label style={{ marginRight: '10px', fontWeight: '500' }}>Filtrar por rol:</label>
          <select 
            value={filterRole} 
            onChange={(e) => setFilterRole(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #ddd' }}
          >
            <option value="all">Todos</option>
            {roles.map(role => (
              <option key={role.value} value={role.value}>{role.label}</option>
            ))}
          </select>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Nombre</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Fecha Creación</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(u => (
                <tr key={u.id}>
                  <td>{u.username}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <span className="badge badge-info">
                      {roles.find(r => r.value === u.role)?.label}
                    </span>
                  </td>
                  <td>
                    <span className={`badge badge-${u.status === 'active' ? 'success' : 'danger'}`}>
                      {u.status === 'active' ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td>{new Date(u.createdAt).toLocaleDateString('es-ES')}</td>
                  <td>
                    <button onClick={() => openEditModal(u)} className="btn btn-sm btn-outline">Editar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingUser ? 'Editar Usuario' : 'Crear Usuario'}</h2>
              <button onClick={() => setShowModal(false)} className="close-btn">×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label>Nombre Completo</label>
                <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div className="input-group">
                <label>Usuario</label>
                <input
                  type="text"
                  value={formData.username || ''}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                  required
                  disabled={editingUser !== null}
                />
              </div>
              <div className="input-group">
                <label>Email</label>
                <input
                  type="email"
                  value={formData.email || ''}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              {!editingUser && (
                <div className="input-group">
                  <label>Contraseña</label>
                  <input
                    type="password"
                    value={formData.password || ''}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    required
                  />
                </div>
              )}
              <div className="input-group">
                <label>Rol</label>
                <select
                  value={formData.role || ''}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  required
                >
                  <option value="">Seleccione...</option>
                  {roles.map(role => (
                    <option key={role.value} value={role.value}>{role.label}</option>
                  ))}
                </select>
              </div>
              {formData.role === 'student' && (
                <>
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
                    <label>Semestre</label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={formData.semester || ''}
                      onChange={(e) => setFormData({...formData, semester: parseInt(e.target.value)})}
                      required
                    />
                  </div>
                </>
              )}
              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button type="submit" className="btn btn-primary">
                  {editingUser ? 'Actualizar' : 'Guardar'}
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

export default AdminUsers;
