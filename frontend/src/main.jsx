import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./styles/tailwind.css";
import { Toaster } from "react-hot-toast";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Public Pages
import Login from "./pages/Login";
import RegisterOrg from "./pages/RegisterOrg";
import VerifyOrgPage from "./pages/VerifyOrgPage";

// Protected Layout & Pages
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import UserManagement from "./pages/UserManagement";
import AddEmployee from "./pages/AddEmployee";
import Payroll from "./pages/Payroll";

// Module-2 Pages
import TaxSlab from "./pages/TaxSlab";
import StatutoryConfig from "./pages/StatutoryConfig";
import RunPayroll from "./pages/RunPayroll";
import PayrollProfileForm from "./pages/PayrollProfileForm"


ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <Toaster position="top-right" />

      <Routes>
        {/* --- PUBLIC ROUTES --- */}
        <Route path="/login" element={<Login />} />
        <Route path="/register-org" element={<RegisterOrg />} />
        <Route path="/verify-org/:status" element={<VerifyOrgPage />} />

        {/* --- ROOT REDIRECT --- */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* --- PROTECTED ROUTES WITH SIDEBAR LAYOUT --- */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          {/* Module-1 */}
          <Route path="/dashboard" element={<Dashboard />} />

          <Route
            path="/users"
            element={
              <ProtectedRoute permission="manage_users">
                <UserManagement />
              </ProtectedRoute>
            }
          />

          <Route
            path="/add-employee"
            element={
              <ProtectedRoute permission="manage_users">
                <AddEmployee />
              </ProtectedRoute>
            }
          />

          <Route
            path="/payroll"
            element={
              <ProtectedRoute permission="run_payroll">
                <Payroll />
              </ProtectedRoute>
            }
          />

          {/* Module-2 */}
          <Route
            path="/tax-slab"
            element={
              <ProtectedRoute permission="manage_statutory">
                <TaxSlab />
              </ProtectedRoute>
            }
          />

          <Route
            path="/statutory"
            element={
              <ProtectedRoute permission="manage_statutory">
                <StatutoryConfig />
              </ProtectedRoute>
            }
          />

          <Route
            path="/run-payroll"
            element={
              <ProtectedRoute permission="run_payroll">
                <RunPayroll />
              </ProtectedRoute>
            }
          />
          {/* Module-3 */}
          <Route
            path="/payroll-profile"
            element={
              <ProtectedRoute permission="manage_users">
                <PayrollProfileForm />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* --- CATCH ALL UNKNOWN ROUTES --- */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AuthProvider>
  </BrowserRouter>,
);
