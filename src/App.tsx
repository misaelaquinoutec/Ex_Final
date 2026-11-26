import type { ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MaterialDetailPage } from './materials/MaterialDetailPage';
import { MaterialsPage } from './materials/MaterialsPage';
import { MyLoansPage } from './my-loans/MyLoansPage';
import { LoginPage } from './pages/Login';
import { RegisterPage } from './pages/Register';
import { hasValidToken } from './utils/auth';

function ProtectedRoute({ children }: { children: ReactNode }) {
  if (!hasValidToken()) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function PublicRoute({ children }: { children: ReactNode }) {
  if (hasValidToken()) {
    return <Navigate to="/materials" replace />;
  }
  return <>{children}</>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <RegisterPage />
            </PublicRoute>
          }
        />
        <Route
          path="/materials"
          element={
            <ProtectedRoute>
              <MaterialsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/materials/:id"
          element={
            <ProtectedRoute>
              <MaterialDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-loans"
          element={
            <ProtectedRoute>
              <MyLoansPage />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/materials" replace />} />
        <Route path="*" element={<Navigate to="/materials" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
