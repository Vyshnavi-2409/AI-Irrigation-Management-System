"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import api from "@/app/lib/api";

import {
  translations,
  Language,
} from "@/app/lib/translations";


interface MyFieldsProps {
  language?: Language;
}


export default function MyFields({
  language = "en",
}: MyFieldsProps) {

  const router = useRouter();

  const t = translations[language];

  const [fields, setFields] =
    useState<any[]>([]);


  // ==========================================================
  // FETCH FIELDS
  // ==========================================================

  useEffect(() => {

    fetchFields();

  }, []);


  const fetchFields = async () => {

    try {

      const res =
        await api.get("/fields");

      setFields(
        res.data.data || []
      );

    } catch (err) {

      console.log(err);

    }

  };


  return (

    <div className="p-8">

      {/* ======================================================
          HEADER
          ====================================================== */}

      <div
        className="
          flex
          justify-between
          items-center
          mb-8
        "
      >

        <div>

          <h1
            className="
              text-3xl
              font-bold
              text-green-700
            "
          >

            🌾 {t.myFields}

          </h1>


          <p className="text-gray-500">

            {t.viewManageFields}

          </p>

        </div>


        {/* ADD FIELD */}

        <button
          onClick={() =>
            router.push("/fields")
          }
          className="
            bg-green-600
            hover:bg-green-700
            text-white
            px-6
            py-3
            rounded-xl
            shadow
            transition
          "
        >

          + {t.addField}

        </button>

      </div>


      {/* ======================================================
          NO FIELDS
          ====================================================== */}

      {fields.length === 0 ? (

        <div
          className="
            bg-white
            rounded-2xl
            shadow-lg
            p-10
            text-center
          "
        >

          <h2
            className="
              text-2xl
              font-bold
              text-gray-700
            "
          >

            {t.noFields}

          </h2>


          <p
            className="
              text-gray-500
              mt-3
            "
          >

            {t.addFirstField}

          </p>

        </div>

      ) : (

        /* ====================================================
           FIELD CARDS
           ==================================================== */

        <div
          className="
            grid
            md:grid-cols-2
            xl:grid-cols-3
            gap-6
          "
        >

          {fields.map(
            (field) => (

              <div
                key={field._id}
                className="
                  bg-white
                  rounded-2xl
                  shadow-lg
                  p-6
                  hover:shadow-xl
                  transition
                "
              >

                {/* FIELD NAME */}

                <h2
                  className="
                    text-2xl
                    font-bold
                    text-green-700
                  "
                >

                  {field.fieldName ||
                    "Field"}

                </h2>


                <div
                  className="
                    mt-5
                    space-y-3
                  "
                >

                  {/* CROP TYPE */}

                  <p>

                    🌱 <b>{t.cropType}:</b>{" "}

                    {field.cropType ||
                      "N/A"}

                  </p>


                  {/* FARM SIZE */}

                  <p>

                    📏 <b>{t.farmSize}:</b>{" "}

                    {field.farmSize ||
                      field.area ||
                      "N/A"}{" "}

                    {language === "en"
                      ? "Acres"
                      : language === "te"
                      ? "ఎకరాలు"
                      : "एकड़"}

                  </p>


                  {/* SOIL TYPE */}

                  <p>

                    🌍 <b>{t.soilType}:</b>{" "}

                    {field.soilType ||
                      "N/A"}

                  </p>


                  {/* SENSOR ID */}

                  <p>

                    📡 <b>{t.sensorId}:</b>{" "}

                    {field.sensorId ||
                      "N/A"}

                  </p>


                  {/* IRRIGATION */}

                  <p>

                    💧 <b>{t.irrigation}:</b>{" "}

                    {field.irrigationMethod ||
                      "N/A"}

                  </p>

                </div>


                {/* ==================================================
                    ACTION BUTTONS
                    ================================================== */}

                <div
                  className="
                    flex
                    gap-3
                    mt-6
                  "
                >

                  {/* VIEW */}

                  <button
                    onClick={() =>
                      router.push(
                        `/fields/${field._id}`
                      )
                    }
                    className="
                      flex-1
                      bg-blue-600
                      hover:bg-blue-700
                      text-white
                      py-2
                      rounded-lg
                      transition
                    "
                  >

                    {t.view}

                  </button>


                  {/* EDIT */}

                  <button
                    onClick={() =>
                      router.push(
                        `/fields`
                      )
                    }
                    className="
                      flex-1
                      bg-yellow-500
                      hover:bg-yellow-600
                      text-white
                      py-2
                      rounded-lg
                      transition
                    "
                  >

                    {t.edit}

                  </button>


                  {/* DELETE */}

                  <button
                    onClick={() =>
                      router.push(
                        `/fields`
                      )
                    }
                    className="
                      flex-1
                      bg-red-500
                      hover:bg-red-600
                      text-white
                      py-2
                      rounded-lg
                      transition
                    "
                  >

                    {t.delete}

                  </button>

                </div>

              </div>

            )
          )}

        </div>

      )}

    </div>

  );
}