"use client";

import {
  translations,
  Language,
} from "@/app/lib/translations";


interface WeatherProps {
  weather: {
    temp: string;
    humidity: string;
    condition: string;
  };

  language?: Language;
}


export default function Weather({
  weather,
  language = "en",
}: WeatherProps) {

  const t =
    translations[language];


  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      {/* ======================================================
          HEADER
          ====================================================== */}

      <h2 className="text-2xl font-bold text-green-700 mb-6">
        ☁️ {t.weatherInformation}
      </h2>


      {/* ======================================================
          WEATHER CARDS
          ====================================================== */}

      <div className="grid md:grid-cols-3 gap-5">

        {/* TEMPERATURE */}

        <div
          className="
            bg-green-50
            rounded-xl
            p-5
            text-center
          "
        >

          <h3 className="text-gray-500">
            🌡 {t.temperature}
          </h3>


          <p
            className="
              text-4xl
              font-bold
              text-green-700
              mt-2
            "
          >

            {weather.temp
              ? Number(weather.temp).toFixed(1)
              : "--"}
            °C

          </p>

        </div>


        {/* HUMIDITY */}

        <div
          className="
            bg-blue-50
            rounded-xl
            p-5
            text-center
          "
        >

          <h3 className="text-gray-500">
            💧 {t.humidity}
          </h3>


          <p
            className="
              text-4xl
              font-bold
              text-blue-700
              mt-2
            "
          >

            {weather.humidity || "--"}%

          </p>

        </div>


        {/* CONDITION */}

        <div
          className="
            bg-yellow-50
            rounded-xl
            p-5
            text-center
          "
        >

          <h3 className="text-gray-500">
            ☀️ {t.condition}
          </h3>


          <p
            className="
              text-3xl
              font-bold
              text-orange-600
              mt-2
            "
          >

            {weather.condition || "--"}

          </p>

        </div>

      </div>


      {/* ======================================================
          WEATHER SUMMARY
          ====================================================== */}

      <div
        className="
          mt-8
          bg-green-100
          border-l-4
          border-green-600
          rounded-xl
          p-5
        "
      >

        <h3
          className="
            font-bold
            text-green-700
            mb-2
          "
        >

          🌱 {t.weatherSummary}

        </h3>


        <p
          className="
            text-gray-700
            leading-7
          "
        >

          {t.currentTemperature}{" "}

          <strong>
            {weather.temp
              ? Number(weather.temp).toFixed(1)
              : "--"}°C
          </strong>{" "}

          {t.withHumidity}{" "}

          <strong>
            {weather.humidity || "--"}%
          </strong>{" "}

          {t.weatherCondition}{" "}

          <strong>
            {weather.condition || "--"}
          </strong>.

          {" "}

          {t.weatherAI}

        </p>

      </div>

    </div>
  );
}