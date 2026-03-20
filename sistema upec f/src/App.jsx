import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Unauthorized from './pages/Unauthorized';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminHierarchy from './pages/admin/AdminHierarchy';
import AdminUsers from './pages/admin/AdminUsers';
import AdminAssignments from './pages/admin/AdminAssignments';
import AdminAudit from './pages/admin/AdminAudit';

// Elaborator
import ElaboratorDashboard from './pages/elaborator/ElaboratorDashboard';
import CreateQuestion from './pages/elaborator/CreateQuestion';
import MyQuestions from './pages/elaborator/MyQuestions';

// Validator
import ValidatorDashboard from './pages/validator/ValidatorDashboard';
import ReviewQuestions from './pages/validator/ReviewQuestions';

// Generator
import GeneratorDashboard from './pages/generator/GeneratorDashboard';
import CreateExam from './pages/generator/CreateExam';
import MyExams from './pages/generator/MyExams';

// Student
import StudentDashboard from './pages/student/StudentDashboard';
import StudentExams from './pages/student/StudentExams';

// Visualizer
import VisualizerDashboard from './pages/visualizer/VisualizerDashboard';
import Analytics from './pages/visualizer/Analytics';
import Reports from './pages/visualizer/Reports';

import './styles/global.css';

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <AuthProvider>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/unauthorized" element={<Unauthorized />} />

              {/* Administrator Routes */}
              <Route path="/admin" element={
                <ProtectedRoute allowedRoles={['administrator']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin/hierarchy" element={
                <ProtectedRoute allowedRoles={['administrator']}>
                  <AdminHierarchy />
                </ProtectedRoute>
              } />
              <Route path="/admin/users" element={
                <ProtectedRoute allowedRoles={['administrator']}>
                  <AdminUsers />
                </ProtectedRoute>
              } />
              <Route path="/admin/assignments" element={
                <ProtectedRoute allowedRoles={['administrator']}>
                  <AdminAssignments />
                </ProtectedRoute>
              } />
              <Route path="/admin/analytics" element={
                <ProtectedRoute allowedRoles={['administrator']}>
                  <Analytics />
                </ProtectedRoute>
              } />
              <Route path="/admin/audit" element={
                <ProtectedRoute allowedRoles={['administrator']}>
                  <AdminAudit />
                </ProtectedRoute>
              } />

              {/* Elaborator Routes */}
              <Route path="/elaborator" element={
                <ProtectedRoute allowedRoles={['elaborator']}>
                  <ElaboratorDashboard />
                </ProtectedRoute>
              } />
              <Route path="/elaborator/create" element={
                <ProtectedRoute allowedRoles={['elaborator']}>
                  <CreateQuestion />
                </ProtectedRoute>
              } />
              <Route path="/elaborator/questions" element={
                <ProtectedRoute allowedRoles={['elaborator']}>
                  <MyQuestions />
                </ProtectedRoute>
              } />

              {/* Validator Routes */}
              <Route path="/validator" element={
                <ProtectedRoute allowedRoles={['validator']}>
                  <ValidatorDashboard />
                </ProtectedRoute>
              } />
              <Route path="/validator/review" element={
                <ProtectedRoute allowedRoles={['validator']}>
                  <ReviewQuestions />
                </ProtectedRoute>
              } />

              {/* Generator Routes */}
              <Route path="/generator" element={
                <ProtectedRoute allowedRoles={['generator']}>
                  <GeneratorDashboard />
                </ProtectedRoute>
              } />
              <Route path="/generator/create" element={
                <ProtectedRoute allowedRoles={['generator']}>
                  <CreateExam />
                </ProtectedRoute>
              } />
              <Route path="/generator/exams" element={
                <ProtectedRoute allowedRoles={['generator']}>
                  <MyExams />
                </ProtectedRoute>
              } />

              {/* Student Routes */}
              <Route path="/student" element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentDashboard />
                </ProtectedRoute>
              } />
              <Route path="/student/exams" element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentExams />
                </ProtectedRoute>
              } />

              {/* Visualizer Routes */}
              <Route path="/visualizer" element={
                <ProtectedRoute allowedRoles={['visualizer']}>
                  <VisualizerDashboard />
                </ProtectedRoute>
              } />
              <Route path="/visualizer/analytics" element={
                <ProtectedRoute allowedRoles={['visualizer']}>
                  <Analytics />
                </ProtectedRoute>
              } />
              <Route path="/visualizer/reports" element={
                <ProtectedRoute allowedRoles={['visualizer']}>
                  <Reports />
                </ProtectedRoute>
              } />

              {/* Default Route */}
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
