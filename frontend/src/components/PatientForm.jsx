import React, { useState } from "react";

const PatientForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    patientUID: "",
    weight: "",
    height: "",
    gender: "",
    dob: "",
    bloodType: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { patientUID, weight, height, gender, dob, bloodType } = formData;

    if (!patientUID || !weight || !height || !gender || !dob || !bloodType) {
      alert("Please fill in all fields.");
      return;
    }

    const timestamp = Math.floor(new Date(dob).getTime() / 1000); // Convert DOB to UNIX timestamp
    //1997-07-21

    const payload = {
      ...formData,
      patientUID: Number(patientUID),
      weight: Number(weight),
      height: Number(height),
      gender: Number(gender),
      dob: timestamp,
      bloodType: Number(bloodType),
    };

    onSubmit(payload);
    setSuccess(true);

    setFormData({
      patientUID: "",
      weight: "",
      height: "",
      gender: "",
      dob: "",
      bloodType: "",
    });

    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md max-w-xl mx-auto">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Register Patient
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Patient UID
          </label>
          <input
            type="number"
            name="patientUID"
            value={formData.patientUID}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter UID"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Weight (kg)
            </label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 70"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Height (cm)
            </label>
            <input
              type="number"
              name="height"
              value={formData.height}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 175"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Gender
          </label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select gender</option>
            <option value="0">Male</option>
            <option value="1">Female</option>
            <option value="2">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Date of Birth
          </label>
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Blood Type
          </label>
          <select
            name="bloodType"
            value={formData.bloodType}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select blood type</option>
            <option value="0">A+</option>
            <option value="1">A-</option>
            <option value="2">B+</option>
            <option value="3">B-</option>
            <option value="4">AB+</option>
            <option value="5">AB-</option>
            <option value="6">O+</option>
            <option value="7">O-</option>
          </select>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Submit
        </button>

        {success && (
          <p className="text-green-600 text-sm mt-2">
            Patient registered successfully!
          </p>
        )}
      </form>
    </div>
  );
};

export default PatientForm;
