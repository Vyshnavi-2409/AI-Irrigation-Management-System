"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "../lib/api";

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    village: "",
    district: "",
    state: "",
    password: "",
    confirmPassword: "",

  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await api.post("/auth/register", {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        village: formData.village,
        district: formData.district,
        state: formData.state,
        password: formData.password,

      });

      if (response.data.success) {
        alert("Registration Successful 🎉");
        router.push("/login");
      }
    } catch (error: any) {
  console.log("REGISTRATION ERROR:", error);
  console.log("RESPONSE:", error.response?.data);
  console.log("STATUS:", error.response?.status);

  alert(
    error.response?.data?.message ||
    `Registration Failed (${error.response?.status || "No response"})`
  );
}
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-green-50 to-emerald-100 flex items-center justify-center px-6 py-10">
  <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">

    {/* Left Section */}
    <div className="bg-gradient-to-br from-orange-300 via-green-500 to-emerald-700 text-white p-10 flex flex-col justify-center">

      <h1 className="text-4xl font-bold mb-5">
        Create Your Account 🌱
      </h1>

      <p className="text-lg leading-8 text-green-50">
        Register to access AI-powered irrigation management,
        smart crop monitoring, weather forecasting,
        and water scheduling.
      </p>

      <div className="mt-8 space-y-4">
        <div>👨‍🌾 Create Your Farmer Account</div>
        <div>📍 Store Your Farm Location</div>
        <div>☁️ Get Real-Time Weather Updates</div>
        <div>🤖 Receive AI Irrigation Recommendations</div>
      </div>

    </div>

    {/* Right Section */}

    <div className="p-10">

      <h2 className="text-3xl font-bold text-center text-gray-800">
        Register
      </h2>

      <p className="text-center text-gray-500 mt-2 mb-8">
        Create your account to get started
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-xl"
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-xl"
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-xl"
        />

        <input
          type="text"
          name="village"
          placeholder="Village"
          value={formData.village}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-xl"
        />

        <input
          type="text"
          name="district"
          placeholder="District"
          value={formData.district}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-xl"
        />

        <input
          type="text"
          name="state"
          placeholder="State"
          value={formData.state}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-xl"
        />


        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-xl"
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-xl"
        />

        <button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold transition"
        >
          Create Account
        </button>

      </form>

      <p className="text-center mt-6 text-gray-600">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-emerald-600 font-semibold"
        >
          Login
        </Link>
      </p>

    </div>

  </div>
</div>
);
}