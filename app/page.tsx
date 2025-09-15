"use client";
import { useAuth } from "./hooks/useAuth";
import LoginForm from "./components/auth/login";
import DashboardLayout from "./components/dashboard/structlay/dashLayout";

export default function DashboardPage() {
  const { authenticated, setAuthenticated } = useAuth();

  if (!authenticated) return <LoginForm onLogin={() => setAuthenticated(true)} />;
  return <DashboardLayout onLogout={() => setAuthenticated(false)} />;
}
