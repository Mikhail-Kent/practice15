import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import LoginPage from './pages/login/LoginPage'
import StudentPage from './pages/student/StudentPage'
import StudentTests from './pages/student/StudentTests'
import StudentTestPage from './pages/student/StudentTestPage'
import AdminPage from './pages/admin/AdminPage'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Navigate to="/login" replace />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="student" element={<StudentPage />} />
          <Route path="student/tests" element={<StudentTests />} />
          <Route path="student/test/:id" element={<StudentTestPage />} />
          <Route path="admin" element={<AdminPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
