import React, { useState } from "react";

const DoctorForm = ({ onSubmit }) => {
  const [doctorUID, setDoctorUID] = useState("");
  const [doctorAddress, setDoctorAddress] = useState("");
  const [speciality, setSpeciality] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!doctorUID || !doctorAddress.trim() || !speciality.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    const formData = {
      doctorUID: Number(doctorUID),
      doctorAddress: doctorAddress.trim(),
      speciality: speciality.trim(),
    };

    onSubmit(formData);

    setSuccess(true);
    setDoctorUID("");
    setDoctorAddress("");
    setSpeciality("");

    setTimeout(() => setSuccess(false), 3000); // Hide message after 3s
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md max-w-lg mx-auto">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Register Doctor</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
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

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Doctor Address</label>
          <input
            type="text"
            value={doctorAddress}
            onChange={(e) => setDoctorAddress(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="0x..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Speciality</label>
          <input
            type="text"
            value={speciality}
            onChange={(e) => setSpeciality(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., Cardiology"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Submit
        </button>

        {success && (
          <p className="text-green-600 text-sm mt-2">Doctor registered successfully!</p>
        )}
      </form>
    </div>
  );
};

export default DoctorForm;
