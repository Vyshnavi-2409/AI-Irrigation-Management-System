import Link from "next/link";
import {
  Sprout,
  ArrowRight,
  CloudSun,
  Droplets,
  Brain,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F2F8EC]">

      {/* ================= NAVBAR ================= */}

      <nav className="sticky top-0 z-50 bg-[#FCFFFB]/90 backdrop-blur-md border-b border-green-100 shadow-sm">

        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          <div className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center shadow-lg">

              <Sprout className="w-7 h-7 text-white"/>

            </div>

            <div>

              <h1 className="text-2xl font-bold text-emerald-700">
                AgriFlow AI
              </h1>

              <p className="text-xs text-slate-500">
                AI-Based Irrigation Management System
              </p>

            </div>

          </div>

          <div className="flex items-center gap-4">

            <Link href="/login">

              <button className="px-5 py-2 rounded-xl border border-green-200 text-emerald-700 font-semibold hover:bg-[#EEF8EF] transition">

                Login

              </button>

            </Link>

            <Link href="/dashboard">

              <button className="px-6 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center gap-2 shadow-lg transition">

                Dashboard

                <ArrowRight size={18}/>

              </button>

            </Link>

          </div>

        </div>

      </nav>

      {/* ================= HERO ================= */}

      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center bg-gradient-to-br from-[#F2F8EC] via-[#F8FCF4] to-[#FFF8EF] rounded-3xl mt-8 p-8">
        {/* LEFT */}

        <div>

          <div className="inline-flex items-center gap-2 bg-green-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">

            <ShieldCheck size={18}/>

            AI Powered Smart Farming

          </div>

          <h1 className="text-6xl font-extrabold leading-tight text-slate-900">

            Smart

            <span className="text-emerald-600">

              {" "}Irrigation

            </span>

            <br/>

            Management

            <br/>

            System

          </h1>

          <p className="mt-8 text-lg leading-9 text-slate-600">

            Transform agriculture with Artificial Intelligence,
            real-time weather forecasting, soil moisture monitoring,
            and intelligent irrigation recommendations that help
            farmers save water and improve crop productivity.

          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <Link href="/dashboard">

              <button className="px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center gap-2 shadow-lg transition">

                Launch Dashboard

                <ArrowRight size={20}/>

              </button>

            </Link>

            <Link href="/login">

              <button className="px-8 py-4 rounded-2xl border border-green-200 bg-[FCFFFB] hover:bg-[#EEF8EF] text-emerald-700 font-semibold transition">

                Sign In

              </button>

            </Link>

          </div>

          <div className="grid grid-cols-3 gap-6 mt-14">

            <div className="bg-[#FCFFFB] rounded-2xl shadow-md p-5 text-center">

              <h2 className="text-3xl font-bold text-emerald-600">
                96%
              </h2>

              <p className="text-slate-500 text-sm mt-2">
                AI Accuracy
              </p>

            </div>

            <div className="bg-[#FCFFFB] rounded-2xl shadow-md p-5 text-center">

              <h2 className="text-3xl font-bold text-blue-600">
                24/7
              </h2>

              <p className="text-slate-500 text-sm mt-2">
                Weather Monitoring
              </p>

            </div>

            <div className="bg-[#FCFFFB] rounded-2xl shadow-md p-5 text-center">

              <h2 className="text-3xl font-bold text-orange-500">
                35%
              </h2>

              <p className="text-slate-500 text-sm mt-2">
                Water Saved
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="bg-[#FCFFFB] rounded-3xl shadow-xl p-10 border border-green-100">

          <h2 className="text-3xl font-bold text-slate-900 mb-8">

            Platform Highlights

          </h2>
          <div className="space-y-5">

  <div className="flex gap-4 bg-[#EEF8EF] rounded-2xl p-5 border border-green-100 hover:shadow-lg transition">

    <CloudSun className="text-yellow-500 w-10 h-10 shrink-0"/>

    <div>

      <h3 className="font-bold text-slate-800 text-lg">
        Live Weather Monitoring
      </h3>

      <p className="text-slate-600 mt-2">
        Get real-time weather information including temperature,
        humidity and weather conditions using OpenWeather API.
      </p>

    </div>

  </div>

  <div className="flex gap-4 bg-[#EEF8FF] rounded-2xl p-5 border border-blue-100 hover:shadow-lg transition">

    <Brain className="text-emerald-600 w-10 h-10 shrink-0"/>

    <div>

      <h3 className="font-bold text-slate-800 text-lg">
        AI Irrigation Recommendation
      </h3>

      <p className="text-slate-600 mt-2">
        Intelligent irrigation recommendations generated using
        weather conditions and soil moisture analysis.
      </p>

    </div>

  </div>

  <div className="flex gap-4 bg-[#ECFAF8] rounded-2xl p-5 border border-cyan-100 hover:shadow-lg transition">

    <Droplets className="text-sky-600 w-10 h-10 shrink-0"/>

    <div>

      <h3 className="font-bold text-slate-800 text-lg">
        Water Resource Monitoring
      </h3>

      <p className="text-slate-600 mt-2">
        Monitor soil moisture and water tank level to ensure
        efficient irrigation and water conservation.
      </p>

    </div>

  </div>

  <div className="flex gap-4 bg-[#F4FBF1] rounded-2xl p-5 border border-emerald-100 hover:shadow-lg transition">

    <BarChart3 className="text-emerald-700 w-10 h-10 shrink-0"/>

    <div>

      <h3 className="font-bold text-slate-800 text-lg">
        Smart Dashboard Analytics
      </h3>

      <p className="text-slate-600 mt-2">
        Visualize farmer statistics, crop information,
        weather updates and AI insights in one dashboard.
      </p>

    </div>

  </div>

</div>

</div>

</section>

{/* ================= FEATURES ================= */}

<section className="py-20 bg-[#FCFFFB]">

<div className="max-w-7xl mx-auto px-6">

<h2 className="text-4xl font-bold text-center text-slate-900 mb-4">

Why Choose AgriFlow AI?

</h2>

<p className="text-center text-slate-600 max-w-2xl mx-auto mb-14">

A modern AI-powered farming platform that combines intelligent
technology with sustainable agriculture.

</p>

<div className="grid md:grid-cols-4 gap-8">

<div className="bg-[#F8FAF5] rounded-3xl p-8 shadow-md hover:shadow-xl transition">

<div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center mb-6">

🌦

</div>

<h3 className="text-xl font-bold text-slate-900">

Weather Forecast

</h3>

<p className="mt-4 text-slate-600">

Real-time weather forecasting helps farmers
make better irrigation decisions.

</p>

</div>

<div className="bg-[#F8FAF5] rounded-3xl p-8 shadow-md hover:shadow-xl transition">

<div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">

🤖

</div>

<h3 className="text-xl font-bold text-slate-900">

AI Recommendation

</h3>

<p className="mt-4 text-slate-600">

Smart irrigation scheduling powered by
Artificial Intelligence.

</p>

</div>

<div className="bg-[#F8FAF5] rounded-3xl p-8 shadow-md hover:shadow-xl transition">

<div className="w-16 h-16 rounded-2xl bg-cyan-100 flex items-center justify-center mb-6">

💧

</div>

<h3 className="text-xl font-bold text-slate-900">

Water Management

</h3>

<p className="mt-4 text-slate-600">

Efficient monitoring of water tank
and soil moisture.

</p>

</div>

<div className="bg-[#F8FAF5] rounded-3xl p-8 shadow-md hover:shadow-xl transition">

<div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center mb-6">

👨‍🌾

</div>

<h3 className="text-xl font-bold text-slate-900">

Farmer Management

</h3>

<p className="mt-4 text-slate-600">

Manage farmer records with a clean
and easy-to-use interface.

</p>

</div>

</div>

</div>

</section>

{/* ================= TECHNOLOGY STACK ================= */}

<section className="py-20 bg-[#F8FAF5]">

<div className="max-w-7xl mx-auto px-6">

<h2 className="text-4xl font-bold text-center text-slate-900 mb-14">

Technology Stack

</h2>

<div className="grid md:grid-cols-4 gap-8">
  <div className="bg-[#FCFFFB] rounded-3xl shadow-md p-8 text-center hover:shadow-xl transition">
  <h3 className="text-4xl mb-4">⚛️</h3>
  <h4 className="text-xl font-bold text-slate-900">Frontend</h4>
  <p className="text-slate-600 mt-3">
    Next.js <br />
    React.js <br />
    Tailwind CSS
  </p>
</div>

<div className="bg-[#FCFFFB] rounded-3xl shadow-md p-8 text-center hover:shadow-xl transition">
  <h3 className="text-4xl mb-4">🖥️</h3>
  <h4 className="text-xl font-bold text-slate-900">Backend</h4>
  <p className="text-slate-600 mt-3">
    Node.js <br />
    Express.js
  </p>
</div>

<div className="bg-[#FCFFFB] rounded-3xl shadow-md p-8 text-center hover:shadow-xl transition">
  <h3 className="text-4xl mb-4">🍃</h3>
  <h4 className="text-xl font-bold text-slate-900">Database</h4>
  <p className="text-slate-600 mt-3">
    MongoDB
  </p>
</div>

<div className="bg-[#FCFFFB] rounded-3xl shadow-md p-8 text-center hover:shadow-xl transition">
  <h3 className="text-4xl mb-4">☁️</h3>
  <h4 className="text-xl font-bold text-slate-900">API</h4>
  <p className="text-slate-600 mt-3">
    OpenWeather API
  </p>
</div>

</div>

</div>

</section>

{/* ================= WORKFLOW ================= */}

<section className="py-20 bg-[#FCFFFB]">

  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-4xl font-bold text-center text-slate-900 mb-14">
      System Workflow
    </h2>

    <div className="grid md:grid-cols-5 gap-6 text-center">

      <div className="bg-[#EEF8EF] rounded-3xl p-8 shadow-md">
        <div className="text-5xl mb-4">👨‍🌾</div>
        <h3 className="font-bold text-lg">Farmer</h3>
      </div>

      <div className="flex items-center justify-center text-4xl text-emerald-600">
        →
      </div>

      <div className="bg-[#EEF8FF] rounded-3xl p-8 shadow-md">
        <div className="text-5xl mb-4">🌦</div>
        <h3 className="font-bold text-lg">Weather API</h3>
      </div>

      <div className="flex items-center justify-center text-4xl text-emerald-600">
        →
      </div>

      <div className="bg-[#F4FBF1] rounded-3xl p-8 shadow-md">
        <div className="text-5xl mb-4">🤖</div>
        <h3 className="font-bold text-lg">AI Recommendation</h3>
      </div>

    </div>

  </div>

</section>

{/* ================= CTA ================= */}

<section className="py-20 bg-gradient-to-r from-[#56B870] via-[#A8D88B] to-[#A8D88B]">

  <div className="max-w-5xl mx-auto text-center px-6">

    <h2 className="text-5xl font-bold">
      Transform Farming with AI
    </h2>

    <p className="mt-6 text-xl text-green-100">
      Experience intelligent irrigation scheduling, weather
      monitoring, and smart farming insights in one platform.
    </p>

    <div className="mt-10 flex justify-center gap-4">

      <Link href="/dashboard">
        <button className="bg-[#FCFFFB] text-emerald-700 font-bold px-8 py-4 rounded-2xl hover:scale-105 transition">
          Launch Dashboard
        </button>
      </Link>

      <Link href="/login">
        <button className="border border-white px-8 py-4 rounded-2xl hover:bg-[#FCFFFB] hover:text-emerald-700 transition">
          Login
        </button>
      </Link>

    </div>

  </div>

</section>

{/* ================= FOOTER ================= */}

<footer className="bg-[#DDEED7] text-slate-700 py-10">

  <div className="max-w-7xl mx-auto px-6 text-center">

    <h2 className="text-3xl font-bold text-emerald-700">
      🌱 AgriFlow AI
    </h2>

    <p className="mt-4 text-slate-400">
      AI-Based Irrigation Management System for Smart Agriculture
    </p>

    <p className="mt-8 text-sm text-slate-500">
      © 2026 AgriFlow AI. All Rights Reserved.
    </p>

  </div>

</footer>

</div>
  );
}