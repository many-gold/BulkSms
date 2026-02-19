import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "../auth/ProtectedRoute";
import PublicRoute from "../auth/PublicRoute";

import MainLayout from "../components/layout/MainLayout";

import Login from "../features/auth/Login";
import Register from "../features/auth/Register";
import Dashboard from "../features/dashboard/Dashboard";
import Contacts from "../features/contacts/Contacts";
import BulkContacts from "../features/contacts/BulkContacts";

const AppRoutes = () => {
  return (
    <Routes>

      {/* PUBLIC */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      {/* PROTECTED LAYOUT */}
      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/BulkContacts" element={<BulkContacts />} />
        <Route path="/contacts" element={<Contacts />} />
      </Route>

    </Routes>
  );
};

export default AppRoutes;
