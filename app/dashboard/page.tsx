"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../lib/api";

import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import DashboardHome from "@/components/dashboard/DashboardHome";
import MyProfile from "@/components/dashboard/MyProfile";
import MyFields from "@/components/dashboard/MyFields";
import Weather from "@/components/dashboard/Weather";
import Notifications from "@/components/dashboard/Notifications";
import { SettingsView } from "@/components/dashboard/SettingsView";
import { showBrowserNotification } from "@/app/lib/notifications";
import IrrigationHistory from "@/components/dashboard/IrrigationHistory";
import IrrigationScheduleView from "@/components/dashboard/IrrigationScheduleView";
import { Language } from "@/app/lib/translations";


// ============================================================
// NOTIFICATION INTERFACE
// ============================================================

interface Notification {
  id: string;
  icon: string;
  title: string;
  message: string;
  time: string;
  type: string;
  farmId?: string;
  farmName?: string;
  location?: string;
  severity?: string;
  alertType?: string;
}


// ============================================================
// FIELD INTERFACE
// ============================================================

interface Field {
  _id: string;
  fieldName: string;
  cropType?: string;
  soilType?: string;
  area?: number;
  farmSize?: number;
  country?: string;
  state?: string;
  district?: string;
  village?: string;
  latitude?: number;
  longitude?: number;
  sensorId?: string;
  irrigationMethod?: string;
}


// ============================================================
// AI RESULT INTERFACE
// ============================================================

interface AIResult {
  irrigation_need?: string;
  confidence?: number;
  water_requirement_mm?: number;
  field_area_hectare?: number;
  total_water_litres?: number;
  irrigation_duration_minutes?: number;
  recommended_time?: string;
  priority?: string;
  recommendation?: string;
}


// ============================================================
// DASHBOARD PAGE
// ============================================================

export default function DashboardPage() {
  const router = useRouter();

  // ==========================================================
  // BASIC STATE
  // ==========================================================

  const [active, setActive] = useState("dashboard");

  const [user, setUser] = useState<any>(null);

  const [darkMode, setDarkMode] = useState(false);

  const [language, setLanguage] = useState<Language>("en");


  // ==========================================================
  // WEATHER
  // ==========================================================

  const [weather, setWeather] = useState({
    temp: "",
    humidity: "",
    condition: "",
  });


  // ==========================================================
  // SENSOR VALUES
  // ==========================================================

  const [soilMoisture, setSoilMoisture] = useState(65);

  const [waterTank, setWaterTank] = useState(15);


  // ==========================================================
  // REAL USER FIELDS
  // ==========================================================

  const [fields, setFields] = useState<Field[]>([]);


  // ==========================================================
  // NOTIFICATIONS
  // ==========================================================

  const [notifications, setNotifications] =
    useState<Notification[]>([]);

  const [unreadCount, setUnreadCount] = useState(0);


  // ==========================================================
  // AI RECOMMENDATION
  // ==========================================================

  const [aiResult, setAiResult] =
    useState<AIResult | null>(null);

  const [aiLoading, setAiLoading] = useState(false);

  const [aiError, setAiError] = useState("");

  


  // ==========================================================
  // PREVENT DUPLICATE BROWSER NOTIFICATIONS
  // ==========================================================

  const notifiedAlerts = useRef<Set<string>>(
    new Set()
  );


  // ==========================================================
  // LANGUAGE CHANGE
  // ==========================================================

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);

    localStorage.setItem(
      "agriflow_language",
      newLanguage
    );
  };


  // ==========================================================
  // AI RECOMMENDATION FALLBACK
  // ==========================================================

  const recommendation =
    aiResult?.recommendation ||
    (
      Number(weather.temp) > 35
        ? "🌡 High Temperature! Irrigation is recommended."
        : weather.condition === "Rain"
        ? "🌧 Rain expected. No immediate irrigation required."
        : Number(weather.temp) >= 25
        ? "💦 Weather is suitable for irrigation."
        : "🌿 Cool weather. Continue monitoring soil moisture."
    );


  // ==========================================================
  // AUTHENTICATION + INITIAL DATA
  // ==========================================================

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }


    // ========================================================
    // LOAD USER
    // ========================================================

    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);

        setUser(parsedUser);
      } catch {
        console.log(
          "Could not read stored user"
        );
      }
    }


    // ========================================================
    // LOAD SAVED LANGUAGE
    // ========================================================

    const savedLanguage =
      localStorage.getItem(
        "agriflow_language"
      );

    if (
      savedLanguage === "en" ||
      savedLanguage === "te" ||
      savedLanguage === "hi"
    ) {
      setLanguage(savedLanguage);
    }


    // ========================================================
    // LOAD NOTIFICATIONS
    // ========================================================

    const fetchNotifications = async () => {
      try {
        const response =
          await api.get("/notifications");

        const notificationData =
          response.data?.data;

        if (!Array.isArray(notificationData)) {
          setNotifications([]);
          return;
        }


        const loadedNotifications: Notification[] =
          notificationData.map(
            (notification: any) => {

              const title =
                notification.title ||
                "Notification";

              const lowerTitle =
                title.toLowerCase();

              let icon = "🌱";


              if (
                lowerTitle.includes("water")
              ) {
                icon = "💧";
              } else if (
                lowerTitle.includes("temperature")
              ) {
                icon = "🌡️";
              } else if (
                lowerTitle.includes("rain")
              ) {
                icon = "🌧️";
              } else if (
                lowerTitle.includes("humidity")
              ) {
                icon = "💨";
              } else if (
                lowerTitle.includes("soil") ||
                lowerTitle.includes("moisture")
              ) {
                icon = "🌱";
              }


              return {
                id:
                  notification._id ||
                  notification.id,

                icon,

                title,

                message:
                  notification.message || "",

                time:
                  notification.createdAt
                    ? new Date(
                        notification.createdAt
                      ).toLocaleString()
                    : "Recently",

                type:
  notification.alertType ||
  notification.alert_type ||
  notification.severity ||
  "medium",

alertType:
  notification.alertType ||
  notification.alert_type,

                farmId:
                  notification.farmId,

                farmName:
                  notification.farmName ||
                  "Farm",

                location:
                  notification.location ||
                  "Location unavailable",

                severity:
                  notification.severity ||
                  "medium",
              };
            }
          );


        // ====================================================
        // REMOVE DUPLICATES
        // ====================================================

        const uniqueNotifications =
          loadedNotifications.filter(
            (
              notification,
              index,
              array
            ) =>
              index ===
              array.findIndex(
                (item) =>
                  item.id ===
                  notification.id
              )
          );


        setNotifications(
          uniqueNotifications
        );


        console.log(
          "🔔 Saved notifications loaded:",
          uniqueNotifications
        );

      } catch (error) {
        console.error(
          "❌ Failed to load notifications:",
          error
        );
      }
    };


    fetchNotifications();


    // ========================================================
    // LOAD USER FIELDS
    // ========================================================

    const fetchFields = async () => {
      try {
        const response =
          await api.get("/fields");

        const fieldData =
          response.data?.data;

        if (Array.isArray(fieldData)) {
          setFields(fieldData);

          console.log(
            "🌾 User fields loaded:",
            fieldData
          );
        } else {
          setFields([]);
        }

      } catch (error) {
        console.error(
          "❌ Failed to load fields:",
          error
        );
      }
    };


    fetchFields();


    // ========================================================
    // WEBSOCKET REAL-TIME NOTIFICATIONS
    // ========================================================

    let socket: WebSocket | null = null;

    try {
      socket = new WebSocket(
        "ws://127.0.0.1:8000/ws/notifications"
      );


      socket.onopen = () => {
        console.log(
          "🔔 Notification WebSocket connected"
        );
      };


      socket.onmessage = (event) => {
        try {
          const notification =
            JSON.parse(event.data);


          console.log(
            "📩 Real-time notification:",
            notification
          );


          // ==================================================
          // FARM ID
          // ==================================================

          const farmId =
            notification.farmId ||
            notification.farm_id;


          // ==================================================
          // FARM NAME
          // ==================================================

          const farmName =
            notification.farmName ||
            notification.farm_name ||
            "Farm";


          // ==================================================
          // LOCATION
          // ==================================================

          const location =
            notification.location ||
            "Location unavailable";


          // ==================================================
          // NOTIFICATION ID
          // ==================================================

          const alertId =
            notification.id ||
            notification._id ||
            `${farmId || "unknown"}-${notification.title}-${Date.now()}`;


          // ==================================================
          // ICON
          // ==================================================

          const title =
            notification.title ||
            "Notification";

          const lowerTitle =
            title.toLowerCase();

          let icon = "🌱";


          if (
            lowerTitle.includes("water")
          ) {
            icon = "💧";
          } else if (
            lowerTitle.includes("temperature")
          ) {
            icon = "🌡️";
          } else if (
            lowerTitle.includes("rain")
          ) {
            icon = "🌧️";
          } else if (
            lowerTitle.includes("humidity")
          ) {
            icon = "💨";
          } else if (
            lowerTitle.includes("soil") ||
            lowerTitle.includes("moisture")
          ) {
            icon = "🌱";
          }


          // ==================================================
          // CREATE FRONTEND NOTIFICATION
          // ==================================================

          const newNotification: Notification = {
            id: String(alertId),

            icon,

            title,

            message:
              notification.message || "",

            time: "Now",

            type:
  notification.alertType ||
  notification.severity ||
  "medium",

            farmId:
              farmId
                ? String(farmId)
                : undefined,

            farmName,

            location,

            severity:
              notification.severity ||
              "medium",
          };


          // ==================================================
          // ADD NOTIFICATION
          // ==================================================

          setNotifications((previous) => {

            const alreadyExists =
              previous.some(
                (item) =>
                  item.id ===
                  newNotification.id
              );


            if (alreadyExists) {
              console.log(
                "⏭️ Duplicate notification ignored:",
                newNotification.id
              );

              return previous;
            }


            // ==============================================
            // BROWSER NOTIFICATION
            // ==============================================

            if (
              !notifiedAlerts.current.has(
                newNotification.id
              )
            ) {

              showBrowserNotification(
                newNotification.title,
                newNotification.message
              );


              notifiedAlerts.current.add(
                newNotification.id
              );
            }


            console.log(
              "✅ New notification:",
              newNotification
            );


            return [
              newNotification,
              ...previous,
            ];
          });

        } catch (error) {
          console.error(
            "❌ Notification parsing error:",
            error
          );
        }
      };


      socket.onclose = () => {
        console.log(
          "🔕 Notification WebSocket disconnected"
        );
      };


      socket.onerror = (error) => {
        console.error(
          "❌ Notification WebSocket error:",
          error
        );
      };

    } catch (error) {
      console.error(
        "❌ WebSocket connection failed:",
        error
      );
    }


    // ========================================================
    // CLEANUP
    // ========================================================

    return () => {
      if (socket) {
        socket.close();
      }
    };

  }, [router]);


  // ==========================================================
  // WEATHER
  // ==========================================================

  useEffect(() => {

    const fetchWeather = async () => {

      try {

        const response =
          await api.get(
            "/weather?city=Tirupati"
          );


        const weatherData =
          response.data;


        setWeather({
          temp:
            String(
              weatherData?.main?.temp ?? ""
            ),

          humidity:
            String(
              weatherData?.main?.humidity ?? ""
            ),

          condition:
            weatherData?.weather?.[0]?.main ||
            "",
        });

      } catch (error) {

        console.error(
          "❌ Failed to fetch weather:",
          error
        );

      }

    };


    fetchWeather();

  }, []);


  // ==========================================================
  // KEEP UNREAD COUNT IN SYNC
  // ==========================================================

  useEffect(() => {

    try {

      const savedRead =
        localStorage.getItem(
          "agriflow_read_notifications"
        );


      const readIds: string[] =
        savedRead
          ? JSON.parse(savedRead)
          : [];


      const count =
        notifications.filter(
          (notification) =>
            !readIds.includes(
              notification.id
            )
        ).length;


      setUnreadCount(count);

    } catch {

      setUnreadCount(
        notifications.length
      );

    }

  }, [notifications]);


  // ==========================================================
  // REFRESH FIELDS WHEN FIELDS PAGE IS OPENED
  // ==========================================================

  useEffect(() => {

    if (active !== "fields") {
      return;
    }


    const refreshFields = async () => {

      try {

        const response =
          await api.get("/fields");

        const fieldData =
          response.data?.data;


        if (Array.isArray(fieldData)) {
          setFields(fieldData);
        }

      } catch (error) {

        console.error(
          "❌ Failed to refresh fields:",
          error
        );

      }

    };


    refreshFields();

  }, [active]);


  // ==========================================================
  // FETCH AI RECOMMENDATION
  // ==========================================================

  useEffect(() => {

    if (fields.length === 0) {
      return;
    }


    const selectedField =
      fields[0];


    const fetchAIRecommendation =
      async () => {

        try {

          setAiLoading(true);

          setAiError("");


          const params =
            new URLSearchParams({

              farm_id:
                selectedField._id,

              farm_name:
                selectedField.fieldName ||
                "Farm",

              location:
                [
                  selectedField.village,
                  selectedField.district,
                  selectedField.state,
                  selectedField.country,
                ]
                  .filter(Boolean)
                  .join(", "),

              crop_type:
                selectedField.cropType ||
                "Wheat",

              soil_type:
                selectedField.soilType ||
                "Black Soil",

              field_area_acres:
                String(
                  selectedField.area ||
                  selectedField.farmSize ||
                  2
                ),

              soil_moisture:
                String(
                  soilMoisture
                ),

              temperature:
                weather.temp || "",

              humidity:
                weather.humidity || "",

              rainfall_mm:
                weather.condition === "Rain"
                  ? "1"
                  : "0",
            });


          const response =
            await fetch(
              `http://127.0.0.1:8000/api/irrigation-result?${params.toString()}`
            );


          if (!response.ok) {
            throw new Error(
              "AI API request failed"
            );
          }


          const result =
            await response.json();


          setAiResult(result);


          console.log(
            "🤖 AI irrigation result:",
            result
          );

        } catch (error) {

          console.error(
            "❌ AI recommendation error:",
            error
          );

          setAiError(
            "Unable to generate AI recommendation."
          );

        } finally {

          setAiLoading(false);

        }

      };


    fetchAIRecommendation();

  }, [
    fields,
    soilMoisture,
    weather.temp,
    weather.humidity,
    weather.condition,
  ]);


  // ==========================================================
  // UI
  // ==========================================================

  return (

    <div
      className={`flex min-h-screen ${
        darkMode
          ? "bg-gray-900"
          : "bg-gray-100"
      }`}
    >

      {/* ======================================================
          SIDEBAR
          ====================================================== */}

      <Sidebar
        active={active}
        setActive={setActive}
        unreadCount={unreadCount}
        language={language}
        setLanguage={handleLanguageChange}
      />


      {/* ======================================================
          MAIN CONTENT
          ====================================================== */}

      <div
        className="
          flex-1
          md:ml-64
          p-4
          pb-24
          md:p-6
          md:pb-6
        "
      >

        {/* ====================================================
            HEADER
            ==================================================== */}

        <Header user={user} />


        <div className="mt-6">

          {/* ==================================================
              DASHBOARD
              ================================================== */}

          {active === "dashboard" && (

            <DashboardHome
              user={user}
              weather={weather}
              soilMoisture={soilMoisture}
              waterTank={waterTank}
              recommendation={recommendation}
              language={language}
            />

          )}


          {/* ==================================================
              PROFILE
              ================================================== */}

          {active === "profile" && (

            <MyProfile
              user={user}
              language={language}
            />

          )}


          {/* ==================================================
              FIELDS
              ================================================== */}

          {active === "fields" && (

            <MyFields
              language={language}
            />

          )}


          {/* ==================================================
              WEATHER
              ================================================== */}

          {active === "weather" && (

            <Weather
              weather={weather}
              language={language}
            />

          )}


          {/* ==================================================
              NOTIFICATIONS
              ================================================== */}

          {active === "notifications" && (

            <Notifications
              notifications={notifications}
              fields={fields}
              onUnreadCountChange={
                setUnreadCount
              }
              language={language}
            />

          )}

          {/* ==================================================
    IRRIGATION SCHEDULE
    ================================================== */}

{active === "irrigation" && (
  <IrrigationScheduleView
    language={language}
  />
)}
          {/* ==================================================
    IRRIGATION HISTORY
    ================================================== */}

{active === "history" && (
  <IrrigationHistory
    language={language}
  />
)}


          {/* ==================================================
              AI RECOMMENDATION
              ================================================== */}

          {active === "recommendation" && (

            <div
              className="
                bg-white
                rounded-2xl
                shadow-lg
                p-8
              "
            >

              <h2
                className="
                  text-3xl
                  font-bold
                  text-green-700
                  mb-6
                "
              >
                🤖 AI Irrigation Recommendation
              </h2>


              {aiLoading ? (

                <div
                  className="
                    bg-green-50
                    border-l-4
                    border-green-600
                    rounded-xl
                    p-6
                  "
                >

                  <p
                    className="
                      text-lg
                      font-semibold
                      text-green-700
                    "
                  >
                    🤖 AI is analyzing your field...
                  </p>

                </div>

              ) : aiError ? (

                <div
                  className="
                    bg-red-50
                    border-l-4
                    border-red-500
                    rounded-xl
                    p-6
                  "
                >

                  <p
                    className="
                      text-lg
                      font-semibold
                      text-red-700
                    "
                  >
                    {aiError}
                  </p>

                </div>

              ) : aiResult ? (

                <div className="space-y-5">

                  {/* IRRIGATION NEED */}

                  <div
                    className="
                      bg-green-50
                      border-l-4
                      border-green-600
                      rounded-xl
                      p-6
                    "
                  >

                    <p
                      className="
                        text-sm
                        text-gray-500
                        font-semibold
                      "
                    >
                      Irrigation Need
                    </p>

                    <p
                      className="
                        text-3xl
                        font-extrabold
                        text-green-700
                        mt-1
                      "
                    >
                      {aiResult.irrigation_need ||
                        "N/A"}
                    </p>

                  </div>


                  {/* RESULT GRID */}

                  <div
                    className="
                      grid
                      md:grid-cols-2
                      xl:grid-cols-4
                      gap-4
                    "
                  >

                    <div
                      className="
                        bg-blue-50
                        rounded-xl
                        p-5
                      "
                    >

                      <p
                        className="
                          text-sm
                          text-gray-500
                        "
                      >
                        Confidence
                      </p>

                      <p
                        className="
                          text-2xl
                          font-bold
                          text-blue-700
                          mt-2
                        "
                      >
                        {aiResult.confidence ?? 0}%
                      </p>

                    </div>


                    <div
                      className="
                        bg-cyan-50
                        rounded-xl
                        p-5
                      "
                    >

                      <p
                        className="
                          text-sm
                          text-gray-500
                        "
                      >
                        Water Requirement
                      </p>

                      <p
                        className="
                          text-2xl
                          font-bold
                          text-cyan-700
                          mt-2
                        "
                      >
                        {aiResult.water_requirement_mm ?? 0} mm
                      </p>

                    </div>


                    <div
                      className="
                        bg-yellow-50
                        rounded-xl
                        p-5
                      "
                    >

                      <p
                        className="
                          text-sm
                          text-gray-500
                        "
                      >
                        Total Water
                      </p>

                      <p
                        className="
                          text-2xl
                          font-bold
                          text-yellow-700
                          mt-2
                        "
                      >
                        {aiResult.total_water_litres ?? 0} L
                      </p>

                    </div>


                    <div
                      className="
                        bg-purple-50
                        rounded-xl
                        p-5
                      "
                    >

                      <p
                        className="
                          text-sm
                          text-gray-500
                        "
                      >
                        Irrigation Duration
                      </p>

                      <p
                        className="
                          text-2xl
                          font-bold
                          text-purple-700
                          mt-2
                        "
                      >
                        {aiResult.irrigation_duration_minutes ?? 0} min
                      </p>

                    </div>

                  </div>


                  {/* SCHEDULE */}

                  <div
                    className="
                      bg-emerald-50
                      rounded-xl
                      p-6
                      border
                      border-emerald-100
                    "
                  >

                    <div
                      className="
                        grid
                        md:grid-cols-2
                        gap-5
                      "
                    >

                      <div>

                        <p
                          className="
                            text-sm
                            text-gray-500
                          "
                        >
                          Recommended Time
                        </p>

                        <p
                          className="
                            text-xl
                            font-bold
                            text-emerald-700
                            mt-1
                          "
                        >
                          {aiResult.recommended_time ||
                            "N/A"}
                        </p>

                      </div>


                      <div>

                        <p
                          className="
                            text-sm
                            text-gray-500
                          "
                        >
                          Priority
                        </p>

                        <p
                          className="
                            text-xl
                            font-bold
                            text-emerald-700
                            mt-1
                          "
                        >
                          {aiResult.priority ||
                            "N/A"}
                        </p>

                      </div>

                    </div>

                  </div>


                  {/* AI MESSAGE */}

                  <div
                    className="
                      bg-green-50
                      border-l-4
                      border-green-600
                      rounded-xl
                      p-6
                    "
                  >

                    <p
                      className="
                        text-lg
                        font-semibold
                        text-green-700
                      "
                    >
                      {aiResult.recommendation ||
                        recommendation}
                    </p>

                  </div>

                </div>

              ) : (

                <div
                  className="
                    bg-yellow-50
                    border-l-4
                    border-yellow-500
                    rounded-xl
                    p-6
                  "
                >

                  <p
                    className="
                      text-lg
                      font-semibold
                      text-yellow-700
                    "
                  >
                    Select a field to generate an AI irrigation recommendation.
                  </p>

                </div>

              )}

            </div>

          )}


          {/* ==================================================
              SETTINGS
              ================================================== */}

          {active === "settings" && (

            <SettingsView
              darkMode={darkMode}
              setDarkMode={setDarkMode}
              language={language}
            />

          )}

        </div>

      </div>

    </div>
  );
}