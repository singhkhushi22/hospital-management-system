import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";

import AuthPage from "./pages/AuthPage.jsx";
import PatientPage from "./pages/PatientPage.jsx";
import HospitalPage from "./pages/HospitalPage.jsx";
import PatientDoctorsPage from "./components/PatientDoctors/PatientDoctorsPage.jsx"; // <-- import

export default function App() {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  return (
    <BrowserRouter>
      <Routes>
        {/* ---------- AUTH PAGE ---------- */}
        <Route
          path="/auth"
          element={!user ? <AuthPage /> : <Navigate to={`/${user.type}`} />}
        />

        {/* ---------- PATIENT PAGE ---------- */}
        <Route path="/patient" element={user?.type === "patient" ? <PatientPage /> : <Navigate to="/auth" />}>
          
          {/* Nested route for doctor list */}
          <Route path="doctors" element={<PatientDoctorsPage />} />
          
        </Route>

        {/* ---------- HOSPITAL PAGE ---------- */}
        <Route
          path="/hospital/*"
          element={user?.type === "hospital" ? <HospitalPage /> : <Navigate to="/auth" />}
        />

        {/* ---------- DEFAULT ROUTE ---------- */}
        <Route
          path="/"
          element={user ? <Navigate to={`/${user.type}`} /> : <Navigate to="/auth" />}
        />
      </Routes>
    </BrowserRouter>
  );
}
