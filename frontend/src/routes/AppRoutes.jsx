import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import EmployeeDashboard from "../pages/EmployeeDashboard";
import ManagerDashboard from "../pages/ManagerDashboard";
import ApplyLeave from "../pages/ApplyLeave";
import LeaveHistory from "../pages/LeaveHistory";

import RoleRoute from "../pages/RoleRoute";
function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        {/* EMPLOYEE ROUTES */}
        <Route
          path="/employee/dashboard"
          element={
            <RoleRoute allowedRole="EMPLOYEE">
              <EmployeeDashboard />
            </RoleRoute>
          }
        />
        <Route path="/leave-history" element={<LeaveHistory />} />
        <Route
          path="/apply-leave"
          element={
            <RoleRoute allowedRole="EMPLOYEE">
              <ApplyLeave />
            </RoleRoute>
          }
        />

        {/* MANAGER ROUTE */}
        <Route
          path="/manager/dashboard"
          element={
            <RoleRoute allowedRole="MANAGER">
              <ManagerDashboard />
            </RoleRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;