import React, { useState } from "react";
import LoginForm from "../components/Auth/LoginForm.jsx";
import SignupForm from "../components/Auth/SignupForm.jsx";

export default function AuthPage() {
  const [showSignup, setShowSignup] = useState(false);
  const toggleForm = () => setShowSignup(!showSignup);

  return showSignup ? (
    <SignupForm onToggleForm={toggleForm} />
  ) : (
    <LoginForm onToggleForm={toggleForm} />
  );
}
