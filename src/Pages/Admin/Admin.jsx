// src/components/Student/StudentPanel.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import { DashboardLayout } from "../../components/DashboardLayout";

function AdminPannel() {
  return (
    <DashboardLayout role="admin" userName="Ustaad Abdulahi">
    
      {/* Page Content */}
      <Outlet />
    </DashboardLayout>
  );
}

export default AdminPannel;