import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/dashboard/UserDashboard";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import SuperAdminDashboard from "./pages/dashboard/SuperAdminDashboard";
import LandingPage from "./pages/LandingPage";
import { Toaster } from "react-hot-toast";

export default function App() {
  const [isLogin, setIsLogin] = useState(localStorage.getItem("token"));
  const [showLanding, setShowLanding] = useState(!localStorage.getItem("token"));
  const [showRegister, setShowRegister] = useState(false);

  const role = localStorage.getItem("role");

  const openLogin = () => {
    setShowLanding(false);
    setShowRegister(false);
  };

  const openRegister = () => {
    setShowLanding(false);
    setShowRegister(true);
  };

  return (
    <>
<Toaster
  position="top-right"
  toastOptions={{
    duration: 3000,
    style: {
      background: "rgba(15,23,42,0.95)",
      color: "#fff",
      borderRadius: "22px",
      padding: "18px 22px",
      fontWeight: "700",
      backdropFilter: "blur(12px)",
      border: "1px solid rgba(255,255,255,0.08)",
      boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
    },
    success: {
      style: {
        background: "linear-gradient(to right,#10b981,#059669)",
      },
      iconTheme: {
        primary: "#fff",
        secondary: "#10b981",
      },
    },
    error: {
      style: {
        background: "linear-gradient(to right,#ef4444,#dc2626)",
      },
      iconTheme: {
        primary: "#fff",
        secondary: "#ef4444",
      },
    },
  }}
/>
      {isLogin ? (
        role === "super_admin" ? (
          <SuperAdminDashboard />
        ) : role === "admin" ? (
          <AdminDashboard />
        ) : (
          <UserDashboard />
        )
      ) : showLanding ? (
        <LandingPage
          openLogin={openLogin}
          openRegister={openRegister}
        />
      ) : showRegister ? (
        <Register
          setShowRegister={setShowRegister}
          openLogin={openLogin}
        />
      ) : (
        <Login
          setIsLogin={setIsLogin}
          setShowRegister={setShowRegister}
        />
      )}
    </>
  );
}