// src/components/Student/StudentPanel.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import { DashboardLayout } from "../../components/DashboardLayout";

function StudentPanel() {
  return (
    <DashboardLayout role="student" userName="Abdullahi M">
    
      {/* Page Content */}
      <Outlet />
    </DashboardLayout>
  );
}

export default StudentPanel;
