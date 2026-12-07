import { Routes, Route, Navigate } from "react-router";

import SignUpPage from "../features/auth/pages/SignUpPage";
import LoginPage from "../features/auth/pages/LoginPage";
import Project from "./Project";

import ProtectedRoute from "../features/auth/components/ProtectedRoute";
import GuestRoute from "../features/auth/components/GuestRoute";

import AuthLayout from "../layouts/AuthLayout";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/project" replace />} />

      {/* Guest Routes */}
      <Route element={<GuestRoute />}>
        <Route path="/sign-up" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Route>

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/project" element={<Project />} />
        </Route>
      </Route>

      {/* Unknown paths: guests end up on /login through ProtectedRoute */}
      <Route path="*" element={<Navigate to="/project" replace />} />
    </Routes>
  );
};

export default App;