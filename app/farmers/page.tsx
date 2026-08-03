"use client";

import { useState, useEffect } from "react";
import api from "../lib/api";

export default function FarmersPage() {
  const [farmers, setFarmers] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    farmerName: "",
    email: "",
    phone: "",
    village: "",
    district: "",
    state: "",
    farmSize: "",
    cropType: "",
    fieldName: "",
    sensorID: "",
    soilType: "",
    irrigationMethod: "",
  });

  const fetchFarmers = async () => {
    try {
      const res = await api.get("/farmers");
      setFarmers(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchFarmers();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleDelete = async (id: string) => {

  const confirmDelete = confirm("Are you sure you want to delete this farmer?");

  if (!confirmDelete) return;

  try {
    await api.delete(`/farmers/${id}`);

    alert("Farmer Deleted Successfully 🗑️");

    fetchFarmers();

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
    await api.put(`/farmers/${editId}`, formData);

    alert("Farmer Updated Successfully 🌱");

    setIsEditing(false);
    setEditId("");
  } else {
    await api.post("/farmers", formData);

    alert("Farmer Added Successfully 🌱");
  }

  setFormData({
    farmerName: "",
    email: "",
    phone: "",
    village: "",
    district: "",
    state: "",
    farmSize: "",
    cropType: "",
    fieldName: "",
    sensorID: "",
    soilType: "",
    irrigationMethod: "",
  });

  fetchFarmers();

} catch (error: any) {
  alert(error.response?.data?.message || "Failed");
}
  };
  const [editId, setEditId] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-green-700 mb-8">
        👨‍🌾 Farmer Management
      </h1>

      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >

          <input
            type="text"
            name="farmerName"
            placeholder="Farmer Name"
            value={formData.farmerName}
            onChange={handleChange}
            required
            className="border rounded-lg p-3"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="border rounded-lg p-3"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            className="border rounded-lg p-3"
          />

          <input
            type="text"
            name="village"
            placeholder="Village"
            value={formData.village}
            onChange={handleChange}
            required
            className="border rounded-lg p-3"
          />

          <input
            type="text"
            name="district"
            placeholder="District"
            value={formData.district}
            onChange={handleChange}
            required
            className="border rounded-lg p-3"
          />

          <input
            type="text"
            name="state"
            placeholder="State"
            value={formData.state}
            onChange={handleChange}
            required
            className="border rounded-lg p-3"
          />

          <input
            type="number"
            name="farmSize"
            placeholder="Farm Size (Acres)"
            value={formData.farmSize}
            onChange={handleChange}
            required
            className="border rounded-lg p-3"
          />

          <input
            type="text"
            name="cropType"
            placeholder="Crop Type"
            value={formData.cropType}
            onChange={handleChange}
            required
            className="border rounded-lg p-3"
          />
          <input
            type="text"
            name="fieldName"
            placeholder="Field Name"
            value={formData.fieldName}
            onChange={handleChange}
            className="border rounded-lg p-3"
            required
            />

          <input
            type="text"
            name="sensorID"
            placeholder="SensorID (Example: SM-001)"
            value={formData.sensorID}
            onChange={handleChange}
            className="border rounded-lg p-3"
            required
          />

          <input
            type="text"
            name="soilType"
            placeholder="Soil Type"
            value={formData.soilType}
            onChange={handleChange}
            required
            className="border rounded-lg p-3"
          />

          <input
            type="text"
            name="irrigationMethod"
            placeholder="Irrigation Method"
            value={formData.irrigationMethod}
            onChange={handleChange}
            required
            className="border rounded-lg p-3"
          />

          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg md:col-span-2"
          >
            {isEditing ? "Update Farmer" : "Add Farmer"}
          </button>



        </form>

      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">

        <h2 className="text-2xl font-bold mb-4">
          Farmers List
        </h2>

        <table className="w-full border-collapse">

          <thead>
            <tr className="bg-green-600 text-white">
              <th className="p-3">Name</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Village</th>
              <th className="p-3">Farm Size</th>
              <th className="p-3">Crop</th>
              <th className="p-3">Field Name</th>
              <th className="p-3">Sensor ID</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {farmers.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center p-6 text-gray-500">
                  No Farmers Found
                </td>
              </tr>
            ) : (
              farmers.map((farmer: any) => (
                <tr key={farmer._id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{farmer.farmerName}</td>
                  <td className="p-3">{farmer.phone}</td>
                  <td className="p-3">{farmer.village}</td>
                  <td className="p-3">{farmer.farmSize}</td>
                  <td className="p-3">{farmer.cropType}</td>
                  <td className="p-3">{farmer.fieldName}</td>
                  <td className="p-3">{farmer.sensorID}</td>
                  <td className="p-3 space-x-2">

                    <button
                      onClick={() => {
                        setFormData({
                          farmerName: farmer.farmerName,
                          email: farmer.email,
                          phone: farmer.phone,
                          village: farmer.village,
                          district: farmer.district,
                          state: farmer.state,
                          farmSize: farmer.farmSize.toString(),
                          cropType: farmer.cropType,
                          fieldName: farmer.fieldName,
                          sensorID: farmer.sensorID,
                          soilType: farmer.soilType,
                          irrigationMethod: farmer.irrigationMethod,
                        });

                        setEditId(farmer._id);
                        setIsEditing(true);
                      }}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(farmer._id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>

                   </td>
                  
                </tr>
              ))
            )}
          </tbody>

        </table>

      </div>

    </div>
  );
}