"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import dynamic from "next/dynamic";
import Select from "react-select";
import { State, City } from "country-state-city";


import api from "../lib/api";

import { crops } from "../data/crops";
import { countries } from "../data/countries";
import { villages } from "../data/villages";

const MapPicker = dynamic(
  () => import("../components/MapPicker"),
  {
    ssr: false,
  }
);

export default function FieldsPage() {

  const router = useRouter();

  const [fields, setFields] = useState<any[]>([]);
  const [editId, setEditId] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({

    fieldName: "",
    cropType: "",
    soilType: "",
    area: "",

    country: "India",
    state: "",
    district: "",
    village: "",

    latitude: "",
    longitude: "",

    sensorId: "",

    image: "",

  });

  /* ----------------------------- OPTIONS ----------------------------- */

  const cropOptions = crops.map((crop) => ({
    value: crop,
    label: crop,
  }));

  const countryOptions = countries.map((country) => ({
    value: country,
    label: country,
  }));

  const stateOptions = State.getStatesOfCountry("IN").map((state) => ({
    value: state.isoCode,
    label: state.name,
  }));

  const districtOptions =
    formData.state === ""
      ? []
      : City.getCitiesOfState("IN", formData.state).map((city) => ({
          value: city.name,
          label: city.name,
        }));

  const villageOptions =
    villages[formData.district]?.map((village) => ({
      value: village,
      label: village,
    })) || [];

  /* --------------------------- API CALLS ----------------------------- */

  const fetchFields = async () => {

    try {

      const res = await api.get("/fields");

      setFields(res.data.data);

    } catch (error) {

      console.log(error);

    }

  };

  const searchLocation = async () => {
  if (
    !formData.country ||
    !formData.state ||
    !formData.district ||
    !formData.village
  ) {
    alert("Please enter the complete location.");
    return;
  }

  try {
    const location = `${formData.village}, ${formData.district}, ${formData.state}, ${formData.country}`;

    const res = await axios.get(
      "https://nominatim.openstreetmap.org/search",
      {
        params: {
          q: location,
          format: "json",
          limit: 1,
          addressdetails: 1,
        },
        headers: {
          "Accept-Language": "en",
        },
      }
    );

    if (res.data.length === 0) {
      alert("Location not found. Please check the location name.");
      return;
    }

    const result = res.data[0];

    setFormData((prev) => ({
      ...prev,
      latitude: result.lat,
      longitude: result.lon,
    }));

  } catch (error) {
    console.log("Location search error:", error);
    alert("Unable to find the location. Please try again.");
  }
};



  useEffect(() => {
    fetchFields();
  })

  

  /* ---------------------------- HANDLERS ---------------------------- */

  const handleChange = (

    e: React.ChangeEvent<HTMLInputElement>

  ) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };
  const handleDelete = async (id: string) => {

  if (!confirm("Delete this field?")) return;

  try {

    await api.delete(`/fields/${id}`);

    alert("Field Deleted Successfully");

    fetchFields();

  } catch (error: any) {

    alert(error.response?.data?.message || "Delete Failed");

  }

};

const handleSubmit = async (

  e: React.FormEvent<HTMLFormElement>

) => {

  e.preventDefault();

  try {

    if (isEditing) {

      await api.put(`/fields/${editId}`, formData);

      alert("Field Updated Successfully");

      setIsEditing(false);

      setEditId("");

    } else {

      await api.post("/fields", formData);

      alert("Field Registered Successfully");

    }

    setFormData({

      fieldName: "",
      cropType: "",
      soilType: "",
      area: "",

      country: "India",
      state: "",
      district: "",
      village: "",

      latitude: "",
      longitude: "",

      sensorId: "",

      image: "",

    });

    fetchFields();

    router.push("/dashboard");

  } catch (error: any) {

    alert(error.response?.data?.message || "Something went wrong");

  }

};

return (

<div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-100">

  {/* Hero Section */}

  <div className="bg-gradient-to-r from-green-700 via-emerald-600 to-lime-500">

    <div className="max-w-7xl mx-auto px-10 py-14 text-white">

      <h1 className="text-5xl font-extrabold">

        🌾 Register Agricultural Field

      </h1>

      <p className="mt-5 text-lg text-green-100 max-w-3xl leading-8">

        Register your farmland to receive AI-powered irrigation
        recommendations, live weather monitoring and smart farming insights.

      </p>

    </div>

  </div>

  <div className="max-w-7xl mx-auto px-8 py-10">

    {/* Statistics */}

    <div className="grid md:grid-cols-4 gap-6 mb-10">

      <div className="bg-white rounded-3xl shadow-xl p-6">

        <p className="text-5xl">🌾</p>

        <p className="text-gray-500 mt-4">

          Registered Fields

        </p>

        <h2 className="text-4xl font-bold text-green-700">

          {fields.length}

        </h2>

      </div>

      <div className="bg-white rounded-3xl shadow-xl p-6">

        <p className="text-5xl">🌱</p>

        <p className="text-gray-500 mt-4">

          Crop Types

        </p>

        <h2 className="text-4xl font-bold text-green-700">

          {new Set(fields.map((f:any)=>f.cropType)).size}

        </h2>

      </div>

      <div className="bg-white rounded-3xl shadow-xl p-6">

        <p className="text-5xl">📍</p>

        <p className="text-gray-500 mt-4">

          Locations

        </p>

        <h2 className="text-4xl font-bold text-green-700">

          {fields.length}

        </h2>

      </div>

      <div className="bg-white rounded-3xl shadow-xl p-6">

        <p className="text-5xl">🤖</p>

        <p className="text-gray-500 mt-4">

          AI Ready

        </p>

        <h2 className="text-4xl font-bold text-green-700">

          100%

        </h2>

      </div>

    </div>

    {/* Registration Card */}

    <div className="bg-white rounded-[30px] shadow-2xl border border-green-100 overflow-hidden">

      <div className="bg-gradient-to-r from-green-600 to-emerald-500 px-8 py-6">

        <h2 className="text-3xl font-bold text-white">

          🌿 Field Information

        </h2>

        <p className="text-green-100 mt-2">

          Fill all details carefully.

        </p>

      </div>

      <form

        onSubmit={handleSubmit}

        className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8"

      >
        {/* ================= FIELD NAME ================= */}

<div>
  <label className="block font-semibold mb-2">
    🌾 Field Name
  </label>

  <input
    type="text"
    name="fieldName"
    value={formData.fieldName}
    onChange={handleChange}
    placeholder="South Farm"
    className="w-full border-2 border-gray-200 rounded-xl p-4 focus:border-green-500 outline-none"
    required
  />
</div>

{/* ================= CROP ================= */}

<div>

<label className="block font-semibold mb-2">
🌱 Crop Type
</label>

<Select
  instanceId="crop-select"
  inputId="crop-select"
  options={cropOptions}
  placeholder="Search Crop..."
  isSearchable
  value={
    cropOptions.find(
      (option) => option.value === formData.cropType
    ) || null
  }
  onChange={(selected) => {
    setFormData((prev) => ({
      ...prev,
      cropType: selected ? selected.value : "",
    }));
  }}
/>

</div>

{/* ================= SOIL ================= */}

<div>

<label className="block font-semibold mb-2">
🟤 Soil Type
</label>

<input
type="text"
name="soilType"
value={formData.soilType}
onChange={handleChange}
placeholder="Black Soil"
className="w-full border-2 border-gray-200 rounded-xl p-4 focus:border-green-500 outline-none"
required
/>

</div>

{/* ================= AREA ================= */}

<div>

<label className="block font-semibold mb-2">
📏 Area (Acres)
</label>

<input
type="number"
name="area"
value={formData.area}
onChange={handleChange}
placeholder="2.5"
className="w-full border-2 border-gray-200 rounded-xl p-4 focus:border-green-500 outline-none"
required
/>

</div>
{/* ================= COUNTRY ================= */}

<div>

<label className="block font-semibold mb-2">
🌍 Country
</label>

<Select
instanceId="country-select"
inputId="country-select"
options={countryOptions}
placeholder="Search Country..."
isSearchable
value={countryOptions.find(
(option)=>option.value===formData.country
)}
onChange={(selected)=>
setFormData({
...formData,
country:selected?.value || ""
})
}
/>

</div>

{/* ================= STATE ================= */}

<div>

<label className="block font-semibold mb-2">
🏛 State
</label>

<Select
instanceId="state-select"
inputId="state-select"
options={stateOptions}
placeholder="Search State..."
isSearchable
value={stateOptions.find(
(option)=>option.value===formData.state
)}
onChange={(selected)=>
setFormData({
...formData,
state:selected?.value || "",
district:"",
village:""
})
}
/>

</div>

{/* ================= DISTRICT ================= */}

<div>

<label className="block font-semibold mb-2">
📍 District
</label>

<Select
instanceId="district-select"
inputId="district-select"
options={districtOptions}
placeholder="Search District..."
isSearchable
value={districtOptions.find(
(option)=>option.value===formData.district
)}
onChange={(selected)=>
setFormData({
...formData,
district:selected?.value || "",
village:""
})
}
/>

</div>

{/* ================= VILLAGE ================= */}

<div>

<label className="block font-semibold mb-2">
🏡 Village
</label>

<Select
instanceId="village-select"
inputId="village-select"
options={villageOptions}
placeholder="Search Village..."
isSearchable
value={villageOptions.find(
(option)=>option.value===formData.village
)}
onChange={(selected)=>
setFormData({
...formData,
village:selected?.value || ""
})
}
/>

</div>

{/* ================= LOCATION SEARCH ================= */}

<div className="md:col-span-2">

  <label className="block font-semibold mb-2">
    📍 Find Your Field Location
  </label>

  <p className="text-sm text-gray-500 mb-4">
    Enter your location and search for it. Then click the exact
    location of your agricultural field on the map.
  </p>

  <button
    type="button"
    onClick={searchLocation}
    className="mb-5 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold"
  >
    🔍 Find Location
  </button>

  <MapPicker
    latitude={formData.latitude}
    longitude={formData.longitude}
    setLatitude={(value) =>
      setFormData((prev) => ({
        ...prev,
        latitude: value,
      }))
    }
    setLongitude={(value) =>
      setFormData((prev) => ({
        ...prev,
        longitude: value,
      }))
    }
  />

</div>


{/* ================= LATITUDE ================= */}

<div>

<label className="block font-semibold mb-2">
🌐 Latitude
</label>

<input
type="text"
name="latitude"
value={formData.latitude}
readOnly
placeholder="Auto Generated"
className="w-full border-2 border-gray-200 rounded-xl p-4 bg-gray-100"
/>

</div>

{/* ================= LONGITUDE ================= */}

<div>

<label className="block font-semibold mb-2">
📍 Longitude
</label>

<input
type="text"
name="longitude"
value={formData.longitude}
readOnly
placeholder="Auto Generated"
className="w-full border-2 border-gray-200 rounded-xl p-4 bg-gray-100"
/>

</div>

{/* ================= SENSOR ID ================= */}

<div>

  <label className="block font-semibold mb-2">
    📡 Sensor ID
  </label>

  <input
    type="text"
    name="sensorId"
    value={formData.sensorId}
    onChange={handleChange}
    placeholder="Example: SENSOR-001"
    className="w-full border-2 border-gray-200 rounded-xl p-4 focus:border-green-500 outline-none"
    required
  />

  <p className="text-sm text-gray-500 mt-2">
    Enter the unique ID of the soil moisture sensor installed in this field.
  </p>

</div>

{/* ================= IMAGE ================= */}

<div className="md:col-span-2">

<label className="block font-semibold mb-2">
🖼 Upload Field Image
</label>

<input
type="file"
accept="image/*"
className="w-full border-2 border-dashed border-green-300 rounded-xl p-5 bg-green-50"
/>

<p className="text-sm text-gray-500 mt-2">
Upload an image of your agricultural field.
</p>

</div>

{/* ================= SUBMIT BUTTON ================= */}

<div className="md:col-span-2">

<button
type="submit"
className="w-full bg-gradient-to-r from-green-600 via-emerald-600 to-lime-500 hover:scale-[1.02] duration-300 text-white text-lg font-bold py-4 rounded-2xl shadow-xl"
>

{isEditing ? "✏ Update Field" : "🌾 Register Field"}

</button>

</div>

</form>

</div>

{/* ================= REGISTERED FIELDS ================= */}

<div className="mt-14">

<div className="flex justify-between items-center mb-8">

<div>

<h2 className="text-4xl font-bold text-green-700">

🌾 My Registered Fields

</h2>

<p className="text-gray-500 mt-2">

Manage your agricultural fields.

</p>

</div>

<div className="bg-green-600 text-white px-6 py-3 rounded-2xl font-bold shadow">

{fields.length} Fields

</div>

</div>

<div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

{fields.map((field:any)=>(

<div
key={field._id}
className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl duration-300"
>

<img
src={
field.image ||
"https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200"
}
className="w-full h-52 object-cover"
/>

<div className="p-6">

<h2 className="text-2xl font-bold text-green-700">

{field.fieldName}
</h2>

<div className="mt-5 space-y-2">

<p>🌱 <b>Crop:</b> {field.cropType}</p>

<p>🌍 <b>Soil:</b> {field.soilType}</p>

<p>📏 <b>Area:</b> {field.area} Acres</p>

<p>

📍 <b>Location:</b>

{" "}

{field.village},

{" "}

{field.district}

</p>

</div>

<div className="grid grid-cols-3 gap-3 mt-7">

<button
className="bg-blue-600 text-white rounded-xl py-2"
>

View

</button>

<button
className="bg-yellow-500 text-white rounded-xl py-2"
>

Edit

</button>

<button
onClick={()=>handleDelete(field._id)}
className="bg-red-600 text-white rounded-xl py-2"
>

Delete

</button>

</div>

</div>

</div>

))}

</div>

</div>

</div>

</div>

);
}
