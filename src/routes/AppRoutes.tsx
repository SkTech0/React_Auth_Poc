import { Routes, Route, Navigate } from 'react-router-dom'
import { ProtectedRoute } from './ProtectedRoute'
import { Login } from '../features/auth/Login'
import { Todo } from '../features/todos/Todo'
import { Users } from '../features/users/Users'
import { Dashboard } from '../pages/Dashboard'
import { Performance } from '../pages/Performance'
import { ErrorDemo } from '../pages/ErrorDemo'
import { ErrorBoundary } from '../components/ErrorBoundary'

function HomeRedirect() {
  return <Navigate to="/dashboard" replace />
}

export function AppRoutes() {
  return (
    <Routes>
        <Route path="/" element={<HomeRedirect />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/todos"
          element={
            <ProtectedRoute>
              <Todo />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <Users />
            </ProtectedRoute>
          }
        />
        <Route
          path="/performance"
          element={
            <ProtectedRoute>
              <Performance />
            </ProtectedRoute>
          }
        />
        <Route
          path="/error-demo"
          element={
            <ProtectedRoute>
              <ErrorBoundary>
                <ErrorDemo />
              </ErrorBoundary>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
