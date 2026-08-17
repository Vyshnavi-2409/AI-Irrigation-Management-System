"use client";

import { useRouter } from "next/navigation";

interface SidebarProps {
  active: string;
  setActive: (page: string) => void;
}

export default function Sidebar({
  active,
  setActive,
}: SidebarProps) {
  const router = useRouter();

  const menus = [
    { id: "dashboard", icon: "🏠", label: "Dashboard" },
    { id: "profile", icon: "👤", label: "My Profile" },
    { id: "fields", icon: "🌾", label: "My Fields" },
    { id: "weather", icon: "☁️", label: "Weather" },
    { id: "recommendation", icon: "🤖", label: "AI Recommendation" },
    { id: "settings", icon: "⚙️", label: "Settings" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    router.push("/");
  };

  return (
    <div className="w-64 h-screen bg-white shadow-lg border-r fixed left-0 top-0">

      <div className="p-6 border-b">
        <h1 className="text-2xl font-bold text-green-700">
          🌱 AgriFlow AI
        </h1>

        <p className="text-sm text-gray-500">
          Smart Irrigation System
        </p>
      </div>

      <div className="mt-6 space-y-2 px-4">

        {menus.map((menu) => (
          <button
            key={menu.id}
            onClick={() => setActive(menu.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
              active === menu.id
                ? "bg-green-600 text-white"
                : "hover:bg-green-100 text-gray-700"
            }`}
          >
            <span>{menu.icon}</span>
            <span>{menu.label}</span>
          </button>
        ))}

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 mt-6 rounded-xl bg-red-600 hover:bg-red-700 text-white transition"
        >
          🚪 Logout
        </button>

      </div>

    </div>
  );
}