"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/app/lib/api";

export default function MyFields() {
  const router = useRouter();
  const [fields, setFields] = useState<any[]>([]);

  useEffect(() => {
    fetchFields();
  }, []);

  const fetchFields = async () => {
    try {
      const res = await api.get("/fields");
      setFields(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-8">

      <div className="flex justify-between items-center mb-8">

        <div>
          <h1 className="text-3xl font-bold text-green-700">
            🌾 My Fields
          </h1>

          <p className="text-gray-500">
            View and manage your agricultural fields.
          </p>
        </div>

        <button
  onClick={() => router.push("/fields")}
  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl shadow"
>
  + Add Field
</button>

      </div>

      {fields.length === 0 ? (

        <div className="bg-white rounded-2xl shadow-lg p-10 text-center">

          <h2 className="text-2xl font-bold text-gray-700">
            No Fields Added
          </h2>

          <p className="text-gray-500 mt-3">
            Click <b>Add Field</b> to create your first agricultural field.
          </p>

        </div>

      ) : (

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {fields.map((field) => (

            <div
              key={field._id}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
            >

              <h2 className="text-2xl font-bold text-green-700">
                {field.fieldName || "Field"}
              </h2>

              <div className="mt-5 space-y-3">

                <p>
                  🌱 <b>Crop Type:</b> {field.cropType || "N/A"}
                </p>

                <p>
                  📏 <b>Farm Size:</b> {field.farmSize || field.area || "N/A"} Acres
                </p>

                <p>
                  🌍 <b>Soil Type:</b> {field.soilType || "N/A"}
                </p>

                <p>
                  📡 <b>Sensor ID:</b> {field.sensorId || "N/A"}
                </p>

                <p>
                  💧 <b>Irrigation:</b> {field.irrigationMethod || "N/A"}
                </p>

              </div>

              <div className="flex gap-3 mt-6">

  <button
  onClick={() => router.push(`/fields/${field._id}`)}
  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
>
  View
</button>

  <button
    onClick={() => router.push("/fields")}
    className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg"
  >
    Edit
  </button>

  <button
    onClick={() => router.push("/fields")}
    className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg"
  >
    Delete
  </button>

</div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}