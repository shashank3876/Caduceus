import React from "react";

const PatientList = ({ patients }) => {
  return (
    <div className="space-y-4">
      {patients.map((pat, index) => (
        <div
          key={index}
          className="bg-white p-4 rounded-xl shadow hover:shadow-md transition"
        >
          <p><span className="font-semibold">Patient UID:</span> {pat.patientUID}</p>
        </div>
      ))}
    </div>
  );
};

export default PatientList;
