"use client";

import { useEffect, useMemo, useState } from "react";
import api from "@/app/lib/api";
import {
  translations,
  Language,
} from "@/app/lib/translations";

interface NotificationItem {
  id: string;
  icon: string;
  title: string;
  message: string;
  time: string;
  type: string;
  alertType?: string;
  farmId?: string;
  farmName?: string;
  location?: string;
  severity?: string;
  isRead?: boolean;
}

interface Field {
  _id: string;
  fieldName: string;
}

interface NotificationsProps {
  notifications: NotificationItem[];
  fields: Field[];
  onUnreadCountChange?: (count: number) => void;
  language?: Language;
}

export default function Notifications({
  notifications,
  fields,
  onUnreadCountChange,
  language = "en",
}: NotificationsProps) {
  const t = translations[language];

  const [selectedField, setSelectedField] =
    useState("all");

  const [selectedType, setSelectedType] =
    useState("all");

  const [localNotifications, setLocalNotifications] =
    useState<NotificationItem[]>(notifications);

  // ==========================================================
  // SYNC PROPS
  // ==========================================================

  useEffect(() => {
    setLocalNotifications(notifications);
  }, [notifications]);

  // ==========================================================
  // GET READ IDS
  // ==========================================================

  const getReadIds = (): string[] => {
    try {
      const saved = localStorage.getItem(
        "agriflow_read_notifications"
      );

      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  };

  // ==========================================================
  // SAVE READ IDS
  // ==========================================================

  const saveReadIds = (ids: string[]) => {
    localStorage.setItem(
      "agriflow_read_notifications",
      JSON.stringify(ids)
    );
  };

  // ==========================================================
  // MARK ONE AS READ
  // ==========================================================

  const markAsRead = async (
    notificationId: string
  ) => {
    try {
      await api.patch(
        `/notifications/${notificationId}/read`
      );
    } catch (error) {
      console.error(
        "Failed to mark notification as read:",
        error
      );
    }

    const readIds = getReadIds();

    if (!readIds.includes(notificationId)) {
      readIds.push(notificationId);
    }

    saveReadIds(readIds);

    setLocalNotifications((previous) =>
      previous.map((notification) =>
        notification.id === notificationId
          ? {
              ...notification,
              isRead: true,
            }
          : notification
      )
    );
  };

  // ==========================================================
  // MARK ALL AS READ
  // ==========================================================

  const markAllAsRead = async () => {
    try {
      await api.patch(
        "/notifications/read-all"
      );
    } catch (error) {
      console.error(
        "Failed to mark all notifications as read:",
        error
      );
    }

    const allIds = localNotifications.map(
      (notification) => notification.id
    );

    saveReadIds(allIds);

    setLocalNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        isRead: true,
      }))
    );
  };

  // ==========================================================
  // FILTER NOTIFICATIONS
  // ==========================================================

  const filteredNotifications =
    useMemo(() => {
      return localNotifications.filter(
        (notification) => {
          const fieldMatch =
            selectedField === "all" ||
            notification.farmId === selectedField;

          const typeMatch =
            selectedType === "all" ||
            notification.severity === selectedType ||
            notification.type === selectedType;

          return fieldMatch && typeMatch;
        }
      );
    }, [
      localNotifications,
      selectedField,
      selectedType,
    ]);

  // ==========================================================
  // UNREAD COUNT
  // ==========================================================

  useEffect(() => {
    const readIds = getReadIds();

    const unread =
      localNotifications.filter(
        (notification) =>
          !notification.isRead &&
          !readIds.includes(notification.id)
      ).length;

    if (onUnreadCountChange) {
      onUnreadCountChange(unread);
    }
  }, [
    localNotifications,
    onUnreadCountChange,
  ]);

  // ==========================================================
  // TRANSLATE NOTIFICATION
  // ==========================================================

  const getTranslatedNotification = (
    notification: NotificationItem
  ) => {
    const alertType =
  (
    notification.alertType ||
    notification.type ||
    ""
  )
    .toLowerCase()
    .trim();

    const originalTitle =
      notification.title
        ?.toLowerCase()
        .trim() || "";

    // --------------------------------------------------------
    // LOW SOIL MOISTURE
    // --------------------------------------------------------

    if (
      alertType === "low_soil_moisture" ||
      originalTitle.includes("low soil moisture") ||
      originalTitle.includes("తక్కువ నేల తేమ") ||
      originalTitle.includes("कम मिट्टी की नमी")
    ) {
      if (language === "te") {
        return {
          title: "🌱 తక్కువ నేల తేమ",
          message: `నేల తేమ ${extractValue(
            notification.message,
            "%"
          )} ఉంది. నీటిపారుదల అవసరం కావచ్చు.`,
        };
      }

      if (language === "hi") {
        return {
          title: "🌱 कम मिट्टी की नमी",
          message: `मिट्टी की नमी ${extractValue(
            notification.message,
            "%"
          )} है। सिंचाई की आवश्यकता हो सकती है।`,
        };
      }

      return {
        title: notification.title || "🌱 Low Soil Moisture",
        message:
          notification.message ||
          "Soil moisture is low. Irrigation may be required.",
      };
    }

    // --------------------------------------------------------
    // HIGH TEMPERATURE
    // --------------------------------------------------------

    if (
      alertType === "high_temperature" ||
      originalTitle.includes("high temperature") ||
      originalTitle.includes("उच्च तापमान") ||
      originalTitle.includes("అధిక ఉష్ణోగ్రత")
    ) {
      const value = extractValue(
        notification.message,
        "°C"
      );

      if (language === "te") {
        return {
          title: "🌡️ అధిక ఉష్ణోగ్రత",
          message: `ఉష్ణోగ్రత ${value} ఉంది. సాయంత్రం నీటిపారుదల చేయడాన్ని పరిగణించండి.`,
        };
      }

      if (language === "hi") {
        return {
          title: "🌡️ उच्च तापमान",
          message: `तापमान ${value} है। शाम के समय सिंचाई करने पर विचार करें।`,
        };
      }

      return {
        title:
          notification.title ||
          "🌡️ High Temperature",
        message:
          notification.message ||
          "Temperature is high. Consider irrigation during the evening.",
      };
    }

    // --------------------------------------------------------
    // HIGH HUMIDITY
    // --------------------------------------------------------

    if (
      alertType === "high_humidity" ||
      originalTitle.includes("high humidity") ||
      originalTitle.includes("उच्च नमी") ||
      originalTitle.includes("అధిక తేమ")
    ) {
      const value = extractValue(
        notification.message,
        "%"
      );

      if (language === "te") {
        return {
          title: "💨 అధిక తేమ",
          message: `తేమ ${value} ఉంది. అధిక నీటిపారుదల నివారించండి.`,
        };
      }

      if (language === "hi") {
        return {
          title: "💨 अधिक नमी",
          message: `नमी ${value} है। अधिक सिंचाई से बचें।`,
        };
      }

      return {
        title:
          notification.title ||
          "💨 High Humidity",
        message:
          notification.message ||
          "Humidity is high. Avoid excessive irrigation.",
      };
    }

    // --------------------------------------------------------
    // RAIN DETECTED
    // --------------------------------------------------------

    if (
      alertType === "rain_detected" ||
      originalTitle.includes("rain detected") ||
      originalTitle.includes("వర్షం") ||
      originalTitle.includes("बारिश")
    ) {
      if (language === "te") {
        return {
          title: "🌧️ వర్షం గుర్తించబడింది",
          message:
            "వర్షం గుర్తించబడింది. ప్రస్తుతం నీటిపారుదల అవసరం ఉండకపోవచ్చు.",
        };
      }

      if (language === "hi") {
        return {
          title: "🌧️ बारिश का पता चला",
          message:
            "बारिश का पता चला है। अभी सिंचाई की आवश्यकता नहीं हो सकती है।",
        };
      }

      return {
        title:
          notification.title ||
          "🌧️ Rain Detected",
        message:
          notification.message ||
          "Rain has been detected. Irrigation may not be required now.",
      };
    }

    // --------------------------------------------------------
    // LOW WATER TANK
    // --------------------------------------------------------

    if (
      alertType === "low_water_tank" ||
      originalTitle.includes("low water tank") ||
      originalTitle.includes("నీటి ట్యాంక్") ||
      originalTitle.includes("पानी की टंकी")
    ) {
      const value = extractValue(
        notification.message,
        "%"
      );

      if (language === "te") {
        return {
          title: "💧 తక్కువ నీటి ట్యాంక్ స్థాయి",
          message: `నీటి ట్యాంక్ స్థాయి ${value} ఉంది. దయచేసి ట్యాంక్‌ను నింపండి.`,
        };
      }

      if (language === "hi") {
        return {
          title: "💧 पानी की टंकी का स्तर कम है",
          message: `पानी की टंकी का स्तर ${value} है। कृपया टंकी भरें।`,
        };
      }

      return {
        title:
          notification.title ||
          "💧 Low Water Tank",
        message:
          notification.message ||
          "Water tank level is low. Please refill the tank.",
      };
    }

    // --------------------------------------------------------
    // FALLBACK
    // --------------------------------------------------------

    return {
      title: notification.title,
      message: notification.message,
    };
  };

  // ==========================================================
  // EXTRACT NUMBER/VALUE FROM BACKEND MESSAGE
  // ==========================================================

  const extractValue = (
    message: string,
    unit: string
  ) => {
    if (!message) {
      return `—${unit}`;
    }

    const match =
      message.match(
        new RegExp(
          `([0-9]+(?:\\.[0-9]+)?)\\s*${unit === "°C" ? "°C" : "%"}`
        )
      );

    if (match) {
      return `${match[1]}${unit}`;
    }

    return `—${unit}`;
  };

  // ==========================================================
  // GET ICON
  // ==========================================================

  const getIcon = (
    notification: NotificationItem
  ) => {
    const title =
      notification.title
        ?.toLowerCase() || "";

    const type =
      notification.type
        ?.toLowerCase() || "";

    if (
      type.includes("water") ||
      title.includes("water") ||
      title.includes("నీటి") ||
      title.includes("पानी")
    ) {
      return "💧";
    }

    if (
      type.includes("temperature") ||
      title.includes("temperature") ||
      title.includes("ఉష్ణోగ్రత") ||
      title.includes("तापमान")
    ) {
      return "🌡️";
    }

    if (
      type.includes("rain") ||
      title.includes("rain") ||
      title.includes("వర్ష") ||
      title.includes("बारिश")
    ) {
      return "🌧️";
    }

    if (
      type.includes("humidity") ||
      title.includes("humidity") ||
      title.includes("తేమ") ||
      title.includes("नमी")
    ) {
      return "💨";
    }

    return notification.icon || "🌱";
  };

  // ==========================================================
  // SEVERITY STYLE
  // ==========================================================

  const getSeverityStyle = (
    severity?: string
  ) => {
    if (severity === "high") {
      return "bg-red-100 text-red-700";
    }

    if (severity === "low") {
      return "bg-blue-100 text-blue-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  // ==========================================================
  // TRANSLATE SEVERITY
  // ==========================================================

  const getSeverityText = (
    severity?: string
  ) => {
    if (language === "te") {
      if (severity === "high") return "అధిక";
      if (severity === "medium") return "మధ్యస్థ";
      if (severity === "low") return "తక్కువ";
    }

    if (language === "hi") {
      if (severity === "high") return "उच्च";
      if (severity === "medium") return "मध्यम";
      if (severity === "low") return "कम";
    }

    return severity || "medium";
  };

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <div className="space-y-6">

      {/* ====================================================
          HEADER
          ==================================================== */}

      <div
        className="
          bg-gradient-to-br
          from-emerald-700
          via-green-600
          to-emerald-500
          rounded-3xl
          shadow-lg
          p-6
          text-white
          relative
          overflow-hidden
        "
      >
        <div className="relative z-10">
          <div
            className="
              flex
              flex-col
              md:flex-row
              md:items-center
              md:justify-between
              gap-4
            "
          >
            <div>
              <h2
                className="
                  text-2xl
                  md:text-3xl
                  font-black
                "
              >
                🔔 {t.notificationTitle}
              </h2>

              <p
                className="
                  text-emerald-50
                  mt-2
                "
              >
                {t.notificationDescription}
              </p>
            </div>

            <button
              onClick={markAllAsRead}
              className="
                bg-white
                text-emerald-700
                hover:bg-emerald-50
                px-5
                py-3
                rounded-xl
                font-bold
                transition
                shadow-md
              "
            >
              {t.markAllRead}
            </button>
          </div>
        </div>

        <div
          className="
            absolute
            -right-10
            -top-16
            w-48
            h-48
            rounded-full
            bg-white/10
          "
        />
      </div>

      {/* ====================================================
          FILTERS
          ==================================================== */}

      <div
        className="
          bg-white
          rounded-3xl
          shadow-sm
          border
          border-emerald-100
          p-5
        "
      >
        <div
          className="
            grid
            md:grid-cols-2
            gap-4
          "
        >

          {/* FIELD FILTER */}

          <div>
            <label
              className="
                block
                text-sm
                font-bold
                text-emerald-800
                mb-2
              "
            >
              {t.fields}
            </label>

            <select
              value={selectedField}
              onChange={(e) =>
                setSelectedField(
                  e.target.value
                )
              }
              className="
                w-full
                px-4
                py-3
                rounded-xl
                border-2
                border-emerald-100
                focus:border-green-500
                outline-none
                bg-emerald-50
                text-slate-700
                font-medium
              "
            >
              <option value="all">
                {language === "en"
                  ? "All Fields"
                  : language === "te"
                  ? "అన్ని పొలాలు"
                  : "सभी खेत"}
              </option>

              {fields.map((field) => (
                <option
                  key={field._id}
                  value={field._id}
                >
                  {field.fieldName}
                </option>
              ))}
            </select>
          </div>

          {/* ALERT FILTER */}

          <div>
            <label
              className="
                block
                text-sm
                font-bold
                text-emerald-800
                mb-2
              "
            >
              {language === "en"
                ? "Alert Type"
                : language === "te"
                ? "అలర్ట్ రకం"
                : "अलर्ट प्रकार"}
            </label>

            <select
              value={selectedType}
              onChange={(e) =>
                setSelectedType(
                  e.target.value
                )
              }
              className="
                w-full
                px-4
                py-3
                rounded-xl
                border-2
                border-emerald-100
                focus:border-green-500
                outline-none
                bg-emerald-50
                text-slate-700
                font-medium
              "
            >
              <option value="all">
                {language === "en"
                  ? "All Alerts"
                  : language === "te"
                  ? "అన్ని అలర్ట్‌లు"
                  : "सभी अलर्ट"}
              </option>

              <option value="high">
                {language === "en"
                  ? "High"
                  : language === "te"
                  ? "అధిక"
                  : "उच्च"}
              </option>

              <option value="medium">
                {language === "en"
                  ? "Medium"
                  : language === "te"
                  ? "మధ్యస్థ"
                  : "मध्यम"}
              </option>

              <option value="low">
                {language === "en"
                  ? "Low"
                  : language === "te"
                  ? "తక్కువ"
                  : "कम"}
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* ====================================================
          NO NOTIFICATIONS
          ==================================================== */}

      {filteredNotifications.length === 0 ? (
        <div
          className="
            bg-white
            rounded-3xl
            shadow-sm
            border
            border-emerald-100
            p-10
            text-center
          "
        >
          <div className="text-5xl mb-4">
            🔔
          </div>

          <p
            className="
              text-gray-500
              text-lg
              font-medium
            "
          >
            {localNotifications.length === 0
              ? t.noNotifications
              : t.noMatchingNotifications}
          </p>
        </div>
      ) : (

        /* ====================================================
           NOTIFICATION LIST
           ==================================================== */

        <div className="space-y-4">

          {filteredNotifications.map(
            (notification) => {
              const translated =
                getTranslatedNotification(
                  notification
                );

              return (
                <div
                  key={notification.id}
                  onClick={() =>
                    !notification.isRead &&
                    markAsRead(
                      notification.id
                    )
                  }
                  className={`
                    bg-white
                    rounded-3xl
                    shadow-sm
                    p-5
                    border
                    border-emerald-100
                    border-l-4
                    transition-all
                    ${
                      notification.isRead
                        ? "border-l-slate-300 opacity-75"
                        : "border-l-emerald-600 cursor-pointer hover:shadow-lg hover:-translate-y-0.5"
                    }
                  `}
                >
                  <div
                    className="
                      flex
                      items-start
                      gap-4
                    "
                  >

                    {/* ICON */}

                    <div
                      className="
                        w-14
                        h-14
                        rounded-2xl
                        bg-emerald-50
                        border
                        border-emerald-100
                        flex
                        items-center
                        justify-center
                        text-2xl
                        flex-shrink-0
                      "
                    >
                      {getIcon(notification)}
                    </div>

                    {/* CONTENT */}

                    <div className="flex-1 min-w-0">

                      <div
                        className="
                          flex
                          flex-col
                          md:flex-row
                          md:items-center
                          md:justify-between
                          gap-2
                        "
                      >
                        <h3
                          className="
                            text-lg
                            font-black
                            text-slate-800
                          "
                        >
                          {translated.title}
                        </h3>

                        <div
                          className="
                            flex
                            items-center
                            gap-2
                          "
                        >
                          {!notification.isRead && (
                            <span
                              className="
                                bg-emerald-600
                                text-white
                                text-xs
                                font-bold
                                px-2
                                py-1
                                rounded-full
                              "
                            >
                              {t.newNotification}
                            </span>
                          )}

                          <span
                            className={`
                              text-xs
                              font-bold
                              px-2
                              py-1
                              rounded-full
                              ${getSeverityStyle(
                                notification.severity
                              )}
                            `}
                          >
                            {getSeverityText(
                              notification.severity
                            )}
                          </span>
                        </div>
                      </div>

                      <p
                        className="
                          text-slate-600
                          mt-2
                          leading-relaxed
                        "
                      >
                        {translated.message}
                      </p>

                      {/* FARM */}

                      {notification.farmName && (
                        <p
                          className="
                            text-sm
                            text-emerald-700
                            font-bold
                            mt-3
                          "
                        >
                          🌾{" "}
                          {notification.farmName}
                        </p>
                      )}

                      {/* LOCATION */}

                      {notification.location && (
                        <p
                          className="
                            text-sm
                            text-slate-500
                            mt-1
                          "
                        >
                          📍{" "}
                          {notification.location}
                        </p>
                      )}

                      {/* TIME */}

                      <div
                        className="
                          flex
                          justify-between
                          items-center
                          mt-4
                        "
                      >
                        <span
                          className="
                            text-xs
                            text-slate-400
                          "
                        >
                          {notification.time}
                        </span>

                        {!notification.isRead && (
                          <span
                            className="
                              text-xs
                              text-emerald-600
                              font-bold
                            "
                          >
                            {t.clickToMarkRead}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }
          )}
        </div>
      )}
    </div>
  );
}