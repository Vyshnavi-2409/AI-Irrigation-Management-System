"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  translations,
  Language,
} from "@/app/lib/translations";

interface SidebarProps {
  active: string;
  setActive: (page: string) => void;
  unreadCount: number;
  language: Language;
  setLanguage: (language: Language) => void;
}

export default function Sidebar({
  active,
  setActive,
  unreadCount,
  language,
  setLanguage,
}: SidebarProps) {
  const router = useRouter();
  const [showMore, setShowMore] = useState(false);

  const t = translations[language];

  // ==========================================================
  // MENU ITEMS
  // ==========================================================

  const menus = [
    {
      id: "dashboard",
      icon: "🏠",
      label: t.dashboard,
    },

    {
      id: "profile",
      icon: "👤",
      label: t.profile,
    },

    {
      id: "fields",
      icon: "🌾",
      label: t.fields,
    },

    {
      id: "irrigation",
      icon: "💧",
      label:
        language === "te"
          ? "నీటిపారుదల షెడ్యూల్"
          : language === "hi"
          ? "सिंचाई शेड्यूल"
          : "Irrigation Schedule",
    },

    {
      id: "history",
      icon: "📊",
      label:
        language === "te"
          ? "నీటిపారుదల చరిత్ర"
          : language === "hi"
          ? "सिंचाई इतिहास"
          : "Irrigation History",
    },

    {
      id: "weather",
      icon: "☁️",
      label: t.weather,
    },

    {
      id: "notifications",
      icon: "🔔",
      label: t.notifications,
    },

    {
      id: "recommendation",
      icon: "🤖",
      label: t.recommendation,
    },

    {
      id: "settings",
      icon: "⚙️",
      label: t.settings,
    },
  ];

  // ==========================================================
  // MOBILE MENU
  // ==========================================================

  const mobileMainMenus = [
    menus.find((menu) => menu.id === "dashboard")!,
    menus.find((menu) => menu.id === "fields")!,
    menus.find((menu) => menu.id === "irrigation")!,
    menus.find((menu) => menu.id === "history")!,
    menus.find((menu) => menu.id === "notifications")!,
  ];

  const mobileMoreMenus = [
    menus.find((menu) => menu.id === "profile")!,
    menus.find((menu) => menu.id === "weather")!,
    menus.find((menu) => menu.id === "recommendation")!,
    menus.find((menu) => menu.id === "settings")!,
  ];

  // ==========================================================
  // LANGUAGE CHANGE
  // ==========================================================

  const handleLanguageChange = (
    newLanguage: Language
  ) => {
    setLanguage(newLanguage);

    localStorage.setItem(
      "agriflow_language",
      newLanguage
    );
  };

  // ==========================================================
  // MENU CLICK
  // ==========================================================

  const handleMenuClick = (page: string) => {
    setActive(page);
    setShowMore(false);
  };

  // ==========================================================
  // LOGOUT
  // ==========================================================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    router.push("/");
  };

  return (
    <>
      {/* ====================================================
          DESKTOP SIDEBAR
          ==================================================== */}

      <div
        className="
          hidden
          md:block
          w-64
          h-screen
          bg-white
          shadow-lg
          border-r
          fixed
          left-0
          top-0
          z-50
        "
      >
        {/* ==================================================
            LOGO
            ================================================== */}

        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-green-700">
            🌱 AgriFlow AI
          </h1>

          <p className="text-sm text-gray-500">
            {t.smartIrrigation}
          </p>
        </div>

        {/* ==================================================
            MENU
            ================================================== */}

        <div className="mt-6 space-y-2 px-4">
          {menus.map((menu) => (
            <button
              key={menu.id}
              onClick={() => setActive(menu.id)}
              className={`
                w-full
                flex
                items-center
                gap-3
                px-4
                py-3
                rounded-xl
                transition
                ${
                  active === menu.id
                    ? "bg-green-600 text-white"
                    : "hover:bg-green-100 text-gray-700"
                }
              `}
            >
              <span>
                {menu.icon}
              </span>

              <span className="flex-1 text-left">
                {menu.label}
              </span>

              {/* UNREAD COUNT */}

              {menu.id === "notifications" &&
                unreadCount > 0 && (
                  <span
                    className="
                      bg-red-500
                      text-white
                      text-xs
                      font-bold
                      rounded-full
                      min-w-5
                      h-5
                      px-1
                      flex
                      items-center
                      justify-center
                    "
                  >
                    {unreadCount}
                  </span>
                )}
            </button>
          ))}

          {/* ==================================================
              LANGUAGE
              ================================================== */}

          <div
            className="
              px-1
              pt-4
              mt-4
              border-t
            "
          >
            <p
              className="
                text-xs
                font-semibold
                text-gray-500
                mb-2
              "
            >
              {t.language}
            </p>

            <select
              value={language}
              onChange={(e) =>
                handleLanguageChange(
                  e.target.value as Language
                )
              }
              className="
                w-full
                px-3
                py-2
                rounded-lg
                border
                border-gray-200
                text-sm
                bg-white
                text-gray-700
                outline-none
                focus:border-green-500
                focus:ring-2
                focus:ring-green-100
              "
            >
              <option value="en">
                🇬🇧 {t.english}
              </option>

              <option value="te">
                🇮🇳 {t.telugu}
              </option>

              <option value="hi">
                🇮🇳 {t.hindi}
              </option>
            </select>
          </div>

          {/* ==================================================
              LOGOUT
              ================================================== */}

          <button
            onClick={handleLogout}
            className="
              w-full
              flex
              items-center
              justify-center
              gap-3
              px-4
              py-3
              mt-6
              rounded-xl
              bg-red-600
              hover:bg-red-700
              text-white
              transition
            "
          >
            🚪 {t.logout}
          </button>
        </div>
      </div>

      {/* ====================================================
          MOBILE MORE MENU
          ==================================================== */}

      {showMore && (
        <div
          className="
            md:hidden
            fixed
            bottom-[72px]
            left-2
            right-2
            bg-white
            rounded-2xl
            shadow-2xl
            border
            border-gray-200
            z-[60]
            p-3
          "
        >
          <div className="grid grid-cols-2 gap-2">
            {mobileMoreMenus.map((menu) => (
              <button
                key={menu.id}
                onClick={() => handleMenuClick(menu.id)}
                className={`
                  flex
                  items-center
                  gap-2
                  px-3
                  py-3
                  rounded-xl
                  text-sm
                  font-medium
                  transition
                  ${
                    active === menu.id
                      ? "bg-green-600 text-white"
                      : "bg-gray-50 text-gray-700 hover:bg-green-50"
                  }
                `}
              >
                <span className="text-lg">
                  {menu.icon}
                </span>

                <span className="truncate">
                  {menu.label}
                </span>
              </button>
            ))}
          </div>

          {/* LANGUAGE */}

          <div className="border-t mt-3 pt-3">
            <p className="text-xs font-semibold text-gray-500 mb-2">
              {t.language}
            </p>

            <select
              value={language}
              onChange={(e) =>
                handleLanguageChange(
                  e.target.value as Language
                )
              }
              className="
                w-full
                px-3
                py-2
                rounded-lg
                border
                border-gray-200
                text-sm
                bg-white
                text-gray-700
                outline-none
              "
            >
              <option value="en">
                🇬🇧 {t.english}
              </option>

              <option value="te">
                🇮🇳 {t.telugu}
              </option>

              <option value="hi">
                🇮🇳 {t.hindi}
              </option>
            </select>
          </div>

          {/* LOGOUT */}

          <button
            onClick={handleLogout}
            className="
              w-full
              flex
              items-center
              justify-center
              gap-2
              px-3
              py-2.5
              mt-3
              rounded-xl
              bg-red-600
              hover:bg-red-700
              text-white
              text-sm
              transition
            "
          >
            🚪 {t.logout}
          </button>
        </div>
      )}

      {/* ====================================================
          MOBILE BOTTOM NAVIGATION
          ==================================================== */}

      <div
        className="
          md:hidden
          fixed
          bottom-0
          left-0
          right-0
          w-full
          bg-white
          border-t
          shadow-lg
          z-50
        "
      >
        <div
          className="
            w-full
            grid
            grid-cols-6
            items-center
            py-2
            px-1
          "

        >
          {mobileMainMenus.map((menu) => (
            <button
              key={menu.id}
              onClick={() => handleMenuClick(menu.id)}
              className={`
                min-w-0
                flex
                flex-col
                items-center
                justify-center
                gap-0.5
                px-1
                py-1
                rounded-lg
                transition
                ${
                  active === menu.id
                    ? "text-green-600"
                    : "text-gray-500"
                }
              `}
            >
              <div className="relative">
                <span className="text-lg leading-none">
                  {menu.icon}
                </span>

                {/* Notification Badge */}

                {menu.id === "notifications" &&
                  unreadCount > 0 && (
                    <span
                      className="
                        absolute
                        -top-2
                        -right-2
                        bg-red-500
                        text-white
                        text-[8px]
                        font-bold
                        rounded-full
                        min-w-3.5
                        h-3.5
                        px-0.5
                        flex
                        items-center
                        justify-center
                      "
                    >
                      {unreadCount > 99
                        ? "99+"
                        : unreadCount}
                    </span>
                  )}
              </div>

              <span
                className="
                  text-[9px]
                  font-medium
                  whitespace-nowrap
                  max-w-full
                  overflow-hidden
                  text-ellipsis
                "
              >
                {menu.id === "irrigation"
                  ? language === "te"
                    ? "షెడ్యూల్"
                    : language === "hi"
                    ? "शेड्यूल"
                    : "Schedule"
                  : menu.id === "history"
                  ? language === "te"
                    ? "చరిత్ర"
                    : language === "hi"
                    ? "इतिहास"
                    : "History"
                  : menu.label}
              </span>
            </button>
          ))}

          {/* MORE */}

          <button
            onClick={() => setShowMore(!showMore)}
            className={`
              min-w-0
              flex
              flex-col
              items-center
              justify-center
              gap-0.5
              px-1
              py-1
              rounded-lg
              transition
              ${
                showMore ||
                mobileMoreMenus.some(
                  (menu) => menu.id === active
                )
                  ? "text-green-600"
                  : "text-gray-500"
              }
            `}
          >
            <span className="text-lg leading-none">
              ⋯
            </span>

            <span className="text-[9px] font-medium">
              {language === "te"
                ? "మరిన్ని"
                : language === "hi"
                ? "और"
                : "More"}
            </span>
          </button>
        </div>
      </div>
    </>
  );
}