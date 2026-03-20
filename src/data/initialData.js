// Initial Questions and Exam Data
import { addQuestion, addExam, addSubmission, addAuditLog } from './mockDatabase';
import { questionsBankComputacion, questionsBankTurismo, questionsBankEnfermeria } from './questionsBank';

// Initialize with sample questions
export const initializeData = () => {
  // Add approved questions for Computación from questionsBank
  const computacionQuestions = questionsBankComputacion.map((q, index) => ({
    careerId: 'car-14',
    periodId: 'period-1',
    elaboratorId: index % 2 === 0 ? 'user-2' : 'user-3',
    componentId: q.componentId,
    subcomponentId: q.subcomponentId,
    topicId: q.topicId,
    question: q.question,
    options: q.options,
    correctAnswer: q.correctAnswer,
    difficulty: q.difficulty,
    status: index < 20 ? 'approved' : 'pending',
    feedback: index < 20 ? 'Pregunta aprobada' : undefined,
    createdAt: `2024-02-${10 + Math.floor(index / 5)}T${9 + (index % 10)}:00:00`,
    validatedAt: index < 20 ? `2024-02-${10 + Math.floor(index / 5)}T${14 + (index % 10)}:00:00` : undefined,
    validatorId: index < 20 ? 'user-4' : undefined
  }));

  // Add approved questions for Turismo from questionsBank
  const turismoQuestions = questionsBankTurismo.map((q, index) => ({
    careerId: 'car-16',
    periodId: 'period-1',
    elaboratorId: index % 2 === 0 ? 'user-2' : 'user-3',
    componentId: q.componentId,
    subcomponentId: q.subcomponentId,
    topicId: q.topicId,
    question: q.question,
    options: q.options,
    correctAnswer: q.correctAnswer,
    difficulty: q.difficulty,
    status: index < 15 ? 'approved' : 'pending',
    feedback: index < 15 ? 'Pregunta aprobada' : undefined,
    createdAt: `2024-02-${15 + Math.floor(index / 5)}T${9 + (index % 10)}:00:00`,
    validatedAt: index < 15 ? `2024-02-${15 + Math.floor(index / 5)}T${14 + (index % 10)}:00:00` : undefined,
    validatorId: index < 15 ? 'user-4' : undefined
  }));

  // Add approved questions for Enfermería from questionsBank
  const enfermeriaQuestions = questionsBankEnfermeria.map((q, index) => ({
    careerId: 'car-4',
    periodId: 'period-1',
    elaboratorId: index % 2 === 0 ? 'user-2' : 'user-3',
    componentId: q.componentId,
    subcomponentId: q.subcomponentId,
    topicId: q.topicId,
    question: q.question,
    options: q.options,
    correctAnswer: q.correctAnswer,
    difficulty: q.difficulty,
    status: index < 15 ? 'approved' : 'pending',
    feedback: index < 15 ? 'Pregunta aprobada' : undefined,
    createdAt: `2024-02-${18 + Math.floor(index / 5)}T${9 + (index % 10)}:00:00`,
    validatedAt: index < 15 ? `2024-02-${18 + Math.floor(index / 5)}T${14 + (index % 10)}:00:00` : undefined,
    validatorId: index < 15 ? 'user-4' : undefined
  }));

  const questions = [
    ...computacionQuestions,
    ...turismoQuestions,
    ...enfermeriaQuestions
  ];

  const addedQuestions = questions.map(q => addQuestion(q));

  // Separate approved questions by career for exams
  const approvedComputacion = addedQuestions.filter(q => q.careerId === 'car-14' && q.status === 'approved');
  const approvedTurismo = addedQuestions.filter(q => q.careerId === 'car-16' && q.status === 'approved');
  const approvedEnfermeria = addedQuestions.filter(q => q.careerId === 'car-4' && q.status === 'approved');

  // Add exam for Computación
  const examComputacion = addExam({
    careerId: 'car-14',
    generatorId: 'user-5',
    periodId: 'period-1',
    title: 'Examen de Competencias - Computación',
    duration: 90,
    totalQuestions: 20,
    questionIds: approvedComputacion.slice(0, 20).map(q => q.id),
    versions: ['A', 'B', 'C'],
    status: 'active',
    createdAt: '2024-02-15T11:00:00'
  });

  // Add exam for Turismo
  const examTurismo = addExam({
    careerId: 'car-16',
    generatorId: 'user-5',
    periodId: 'period-1',
    title: 'Examen de Competencias - Turismo',
    duration: 90,
    totalQuestions: 15,
    questionIds: approvedTurismo.slice(0, 15).map(q => q.id),
    versions: ['A', 'B', 'C'],
    status: 'active',
    createdAt: '2024-02-16T10:00:00'
  });

  // Add exam for Enfermería
  const examEnfermeria = addExam({
    careerId: 'car-4',
    generatorId: 'user-5',
    periodId: 'period-1',
    title: 'Examen de Competencias - Enfermería',
    duration: 90,
    totalQuestions: 15,
    questionIds: approvedEnfermeria.slice(0, 15).map(q => q.id),
    versions: ['A', 'B', 'C'],
    status: 'active',
    createdAt: '2024-02-17T10:00:00'
  });

  // Add NEW exam for Computación (sin rendir)
  const examComputacion2 = addExam({
    careerId: 'car-14',
    generatorId: 'user-5',
    periodId: 'period-2',
    title: 'Examen Final - Computación 2024-2',
    duration: 120,
    totalQuestions: 20,
    questionIds: approvedComputacion.slice(0, 20).map(q => q.id),
    versions: ['A', 'B', 'C'],
    status: 'active',
    createdAt: '2024-03-01T10:00:00'
  });

  // Add submissions for Computación students
  addSubmission({
    examId: examComputacion.id,
    studentId: 'user-6',
    version: 'A',
    answers: [1,1,1,1,1,2,2,1,2,1,2,1,1,1,2,1,1,1,1,2],
    score: 18,
    totalQuestions: 20,
    startedAt: '2024-02-20T15:00:00',
    submittedAt: '2024-02-20T16:30:00',
    status: 'completed',
    tabChanges: 0
  });

  addSubmission({
    examId: examComputacion.id,
    studentId: 'user-7',
    version: 'B',
    answers: [1,1,0,1,1,2,2,1,2,1,2,1,1,0,2,1,1,1,1,2],
    score: 16,
    totalQuestions: 20,
    startedAt: '2024-02-20T15:00:00',
    submittedAt: '2024-02-20T16:25:00',
    status: 'completed',
    tabChanges: 2
  });

  addSubmission({
    examId: examComputacion.id,
    studentId: 'user-8',
    version: 'C',
    answers: [1,0,1,1,1,2,2,0,2,1,2,1,0,1,2,1,1,1,1,2],
    score: 14,
    totalQuestions: 20,
    startedAt: '2024-02-20T15:00:00',
    submittedAt: '2024-02-20T16:20:00',
    status: 'completed',
    tabChanges: 5
  });

  // Add submissions for Turismo students
  addSubmission({
    examId: examTurismo.id,
    studentId: 'user-11',
    version: 'A',
    answers: [1,1,1,1,2,1,1,1,1,1,1,1,1,1,1],
    score: 14,
    totalQuestions: 15,
    startedAt: '2024-02-21T10:00:00',
    submittedAt: '2024-02-21T11:25:00',
    status: 'completed',
    tabChanges: 1
  });

  addSubmission({
    examId: examTurismo.id,
    studentId: 'user-12',
    version: 'B',
    answers: [1,1,0,1,2,1,1,0,1,1,1,1,1,1,0],
    score: 11,
    totalQuestions: 15,
    startedAt: '2024-02-21T10:00:00',
    submittedAt: '2024-02-21T11:20:00',
    status: 'completed',
    tabChanges: 3
  });

  // Add submissions for Enfermería students
  addSubmission({
    examId: examEnfermeria.id,
    studentId: 'user-9',
    version: 'A',
    answers: [1,1,2,1,1,1,1,1,1,1,1,0,1,0,1],
    score: 13,
    totalQuestions: 15,
    startedAt: '2024-02-22T14:00:00',
    submittedAt: '2024-02-22T15:25:00',
    status: 'completed',
    tabChanges: 0
  });

  addSubmission({
    examId: examEnfermeria.id,
    studentId: 'user-10',
    version: 'B',
    answers: [1,1,2,1,1,1,1,1,1,1,1,1,1,1,1],
    score: 14,
    totalQuestions: 15,
    startedAt: '2024-02-22T14:00:00',
    submittedAt: '2024-02-22T15:20:00',
    status: 'completed',
    tabChanges: 1
  });

  // Add audit logs
  addAuditLog({ userId: 'user-1', action: 'USER_CREATED', details: 'Created elaborator María Elaboradora' });
  addAuditLog({ userId: 'user-2', action: 'QUESTION_CREATED', details: 'Created question for Computación' });
  addAuditLog({ userId: 'user-4', action: 'QUESTION_APPROVED', details: 'Approved questions for multiple careers' });
  addAuditLog({ userId: 'user-5', action: 'EXAM_GENERATED', details: 'Generated exam for Computación with 20 questions' });
  addAuditLog({ userId: 'user-5', action: 'EXAM_GENERATED', details: 'Generated exam for Turismo with 15 questions' });
  addAuditLog({ userId: 'user-5', action: 'EXAM_GENERATED', details: 'Generated exam for Enfermería with 15 questions' });
  addAuditLog({ userId: 'user-6', action: 'EXAM_SUBMITTED', details: 'Submitted Computación exam with score 18/20' });
  addAuditLog({ userId: 'user-11', action: 'EXAM_SUBMITTED', details: 'Submitted Turismo exam with score 14/15' });
  addAuditLog({ userId: 'user-9', action: 'EXAM_SUBMITTED', details: 'Submitted Enfermería exam with score 13/15' });
};

export default initializeData;
