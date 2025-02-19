"use client";

import { useRouter } from "next/navigation";

export default function useAuth() {
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("token"); // Remove authentication token
    router.replace("/"); // Redirect to login page
  };

  return { logout };
}
