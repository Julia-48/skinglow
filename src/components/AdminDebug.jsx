// src/components/AdminDebug.jsx
// Componente para debugar status de admin (apenas em desenvolvimento)

import React from "react";
import { useAuth } from "../context/AuthContext";

const AdminDebug = () => {
  const { user, isAuthenticated, isAdmin } = useAuth();

  if (process.env.NODE_ENV === "production") {
    return null;
  }

  console.log("🔍 === DEBUG ADMIN ===");
  console.log("Autenticado:", isAuthenticated);
  console.log("Usuário:", user);
  console.log("Email:", user?.email);
  console.log("Perfil:", user?.profile);
  console.log("Role:", user?.profile?.role);
  console.log("isAdmin():", isAdmin());
  console.log("========================");

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        backgroundColor: "#f0f0f0",
        padding: "10px",
        borderRadius: "5px",
        fontSize: "10px",
        maxWidth: "300px",
        zIndex: 9999,
        fontFamily: "monospace",
        border: "2px solid #ff957d",
      }}
    >
      <strong>🔍 DEBUG</strong>
      <div>Auth: {isAuthenticated ? "✅" : "❌"}</div>
      <div>Email: {user?.email || "N/A"}</div>
      <div>Role: {user?.profile?.role || "N/A"}</div>
      <div>isAdmin: {isAdmin() ? "✅" : "❌"}</div>
    </div>
  );
};

export default AdminDebug;
