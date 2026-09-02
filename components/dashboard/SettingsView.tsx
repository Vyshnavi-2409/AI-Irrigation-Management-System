"use client";

import React, { useState } from "react";

import {
  Settings,
  Sliders,
  Moon,
  Sun,
  Bell,
  Save,
  CheckCircle2,
  Droplets,
  Bot,
  Radio,
} from "lucide-react";

import {
  translations,
  Language,
} from "@/app/lib/translations";


interface SettingsViewProps {
  darkMode: boolean;
  setDarkMode: (
    val: boolean | ((prev: boolean) => boolean)
  ) => void;
  language?: Language;
}


export const SettingsView: React.FC<
  SettingsViewProps
> = ({
  darkMode,
  setDarkMode,
  language = "en",
}) => {

  const t =
    translations[language];


  const [
    moistureThreshold,
    setMoistureThreshold,
  ] = useState<number>(30);


  const [
    autoApplyAI,
    setAutoApplyAI,
  ] = useState<boolean>(true);


  const [
    iotSyncInterval,
    setIotSyncInterval,
  ] = useState<number>(5);


  const [
    savedSuccess,
    setSavedSuccess,
  ] = useState<boolean>(false);


  // ==========================================================
  // SAVE SETTINGS
  // ==========================================================

  const handleSave = (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    setSavedSuccess(true);

    setTimeout(() => {
      setSavedSuccess(false);
    }, 3000);

  };


  return (

    <div
      className="
        min-h-full
        bg-gradient-to-br
        from-green-50
        via-white
        to-emerald-50
        p-4
        md:p-6
      "
    >

      {/* ======================================================
          HEADER
          ====================================================== */}

      <div className="max-w-5xl mx-auto mb-7">

        <div
          className="
            bg-gradient-to-r
            from-green-700
            via-emerald-600
            to-green-500
            rounded-3xl
            p-6
            md:p-8
            shadow-xl
            text-white
          "
        >

          <div
            className="
              flex
              flex-col
              md:flex-row
              md:items-center
              md:justify-between
              gap-5
            "
          >

            <div className="flex items-center gap-4">

              <div
                className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-white/20
                  backdrop-blur-sm
                  flex
                  items-center
                  justify-center
                  shadow-lg
                "
              >

                <Settings size={28} />

              </div>


              <div>

                <h1
                  className="
                    text-2xl
                    md:text-3xl
                    font-extrabold
                  "
                >
                  {t.settingsTitle}
                </h1>


                <p
                  className="
                    text-green-100
                    mt-1
                    text-sm
                    md:text-base
                  "
                >
                  {t.settingsDescription}
                </p>

              </div>

            </div>


            {savedSuccess && (

              <div
                className="
                  bg-white
                  text-green-700
                  px-4
                  py-2.5
                  rounded-xl
                  font-bold
                  text-sm
                  flex
                  items-center
                  gap-2
                  shadow-lg
                "
              >

                <CheckCircle2 size={18} />

                {t.settingsSaved}

              </div>

            )}

          </div>

        </div>

      </div>


      <form
        onSubmit={handleSave}
        className="
          max-w-5xl
          mx-auto
          space-y-6
        "
      >

        {/* ====================================================
            APPEARANCE
            ==================================================== */}

        <div
          className="
            bg-white
            rounded-3xl
            shadow-lg
            border
            border-green-100
            overflow-hidden
          "
        >

          <div
            className="
              px-6
              py-5
              bg-gradient-to-r
              from-green-50
              to-emerald-50
              border-b
              border-green-100
            "
          >

            <div className="flex items-center gap-3">

              <div
                className="
                  w-11
                  h-11
                  rounded-xl
                  bg-green-600
                  text-white
                  flex
                  items-center
                  justify-center
                  shadow-md
                "
              >

                {darkMode ? (
                  <Moon size={21} />
                ) : (
                  <Sun size={21} />
                )}

              </div>


              <div>

                <h2
                  className="
                    text-lg
                    font-extrabold
                    text-green-800
                  "
                >
                  {t.appearance}
                </h2>


                <p
                  className="
                    text-sm
                    text-gray-500
                  "
                >
                  {t.appearanceDescription}
                </p>

              </div>

            </div>

          </div>


          <div className="p-6">

            <div
              className="
                flex
                flex-col
                md:flex-row
                md:items-center
                md:justify-between
                gap-5
                bg-gradient-to-r
                from-green-50
                to-emerald-50
                border
                border-green-100
                rounded-2xl
                p-5
              "
            >

              <div className="flex items-center gap-4">

                <div
                  className="
                    w-11
                    h-11
                    rounded-xl
                    bg-white
                    text-green-600
                    flex
                    items-center
                    justify-center
                    shadow-sm
                  "
                >

                  {darkMode ? (
                    <Moon size={21} />
                  ) : (
                    <Sun size={21} />
                  )}

                </div>


                <div>

                  <p className="font-bold text-gray-800">
                    {t.darkLightMode}
                  </p>


                  <p className="text-sm text-gray-500 mt-1">

                    {t.currentMode}{" "}

                    <span className="font-semibold text-green-700">

                      {darkMode
                        ? t.darkTheme
                        : t.lightNatureTheme}

                    </span>

                  </p>

                </div>

              </div>


              <button
                type="button"
                onClick={() =>
                  setDarkMode(
                    (prev) => !prev
                  )
                }
                className="
                  px-5
                  py-3
                  rounded-xl
                  bg-green-600
                  hover:bg-green-700
                  text-white
                  font-bold
                  shadow-md
                  hover:shadow-lg
                  transition
                  flex
                  items-center
                  justify-center
                  gap-2
                "
              >

                {darkMode ? (
                  <Sun size={17} />
                ) : (
                  <Moon size={17} />
                )}


                {darkMode
                  ? t.switchToLight
                  : t.switchToDark}

              </button>

            </div>

          </div>

        </div>


        {/* ====================================================
            IRRIGATION AUTOMATION
            ==================================================== */}

        <div
          className="
            bg-white
            rounded-3xl
            shadow-lg
            border
            border-green-100
            overflow-hidden
          "
        >

          <div
            className="
              px-6
              py-5
              bg-gradient-to-r
              from-green-50
              to-emerald-50
              border-b
              border-green-100
            "
          >

            <div className="flex items-center gap-3">

              <div
                className="
                  w-11
                  h-11
                  rounded-xl
                  bg-green-600
                  text-white
                  flex
                  items-center
                  justify-center
                  shadow-md
                "
              >

                <Sliders size={21} />

              </div>


              <div>

                <h2
                  className="
                    text-lg
                    font-extrabold
                    text-green-800
                  "
                >
                  {t.irrigationAutomation}
                </h2>


                <p className="text-sm text-gray-500">

                  {t.irrigationAutomationDescription}

                </p>

              </div>

            </div>

          </div>


          <div className="p-6 space-y-6">

            {/* ==================================================
                MOISTURE THRESHOLD
                ================================================== */}

            <div
              className="
                bg-green-50/70
                border
                border-green-100
                rounded-2xl
                p-5
              "
            >

              <div
                className="
                  flex
                  justify-between
                  items-center
                  mb-4
                "
              >

                <div className="flex items-center gap-3">

                  <div
                    className="
                      w-10
                      h-10
                      rounded-xl
                      bg-green-600
                      text-white
                      flex
                      items-center
                      justify-center
                    "
                  >

                    <Droplets size={19} />

                  </div>


                  <div>

                    <p className="font-bold text-gray-800">

                      {t.moistureThreshold}

                    </p>


                    <p className="text-xs text-gray-500 mt-1">

                      {t.moistureThresholdDescription}

                    </p>

                  </div>

                </div>


                <span
                  className="
                    text-xl
                    font-extrabold
                    text-green-700
                  "
                >

                  {moistureThreshold}%

                </span>

              </div>


              <input
                type="range"
                min="15"
                max="50"
                value={moistureThreshold}
                onChange={(e) =>
                  setMoistureThreshold(
                    parseInt(
                      e.target.value
                    )
                  )
                }
                className="
                  w-full
                  accent-green-600
                  cursor-pointer
                "
              />


              <div
                className="
                  flex
                  justify-between
                  text-xs
                  text-gray-400
                  mt-2
                "
              >

                <span>15%</span>

                <span>
                  {t.recommended}: 30%
                </span>

                <span>50%</span>

              </div>

            </div>


            {/* ==================================================
                AI AUTONOMOUS IRRIGATION
                ================================================== */}

            <div
              className="
                flex
                flex-col
                md:flex-row
                md:items-center
                md:justify-between
                gap-5
                bg-gradient-to-r
                from-emerald-50
                to-green-50
                border
                border-emerald-100
                rounded-2xl
                p-5
              "
            >

              <div className="flex items-center gap-3">

                <div
                  className="
                    w-10
                    h-10
                    rounded-xl
                    bg-emerald-600
                    text-white
                    flex
                    items-center
                    justify-center
                  "
                >

                  <Bot size={20} />

                </div>


                <div>

                  <p className="font-bold text-gray-800">

                    {t.aiAutonomousIrrigation}

                  </p>


                  <p className="text-xs text-gray-500 mt-1">

                    {t.aiAutonomousDescription}

                  </p>

                </div>

              </div>


              <label
                className="
                  relative
                  inline-flex
                  items-center
                  cursor-pointer
                "
              >

                <input
                  type="checkbox"
                  checked={autoApplyAI}
                  onChange={(e) =>
                    setAutoApplyAI(
                      e.target.checked
                    )
                  }
                  className="sr-only peer"
                />


                <div
                  className="
                    w-12
                    h-7
                    bg-gray-300
                    rounded-full
                    peer
                    peer-checked:bg-green-600
                    transition
                  "
                />


                <div
                  className="
                    absolute
                    left-1
                    top-1
                    w-5
                    h-5
                    bg-white
                    rounded-full
                    shadow
                    transition
                    peer-checked:translate-x-5
                  "
                />

              </label>

            </div>


            {/* ==================================================
                IOT FREQUENCY
                ================================================== */}

            <div
              className="
                bg-green-50/70
                border
                border-green-100
                rounded-2xl
                p-5
              "
            >

              <div
                className="
                  flex
                  items-center
                  gap-3
                  mb-4
                "
              >

                <div
                  className="
                    w-10
                    h-10
                    rounded-xl
                    bg-green-600
                    text-white
                    flex
                    items-center
                    justify-center
                  "
                >

                  <Radio size={19} />

                </div>


                <div>

                  <p className="font-bold text-gray-800">

                    {t.iotFrequency}

                  </p>


                  <p className="text-xs text-gray-500 mt-1">

                    {t.iotFrequencyDescription}

                  </p>

                </div>

              </div>


              <select
                value={iotSyncInterval}
                onChange={(e) =>
                  setIotSyncInterval(
                    parseInt(
                      e.target.value
                    )
                  )
                }
                className="
                  w-full
                  px-4
                  py-3
                  rounded-xl
                  bg-white
                  border-2
                  border-green-100
                  focus:border-green-500
                  focus:ring-2
                  focus:ring-green-100
                  outline-none
                  text-gray-800
                  font-semibold
                "
              >

                <option value={1}>
                  {language === "en"
                    ? "Every 1 Minute"
                    : language === "te"
                    ? "ప్రతి 1 నిమిషం"
                    : "हर 1 मिनट"}{" "}
                  — {t.realtime}
                </option>


                <option value={5}>
                  {language === "en"
                    ? "Every 5 Minutes"
                    : language === "te"
                    ? "ప్రతి 5 నిమిషాలు"
                    : "हर 5 मिनट"}{" "}
                  — {t.recommended}
                </option>


                <option value={15}>
                  {language === "en"
                    ? "Every 15 Minutes"
                    : language === "te"
                    ? "ప్రతి 15 నిమిషాలు"
                    : "हर 15 मिनट"}
                </option>


                <option value={60}>
                  {language === "en"
                    ? "Every 1 Hour"
                    : language === "te"
                    ? "ప్రతి 1 గంట"
                    : "हर 1 घंटा"}
                </option>

              </select>

            </div>

          </div>

        </div>


        {/* ====================================================
            NOTIFICATIONS
            ==================================================== */}

        <div
          className="
            bg-white
            rounded-3xl
            shadow-lg
            border
            border-green-100
            overflow-hidden
          "
        >

          <div
            className="
              px-6
              py-5
              bg-gradient-to-r
              from-green-50
              to-emerald-50
              border-b
              border-green-100
            "
          >

            <div className="flex items-center gap-3">

              <div
                className="
                  w-11
                  h-11
                  rounded-xl
                  bg-green-600
                  text-white
                  flex
                  items-center
                  justify-center
                  shadow-md
                "
              >

                <Bell size={21} />

              </div>


              <div>

                <h2
                  className="
                    text-lg
                    font-extrabold
                    text-green-800
                  "
                >

                  {t.notifications}

                </h2>


                <p className="text-sm text-gray-500">

                  {t.notificationDescription}

                </p>

              </div>

            </div>

          </div>


          <div className="p-6">

            <div
              className="
                grid
                md:grid-cols-3
                gap-4
              "
            >

              <div
                className="
                  p-4
                  rounded-2xl
                  bg-green-50
                  border
                  border-green-100
                  text-center
                "
              >

                <p className="font-bold text-gray-800">

                  💧{" "}
                  {language === "en"
                    ? "Irrigation Alerts"
                    : language === "te"
                    ? "నీటిపారుదల అలర్ట్‌లు"
                    : "सिंचाई अलर्ट"}

                </p>


                <p
                  className="
                    text-xs
                    text-green-600
                    font-semibold
                    mt-2
                  "
                >

                  Enabled

                </p>

              </div>


              <div
                className="
                  p-4
                  rounded-2xl
                  bg-emerald-50
                  border
                  border-emerald-100
                  text-center
                "
              >

                <p className="font-bold text-gray-800">

                  🌦️{" "}
                  {language === "en"
                    ? "Weather Alerts"
                    : language === "te"
                    ? "వాతావరణ అలర్ట్‌లు"
                    : "मौसम अलर्ट"}

                </p>


                <p
                  className="
                    text-xs
                    text-emerald-600
                    font-semibold
                    mt-2
                  "
                >

                  Enabled

                </p>

              </div>


              <div
                className="
                  p-4
                  rounded-2xl
                  bg-lime-50
                  border
                  border-lime-100
                  text-center
                "
              >

                <p className="font-bold text-gray-800">

                  🤖{" "}
                  {t.aiRecommendation}

                </p>


                <p
                  className="
                    text-xs
                    text-green-600
                    font-semibold
                    mt-2
                  "
                >

                  Enabled

                </p>

              </div>

            </div>

          </div>

        </div>


        {/* ====================================================
            SAVE BUTTON
            ==================================================== */}

        <div className="flex justify-end pb-6">

          <button
            type="submit"
            className="
              px-7
              py-3.5
              rounded-2xl
              bg-gradient-to-r
              from-green-600
              via-emerald-600
              to-green-500
              hover:from-green-700
              hover:via-emerald-700
              hover:to-green-600
              text-white
              font-extrabold
              shadow-lg
              hover:shadow-xl
              transition
              flex
              items-center
              gap-2
            "
          >

            <Save size={18} />

            {t.saveSettings}

          </button>

        </div>

      </form>

    </div>

  );
};