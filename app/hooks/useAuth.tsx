// useAuth.ts
"use client";
import { useEffect, useState } from "react";
export function useAuth() {
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    setAuthenticated(localStorage.getItem("authenticated") === "true");
  }, []);

  useEffect(() => {
    localStorage.setItem("authenticated", authenticated.toString());
  }, [authenticated]);

  return { authenticated, setAuthenticated };
}
