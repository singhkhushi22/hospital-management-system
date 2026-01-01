import React from "react";
import { Routes, Route } from "react-router-dom";

import DashboardLayout from "../components/Dashboard/DashboardLayout.jsx";
import DoctorManagementPage from "../components/DoctorManagement/DoctorManagementPage.jsx";
import PharmacyManagementPage from "../components/PharmacyManagement/PharmacyManagementPage.jsx";

const DashboardOverview = () => (
  <h3 style={{ padding: "20px" }}>Welcome to the Hospital Dashboard!</h3>
);

export default function HospitalPage() {
  return (
    <Routes>

      {/* ⭐ Parent layout route ⭐ */}
      <Route element={<DashboardLayout />}>

        {/* /hospital */}
        <Route index element={<DashboardOverview />} />

        {/* /hospital/doctors */}
        <Route path="doctors" element={<DoctorManagementPage />} />

        {/* /hospital/pharmacy */}
        <Route path="pharmacy" element={<PharmacyManagementPage />} />

        {/* /hospital/settings */}
        <Route path="settings" element={<h3 style={{ padding: "20px" }}>Hospital Settings</h3>} />

        {/* 404 */}
        <Route path="*" element={<h3 style={{ padding: "20px" }}>404 Module Not Found</h3>} />
      </Route>

    </Routes>
  );
}