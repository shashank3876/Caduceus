import React, { useState } from "react";

const TreatmentForm = ({ onSubmit }) => {
  const [patientUID, setPatientUID] = useState("");
  const [success, setSuccess] = useState(false);
  const [treatmentId, setTreatmentId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!patientUID) {
      alert("Patient UID is required.");
      return;
    }

    const payload = {
      patientUID: Number(patientUID),
    };

    const returnId = await onSubmit(payload);
    const parsedId = typeof returnId === "bigint" ? Number(returnId) : returnId.toString();
   
  
    setTreatmentId(parsedId);
    setPatientUID("");
    setSuccess(true);

    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md max-w-lg mx-auto">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Create Treatment</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Patient UID</label>
          <input
            type="number"
            value={patientUID}
            onChange={(e) => setPatientUID(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter patient UID"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Submit
        </button>

        {success && (
          <p className="text-green-600 text-sm mt-2">Treatment created successfully!</p>
        )}
      </form>

      {treatmentId && (
        <div className="mt-4 text-sm text-gray-700">
          Mock Treatment ID: <span className="font-bold">{treatmentId}</span>
        </div>
      )}
    </div>
  );
};

export default TreatmentForm;
