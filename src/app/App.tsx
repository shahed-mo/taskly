
import { Routes, Route, Navigate } from "react-router";

import SignUpPage from "../features/auth/pages/SignUpPage";
import LoginPage from "../features/auth/pages/LoginPage";
import Project from "../features/projects/pages/Project";
import CreateProject from "../features/projects/pages/CreateProject";
import Epic from "../features/Epics/pages/Epic";

import ProtectedRoute from "../features/auth/components/ProtectedRoute";
import GuestRoute from "../features/auth/components/GuestRoute";

import AuthLayout from "../layouts/AuthLayout";
import Members from "../features/Members/pages/Members";
import Task from "../features/tasks/pages/Task";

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
          <Route path="/project/add" element={<CreateProject />} />

          {/* Project Routes */}
          <Route path="/project/:projectId/epics" element={<Epic />} />
          <Route path="/project/:projectId/members" element={<Members />} />
          <Route path="/project/:projectId/tasks" element={<Task />} />


        </Route>
      </Route>

      {/* Redirect unknown paths to projects */}
      <Route path="*" element={<Navigate to="/project" replace />} />
    </Routes>
  );
};

export default App;
