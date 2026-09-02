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
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F2F8EC]">

      {/* ================= NAVBAR ================= */}

      <nav className="sticky top-0 z-50 w-full bg-[#FCFFFB]/95 backdrop-blur-md border-b border-green-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

            {/* LOGO + NAME */}
            <div className="flex items-center gap-3 min-w-0">

              <div className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl bg-emerald-600 flex items-center justify-center shadow-lg">
                <Sprout className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>

              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-bold text-emerald-700">
                  AgriFlow AI
                </h1>

                <p className="text-[10px] sm:text-xs text-slate-500 leading-tight">
                  AI-Based Irrigation Management System
                </p>
              </div>

            </div>

            {/* NAV BUTTONS */}
            <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto">

              <Link href="/login" className="flex-1 sm:flex-none">
                <button className="w-full sm:w-auto px-4 sm:px-5 py-2 rounded-xl border border-green-200 text-emerald-700 font-semibold text-sm sm:text-base hover:bg-[#EEF8EF] transition">
                  Login
                </button>
              </Link>

              <Link href="/dashboard" className="flex-1 sm:flex-none">
                <button className="w-full sm:w-auto px-4 sm:px-6 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition">
                  Dashboard
                  <ArrowRight size={17} />
                </button>
              </Link>

            </div>

          </div>

        </div>
      </nav>


      {/* ================= HERO ================= */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-14 lg:py-20">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center bg-gradient-to-br from-[#F2F8EC] via-[#F8FCF4] to-[#FFF8EF] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10">

          {/* LEFT */}

          <div className="min-w-0">

            <div className="inline-flex items-center gap-2 bg-green-100 text-emerald-700 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold mb-5 sm:mb-6">

              <ShieldCheck size={16} className="sm:w-[18px] sm:h-[18px]" />

              AI Powered Smart Farming

            </div>


            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-slate-900">

              Smart{" "}

              <span className="text-emerald-600">
                Irrigation
              </span>

              <br />

              Management

              <br />

              System

            </h1>


            <p className="mt-6 sm:mt-8 text-base sm:text-lg leading-7 sm:leading-9 text-slate-600 max-w-2xl">

              Transform agriculture with Artificial Intelligence,
              real-time weather forecasting, soil moisture monitoring,
              and intelligent irrigation recommendations that help
              fields save water and improve crop productivity.

            </p>


            {/* BUTTONS */}

            <div className="mt-7 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">

              <Link href="/dashboard" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center justify-center gap-2 shadow-lg transition">

                  Launch Dashboard

                  <ArrowRight size={20} />

                </button>
              </Link>


              <Link href="/login" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl border border-green-200 bg-[#FCFFFB] hover:bg-[#EEF8EF] text-emerald-700 font-semibold transition">

                  Sign In

                </button>
              </Link>

            </div>


            {/* STATISTICS */}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 mt-8 sm:mt-14">

              <div className="bg-[#FCFFFB] rounded-2xl shadow-md p-4 sm:p-5 text-center">

                <h2 className="text-2xl sm:text-3xl font-bold text-emerald-600">
                  96%
                </h2>

                <p className="text-slate-500 text-xs sm:text-sm mt-2">
                  AI Accuracy
                </p>

              </div>


              <div className="bg-[#FCFFFB] rounded-2xl shadow-md p-4 sm:p-5 text-center">

                <h2 className="text-2xl sm:text-3xl font-bold text-blue-600">
                  24/7
                </h2>

                <p className="text-slate-500 text-xs sm:text-sm mt-2">
                  Weather Monitoring
                </p>

              </div>


              <div className="bg-[#FCFFFB] rounded-2xl shadow-md p-4 sm:p-5 text-center">

                <h2 className="text-2xl sm:text-3xl font-bold text-orange-500">
                  35%
                </h2>

                <p className="text-slate-500 text-xs sm:text-sm mt-2">
                  Water Saved
                </p>

              </div>

            </div>

          </div>


          {/* RIGHT - PLATFORM HIGHLIGHTS */}

          <div className="bg-[#FCFFFB] rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-8 lg:p-10 border border-green-100 min-w-0">

            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6 sm:mb-8">
              Platform Highlights
            </h2>


            <div className="space-y-4 sm:space-y-5">

              {/* WEATHER */}

              <div className="flex items-start gap-3 sm:gap-4 bg-[#EEF8EF] rounded-2xl p-4 sm:p-5 border border-green-100 hover:shadow-lg transition">

                <CloudSun className="text-yellow-500 w-8 h-8 sm:w-10 sm:h-10 shrink-0" />

                <div className="min-w-0">

                  <h3 className="font-bold text-slate-800 text-base sm:text-lg">
                    Live Weather Monitoring
                  </h3>

                  <p className="text-slate-600 mt-2 text-sm sm:text-base leading-6">
                    Get real-time weather information including
                    temperature, humidity and weather conditions
                    using OpenWeather API.
                  </p>

                </div>

              </div>


              {/* AI */}

              <div className="flex items-start gap-3 sm:gap-4 bg-[#EEF8FF] rounded-2xl p-4 sm:p-5 border border-blue-100 hover:shadow-lg transition">

                <Brain className="text-emerald-600 w-8 h-8 sm:w-10 sm:h-10 shrink-0" />

                <div className="min-w-0">

                  <h3 className="font-bold text-slate-800 text-base sm:text-lg">
                    AI Irrigation Recommendation
                  </h3>

                  <p className="text-slate-600 mt-2 text-sm sm:text-base leading-6">
                    Intelligent irrigation recommendations
                    generated using weather conditions and soil
                    moisture analysis.
                  </p>

                </div>

              </div>


              {/* WATER */}

              <div className="flex items-start gap-3 sm:gap-4 bg-[#ECFAF8] rounded-2xl p-4 sm:p-5 border border-cyan-100 hover:shadow-lg transition">

                <Droplets className="text-sky-600 w-8 h-8 sm:w-10 sm:h-10 shrink-0" />

                <div className="min-w-0">

                  <h3 className="font-bold text-slate-800 text-base sm:text-lg">
                    Water Resource Monitoring
                  </h3>

                  <p className="text-slate-600 mt-2 text-sm sm:text-base leading-6">
                    Monitor soil moisture and water tank level
                    to ensure efficient irrigation and water
                    conservation.
                  </p>

                </div>

              </div>


              {/* ANALYTICS */}

              <div className="flex items-start gap-3 sm:gap-4 bg-[#F4FBF1] rounded-2xl p-4 sm:p-5 border border-emerald-100 hover:shadow-lg transition">

                <BarChart3 className="text-emerald-700 w-8 h-8 sm:w-10 sm:h-10 shrink-0" />

                <div className="min-w-0">

                  <h3 className="font-bold text-slate-800 text-base sm:text-lg">
                    Smart Dashboard Analytics
                  </h3>

                  <p className="text-slate-600 mt-2 text-sm sm:text-base leading-6">
                    Visualize farmer statistics, crop information,
                    weather updates and AI insights in one dashboard.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= FEATURES ================= */}

      <section className="py-12 sm:py-20 bg-[#FCFFFB]">

        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <h2 className="text-3xl sm:text-4xl font-bold text-center text-slate-900 mb-4">
            Why Choose AgriFlow AI?
          </h2>

          <p className="text-center text-slate-600 max-w-2xl mx-auto mb-10 sm:mb-14 text-sm sm:text-base">
            A modern AI-powered farming platform that combines
            intelligent technology with sustainable agriculture.
          </p>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">

            <FeatureCard
              emoji="🌦"
              title="Weather Forecast"
              description="Real-time weather forecasting helps fields make better irrigation decisions."
              bg="bg-emerald-100"
            />

            <FeatureCard
              emoji="🤖"
              title="AI Recommendation"
              description="Smart irrigation scheduling powered by Artificial Intelligence."
              bg="bg-blue-100"
            />

            <FeatureCard
              emoji="💧"
              title="Water Management"
              description="Efficient monitoring of water tank and soil moisture."
              bg="bg-cyan-100"
            />

            <FeatureCard
              emoji="👨‍🌾"
              title="Farmer Management"
              description="Manage farmer records with a clean and easy-to-use interface."
              bg="bg-green-100"
            />

          </div>

        </div>

      </section>


      {/* ================= TECHNOLOGY STACK ================= */}

      <section className="py-12 sm:py-20 bg-[#F8FAF5]">

        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <h2 className="text-3xl sm:text-4xl font-bold text-center text-slate-900 mb-10 sm:mb-14">
            Technology Stack
          </h2>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">

            <TechCard
              emoji="⚛️"
              title="Frontend"
              content={
                <>
                  Next.js <br />
                  React.js <br />
                  Tailwind CSS
                </>
              }
            />

            <TechCard
              emoji="🖥️"
              title="Backend"
              content={
                <>
                  Node.js <br />
                  Express.js
                </>
              }
            />

            <TechCard
              emoji="🍃"
              title="Database"
              content={<>MongoDB</>}
            />

            <TechCard
              emoji="☁️"
              title="API"
              content={<>OpenWeather API</>}
            />

          </div>

        </div>

      </section>
      {/* ================= WORKFLOW ================= */}

      <section className="py-12 sm:py-20 bg-[#FCFFFB]">

        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <h2 className="text-3xl sm:text-4xl font-bold text-center text-slate-900 mb-10 sm:mb-14">
            System Workflow
          </h2>


          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 sm:gap-6 text-center">

            <div className="bg-[#EEF8EF] rounded-3xl p-6 sm:p-8 shadow-md">
              <div className="text-5xl mb-4">👨‍🌾</div>
              <h3 className="font-bold text-lg">Farmer</h3>
            </div>

            <div className="flex items-center justify-center text-3xl sm:text-4xl text-emerald-600 rotate-90 md:rotate-0">
              →
            </div>

            <div className="bg-[#EEF8FF] rounded-3xl p-6 sm:p-8 shadow-md">
              <div className="text-5xl mb-4">🌦</div>
              <h3 className="font-bold text-lg">Weather API</h3>
            </div>

            <div className="flex items-center justify-center text-3xl sm:text-4xl text-emerald-600 rotate-90 md:rotate-0">
              →
            </div>

            <div className="bg-[#F4FBF1] rounded-3xl p-6 sm:p-8 shadow-md">
              <div className="text-5xl mb-4">🤖</div>
              <h3 className="font-bold text-lg">AI Recommendation</h3>
            </div>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}

      <section className="py-14 sm:py-20 bg-gradient-to-r from-[#56B870] via-[#A8D88B] to-[#A8D88B]">

        <div className="max-w-5xl mx-auto text-center px-4 sm:px-6">

          <h2 className="text-3xl sm:text-5xl font-bold">
            Transform Farming with AI
          </h2>

          <p className="mt-5 sm:mt-6 text-base sm:text-xl text-green-100">
            Experience intelligent irrigation scheduling, weather
            monitoring, and smart farming insights in one platform.
          </p>


          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">

            <Link href="/dashboard" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto bg-[#FCFFFB] text-emerald-700 font-bold px-8 py-4 rounded-2xl hover:scale-105 transition">
                Launch Dashboard
              </button>
            </Link>

            <Link href="/login" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto border border-white px-8 py-4 rounded-2xl hover:bg-[#FCFFFB] hover:text-emerald-700 transition">
                Login
              </button>
            </Link>

          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="bg-[#DDEED7] text-slate-700 py-10">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">

          <h2 className="text-2xl sm:text-3xl font-bold text-emerald-700">
            🌱 AgriFlow AI
          </h2>

          <p className="mt-4 text-slate-500 text-sm sm:text-base">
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


/* ================= FEATURE CARD ================= */

function FeatureCard({
  emoji,
  title,
  description,
  bg,
}: {
  emoji: string;
  title: string;
  description: string;
  bg: string;
}) {
  return (
    <div className="bg-[#F8FAF5] rounded-3xl p-6 sm:p-8 shadow-md hover:shadow-xl transition">

      <div
        className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ${bg} flex items-center justify-center mb-5 sm:mb-6 text-3xl`}
      >
        {emoji}
      </div>

      <h3 className="text-lg sm:text-xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 leading-6">
        {description}
      </p>

    </div>
  );
}


/* ================= TECHNOLOGY CARD ================= */

function TechCard({
  emoji,
  title,
  content,
}: {
  emoji: string;
  title: string;
  content: React.ReactNode;
}) {
  return (
    <div className="bg-[#FCFFFB] rounded-3xl shadow-md p-6 sm:p-8 text-center hover:shadow-xl transition">

      <h3 className="text-4xl mb-4">
        {emoji}
      </h3>

      <h4 className="text-lg sm:text-xl font-bold text-slate-900">
        {title}
      </h4>

      <p className="text-sm sm:text-base text-slate-600 mt-3 leading-6">
        {content}
      </p>

    </div>
  );
}