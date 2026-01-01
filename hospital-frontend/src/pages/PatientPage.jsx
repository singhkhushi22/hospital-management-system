import React from "react";
import { useNavigate, Outlet } from "react-router-dom";

export default function PatientPage() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Welcome, Patient!</h2>
      <button
        style={{ marginTop: "16px", padding: "10px 16px", borderRadius: "8px", cursor: "pointer" }}
        onClick={() => navigate("/patient/doctors")}
      >
        See Doctors & Book Appointment
      </button>

      {/* Renders nested routes like PatientDoctorsPage */}
      <Outlet />
    </div>
  );
}
