"use client";

import {
  translations,
  Language,
} from "@/app/lib/translations";


interface DashboardHomeProps {

  user: any;

  weather: any;

  soilMoisture: number;

  waterTank: number;

  recommendation: string;

  language?: Language;

}


export default function DashboardHome({

  user,

  weather,

  soilMoisture,

  waterTank,

  recommendation,

  language = "en",

}: DashboardHomeProps) {


  const t =
    translations[language];


  return (

    <div className="space-y-6">


      {/* ======================================================
          WELCOME + WEATHER
          ====================================================== */}

      <div className="grid md:grid-cols-2 gap-6">


        {/* ================= WELCOME ================= */}

        <div
          className="
            bg-gradient-to-r
            from-green-600
            to-emerald-500
            rounded-2xl
            p-8
            text-white
            shadow-lg
          "
        >

          <h2 className="text-3xl font-bold">

            🌱 {t.welcome},{" "}
            {user?.name || "Farmer"}

          </h2>


          <p className="mt-4 text-lg">

            {t.smartIrrigation}

          </p>


          <p className="mt-2 text-green-50">

            {t.fieldStatusDescription}

          </p>

        </div>


        {/* ================= WEATHER ================= */}

        <div
          className="
            bg-white
            rounded-2xl
            shadow-lg
            p-6
          "
        >

          <h2 className="text-2xl font-bold mb-4">

            ☁️ {t.weather}

          </h2>


          <div className="space-y-3">


            <p>

              🌡 {t.temperature} :

              <span className="font-bold">

                {" "}

                {weather.temp
                  ? Number(
                      weather.temp
                    ).toFixed(1)
                  : "--"}
                °C

              </span>

            </p>


            <p>

              💧 {t.humidity} :

              <span className="font-bold">

                {" "}

                {weather.humidity || "--"}%

              </span>

            </p>


            <p>

              🌦 {t.condition} :

              <span className="font-bold">

                {" "}

                {weather.condition || "--"}

              </span>

            </p>


          </div>

        </div>

      </div>


      {/* ======================================================
          SOIL + WATER TANK
          ====================================================== */}

      <div className="grid md:grid-cols-2 gap-6">


        {/* ================= SOIL ================= */}

        <div
          className="
            bg-white
            rounded-2xl
            shadow-lg
            p-6
          "
        >

          <h2 className="text-xl font-bold">

            🌱 {t.soilMoisture}

          </h2>


          <h1
            className="
              text-5xl
              font-bold
              text-green-600
              mt-4
            "
          >

            {soilMoisture}%

          </h1>

        </div>


        {/* ================= WATER TANK ================= */}

        <div
          className="
            bg-white
            rounded-2xl
            shadow-lg
            p-6
          "
        >

          <h2 className="text-xl font-bold">

            💧 {t.waterTank}

          </h2>


          <h1
            className="
              text-5xl
              font-bold
              text-blue-600
              mt-4
            "
          >

            {waterTank}%

          </h1>

        </div>

      </div>


      {/* ======================================================
          AI RECOMMENDATION
          ====================================================== */}

      <div
        className="
          bg-white
          rounded-2xl
          shadow-lg
          p-6
        "
      >

        <h2
          className="
            text-2xl
            font-bold
            text-green-700
            mb-4
          "
        >

          🤖 {t.aiRecommendation}

        </h2>


        <div
          className="
            bg-green-50
            border
            border-green-300
            rounded-xl
            p-5
          "
        >

          <p
            className="
              text-lg
              font-semibold
              text-green-700
            "
          >

            {recommendation}

          </p>

        </div>

      </div>


    </div>

  );

}