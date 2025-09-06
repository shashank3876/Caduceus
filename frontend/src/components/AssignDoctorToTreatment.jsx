import React, { useState } from "react";

const AssignDoctorToTreatment = ({ onSubmit }) => {
  const [treatmentId, setTreatmentId] = useState("");
  const [doctorUID, setDoctorUID] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!treatmentId || !doctorUID) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      const payload = {
        treatmentId: Number(treatmentId),
        doctorUID: Number(doctorUID),
      };

      onSubmit(payload);

      setTreatmentId("");
      setDoctorUID("");
      setSuccess(true);

      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error("Error assigning doctor to treatment:", err);
      alert("An error occurred while assigning the doctor.");
      return;
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md max-w-lg mx-auto">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Add Doctor to Treatment
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Treatment ID
          </label>
          <input
            type="number"
            value={treatmentId}
            onChange={(e) => setTreatmentId(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter Treatment ID"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Doctor UID</label>
          <input
            type="number"
            value={doctorUID}
            onChange={(e) => setDoctorUID(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter UID"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Submit
        </button>

        {success && (
          <p className="text-green-600 text-sm mt-2">
            Doctor Added to Treatment successfully
          </p>
        )}
      </form>
    </div>
  );
};

export default AssignDoctorToTreatment;
