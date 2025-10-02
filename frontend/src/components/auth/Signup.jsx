import React from "react";
import { useNavigate } from "react-router-dom";
import SignupForm from "./SignupForm";

export default function Signup() {
  const navigate = useNavigate();
  return <SignupForm onSignup={() => navigate("/")} />;
} 