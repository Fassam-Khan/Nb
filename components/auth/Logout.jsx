"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  const logout = async () => {
    try {
      const res = await fetch("/api/logout", {
        method: "GET",
      });

      const data = await res.json();

      if (data.success) {
        router.push("/authentication");
        router.refresh();
      }
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <button
      onClick={logout}
      className="cursor-pointer border border-red-500 px-4 py-2 text-red-500"
    >
      Logout
    </button>
  );
}