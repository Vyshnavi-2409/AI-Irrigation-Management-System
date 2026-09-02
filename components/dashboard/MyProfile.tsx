"use client";

import {
  translations,
  Language,
} from "@/app/lib/translations";


interface MyProfileProps {
  user: any;
  language?: Language;
}


export default function MyProfile({
  user,
  language = "en",
}: MyProfileProps) {

  const t = translations[language];


  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">

      {/* ================= HEADER ================= */}

      <h2 className="text-3xl font-bold text-green-700 mb-8">
        👤 {t.myProfile}
      </h2>


      {/* ================= PROFILE DETAILS ================= */}

      <div className="grid md:grid-cols-2 gap-6">

        {/* FULL NAME */}

        <div>
          <label className="font-semibold text-gray-500">
            {t.fullName}
          </label>

          <div className="mt-2 border rounded-xl p-3 bg-gray-50">
            {user?.name || "N/A"}
          </div>
        </div>


        {/* EMAIL */}

        <div>
          <label className="font-semibold text-gray-500">
            {t.email}
          </label>

          <div className="mt-2 border rounded-xl p-3 bg-gray-50">
            {user?.email || "N/A"}
          </div>
        </div>


        {/* PHONE */}

        <div>
          <label className="font-semibold text-gray-500">
            {t.phoneNumber}
          </label>

          <div className="mt-2 border rounded-xl p-3 bg-gray-50">
            {user?.phone || "N/A"}
          </div>
        </div>


        {/* VILLAGE */}

        <div>
          <label className="font-semibold text-gray-500">
            {t.village}
          </label>

          <div className="mt-2 border rounded-xl p-3 bg-gray-50">
            {user?.village || "N/A"}
          </div>
        </div>


        {/* DISTRICT */}

        <div>
          <label className="font-semibold text-gray-500">
            {t.district}
          </label>

          <div className="mt-2 border rounded-xl p-3 bg-gray-50">
            {user?.district || "N/A"}
          </div>
        </div>


        {/* STATE */}

        <div>
          <label className="font-semibold text-gray-500">
            {t.state}
          </label>

          <div className="mt-2 border rounded-xl p-3 bg-gray-50">
            {user?.state || "N/A"}
          </div>
        </div>

      </div>


      {/* ================= EDIT BUTTON ================= */}

      <button
        className="
          mt-8
          bg-green-600
          hover:bg-green-700
          text-white
          px-6
          py-3
          rounded-xl
          transition
        "
      >
        {t.editProfile}
      </button>

    </div>
  );
}