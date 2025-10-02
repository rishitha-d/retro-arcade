import React from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "./LoginForm";

export default function Login() {
  const navigate = useNavigate();
  return <LoginForm onLogin={() => navigate("/")} />;
} 