// UPEC Platform - Complete Mock Database
let nextQuestionId = 46;
let nextExamId = 4;
let nextSubmissionId = 4;
let nextLogId = 20;

export const mockDatabase = {
  institutions: [
    { id: 'inst-1', name: 'Universidad Politécnica Estatal del Carchi', code: 'UPEC', createdAt: '2024-01-01', status: 'active' }
  ],
  campuses: [
    { id: 'camp-1', institutionId: 'inst-1', name: 'Carchi', code: 'CAR', status: 'active' },
    { id: 'camp-2', institutionId: 'inst-1', name: 'Cayambe', code: 'CAY', status: 'active' }
  ],
  faculties: [
    { id: 'fac-1', campusId: 'camp-1', name: 'Ciencias de la Salud y Ciencias de la Educación', code: 'CSCE', status: 'active' },
    { id: 'fac-2', campusId: 'camp-1', name: 'Comercio Internacional, Integración, Administración y Economía Empresarial', code: 'CIIAEE', status: 'active' },
    { id: 'fac-3', campusId: 'camp-1', name: 'Industrias Agropecuarias y Ciencias Ambientales', code: 'IACA', status: 'active' },
    { id: 'fac-4', campusId: 'camp-2', name: 'Ciencias de la Salud y Ciencias de la Educación', code: 'CSCE-CAY', status: 'active' }
  ],
  careers: [
    { id: 'car-1', facultyId: 'fac-1', name: 'Ciencias de la Actividad Física y Deporte', code: 'CAFD', status: 'active' },
    { id: 'car-2', facultyId: 'fac-1', name: 'Educación Básica', code: 'EB', status: 'active' },
    { id: 'car-3', facultyId: 'fac-1', name: 'Educación Inicial', code: 'EI', status: 'active' },
    { id: 'car-4', facultyId: 'fac-1', name: 'Enfermería', code: 'ENF', status: 'active' },
    { id: 'car-5', facultyId: 'fac-1', name: 'Laboratorio Clínico', code: 'LC', status: 'active' },
    { id: 'car-6', facultyId: 'fac-1', name: 'Multimedia y Producción Audiovisual', code: 'MPA', status: 'active' },
    { id: 'car-7', facultyId: 'fac-2', name: 'Administración de Empresas', code: 'AE', status: 'active' },
    { id: 'car-8', facultyId: 'fac-2', name: 'Administración Pública', code: 'AP', status: 'active' },
    { id: 'car-9', facultyId: 'fac-2', name: 'Comercio Exterior', code: 'CE', status: 'active' },
    { id: 'car-10', facultyId: 'fac-2', name: 'Contabilidad y Auditoría', code: 'CA', status: 'active' },
    { id: 'car-11', facultyId: 'fac-2', name: 'Logística y Transporte', code: 'LT', status: 'active' },
    { id: 'car-12', facultyId: 'fac-3', name: 'Agropecuaria', code: 'AGR', status: 'active' },
    { id: 'car-13', facultyId: 'fac-3', name: 'Alimentos', code: 'ALI', status: 'active' },
    { id: 'car-14', facultyId: 'fac-3', name: 'Computación', code: 'COMP', status: 'active' },
    { id: 'car-15', facultyId: 'fac-3', name: 'Medicina Veterinaria', code: 'MV', status: 'active' },
    { id: 'car-16', facultyId: 'fac-3', name: 'Turismo', code: 'TUR', status: 'active' },
    { id: 'car-17', facultyId: 'fac-4', name: 'Turismo', code: 'TUR-CAY', status: 'active' },
    { id: 'car-18', facultyId: 'fac-4', name: 'Enfermería', code: 'ENF-CAY', status: 'active' }
  ],
  academicPeriods: [
    { id: 'period-1', name: '2024-1', startDate: '2024-04-01', endDate: '2024-08-31', status: 'active' },
    { id: 'period-2', name: '2024-2', startDate: '2024-09-01', endDate: '2025-01-31', status: 'active' },
    { id: 'period-3', name: '2025-1', startDate: '2025-04-01', endDate: '2025-08-31', status: 'planned' }
  ],

  users: [
    { id: 'user-1', username: 'admin', password: 'admin123', role: 'administrator', name: 'Carlos Administrador', email: 'admin@upec.edu.ec', status: 'active', createdAt: '2024-01-01' },
    { id: 'user-2', username: 'elaborador1', password: 'elab123', role: 'elaborator', name: 'María Elaboradora', email: 'maria.elab@upec.edu.ec', status: 'active', createdAt: '2024-01-15' },
    { id: 'user-3', username: 'elaborador2', password: 'elab123', role: 'elaborator', name: 'Juan Elaborador', email: 'juan.elab@upec.edu.ec', status: 'active', createdAt: '2024-01-15' },
    { id: 'user-4', username: 'validador1', password: 'valid123', role: 'validator', name: 'Ana Validadora', email: 'ana.valid@upec.edu.ec', status: 'active', createdAt: '2024-01-20' },
    { id: 'user-5', username: 'generador1', password: 'gen123', role: 'generator', name: 'Pedro Generador', email: 'pedro.gen@upec.edu.ec', status: 'active', createdAt: '2024-01-25' },
    { id: 'user-6', username: 'estudiante1', password: 'est123', role: 'student', name: 'Laura Estudiante', email: 'laura.est@upec.edu.ec', careerId: 'car-14', semester: 6, status: 'active', createdAt: '2024-02-01' },
    { id: 'user-7', username: 'estudiante2', password: 'est123', role: 'student', name: 'Diego Estudiante', email: 'diego.est@upec.edu.ec', careerId: 'car-14', semester: 6, status: 'active', createdAt: '2024-02-01' },
    { id: 'user-8', username: 'estudiante3', password: 'est123', role: 'student', name: 'Carmen Estudiante', email: 'carmen.est@upec.edu.ec', careerId: 'car-14', semester: 6, status: 'active', createdAt: '2024-02-01' },
    { id: 'user-9', username: 'estudiante4', password: 'est123', role: 'student', name: 'Miguel Estudiante', email: 'miguel.est@upec.edu.ec', careerId: 'car-4', semester: 7, status: 'active', createdAt: '2024-02-01' },
    { id: 'user-10', username: 'estudiante5', password: 'est123', role: 'student', name: 'Patricia Estudiante', email: 'patricia.est@upec.edu.ec', careerId: 'car-4', semester: 7, status: 'active', createdAt: '2024-02-01' },
    { id: 'user-11', username: 'estudiante6', password: 'est123', role: 'student', name: 'Roberto Estudiante', email: 'roberto.est@upec.edu.ec', careerId: 'car-16', semester: 4, status: 'active', createdAt: '2024-02-01' },
    { id: 'user-12', username: 'estudiante7', password: 'est123', role: 'student', name: 'Ana Estudiante', email: 'ana.est@upec.edu.ec', careerId: 'car-16', semester: 4, status: 'active', createdAt: '2024-02-01' },
    { id: 'user-13', username: 'visualizador1', password: 'vis123', role: 'visualizer', name: 'Sofia Visualizadora', email: 'sofia.vis@upec.edu.ec', status: 'active', createdAt: '2024-02-05' }
  ],
  elaboratorAssignments: [
    { id: 'assign-1', elaboratorId: 'user-2', careerId: 'car-14', questionLimit: 30, deadline: '2024-12-31', status: 'active', createdAt: '2024-01-15', periodId: 'period-1' },
    { id: 'assign-2', elaboratorId: 'user-3', careerId: 'car-14', questionLimit: 25, deadline: '2024-12-31', status: 'active', createdAt: '2024-01-15', periodId: 'period-1' },
    { id: 'assign-3', elaboratorId: 'user-2', careerId: 'car-16', questionLimit: 25, deadline: '2024-12-31', status: 'active', createdAt: '2024-01-15', periodId: 'period-1' },
    { id: 'assign-4', elaboratorId: 'user-3', careerId: 'car-4', questionLimit: 25, deadline: '2024-12-31', status: 'active', createdAt: '2024-01-15', periodId: 'period-1' }
  ],
  validatorAssignments: [
    { id: 'valid-1', validatorId: 'user-4', careerId: 'car-14', status: 'active', createdAt: '2024-01-20', periodId: 'period-1' },
    { id: 'valid-2', validatorId: 'user-4', careerId: 'car-16', status: 'active', createdAt: '2024-01-20', periodId: 'period-1' },
    { id: 'valid-3', validatorId: 'user-4', careerId: 'car-4', status: 'active', createdAt: '2024-01-20', periodId: 'period-1' }
  ],
  generatorAssignments: [
    { id: 'gen-1', generatorId: 'user-5', careerId: 'car-14', status: 'active', createdAt: '2024-01-25', periodId: 'period-1' },
    { id: 'gen-2', generatorId: 'user-5', careerId: 'car-16', status: 'active', createdAt: '2024-01-25', periodId: 'period-1' },
    { id: 'gen-3', generatorId: 'user-5', careerId: 'car-4', status: 'active', createdAt: '2024-01-25', periodId: 'period-1' }
  ],
  questions: [],
  exams: [],
  examSubmissions: [],
  auditLogs: []
};

// Helper functions
export const addQuestion = (question) => {
  const newQuestion = { ...question, id: `Q-${nextQuestionId++}` };
  mockDatabase.questions.push(newQuestion);
  return newQuestion;
};

export const addExam = (exam) => {
  const newExam = { ...exam, id: `EXAM-${nextExamId++}`, periodId: exam.periodId || 'period-1' };
  mockDatabase.exams.push(newExam);
  return newExam;
};

export const addSubmission = (submission) => {
  const newSubmission = { ...submission, id: `SUB-${nextSubmissionId++}` };
  mockDatabase.examSubmissions.push(newSubmission);
  return newSubmission;
};

export const addAuditLog = (log) => {
  const newLog = { ...log, id: `log-${nextLogId++}`, timestamp: new Date().toISOString(), ip: '192.168.1.' + Math.floor(Math.random() * 255) };
  mockDatabase.auditLogs.push(newLog);
  return newLog;
};

export const updateQuestion = (id, updates) => {
  const index = mockDatabase.questions.findIndex(q => q.id === id);
  if (index !== -1) {
    mockDatabase.questions[index] = { ...mockDatabase.questions[index], ...updates };
    return mockDatabase.questions[index];
  }
  return null;
};

export const getQuestionsByCareer = (careerId) => {
  return mockDatabase.questions.filter(q => q.careerId === careerId);
};

export const getQuestionsByElaborator = (elaboratorId) => {
  return mockDatabase.questions.filter(q => q.elaboratorId === elaboratorId);
};

export const getApprovedQuestions = (careerId) => {
  return mockDatabase.questions.filter(q => q.careerId === careerId && q.status === 'approved');
};

export const getPendingQuestions = (careerId) => {
  return mockDatabase.questions.filter(q => q.careerId === careerId && q.status === 'pending');
};

export default mockDatabase;
