"use client";

interface HeaderProps {
  user: any;
}

export default function Header({ user }: HeaderProps) {
  return (
    <div className="bg-white shadow rounded-xl p-5 flex justify-between items-center">

      <div>
        <h1 className="text-3xl font-bold text-green-700">
          Welcome, {user?.name || "Farmer"} 🌱
        </h1>

        <p className="text-gray-500 mt-1">
          AI Powered Irrigation Management System
        </p>
      </div>

      <div className="text-right">
        <h3 className="font-semibold text-lg">
          {user?.village}
        </h3>

        <p className="text-gray-500">
          {user?.district}, {user?.state}
        </p>
      </div>

    </div>
  );
}