import React from "react";

const DoctorList = ({ doctors }) => {
  return (
    <div className="space-y-4">
      {doctors.map((doc, index) => (
        <div
          key={index}
          className="bg-white p-4 rounded-xl shadow hover:shadow-md transition"
        >
          <p><span className="font-semibold">Doctor UID:</span> {doc.doctorUID}</p>
          <p><span className="font-semibold">Address:</span> {doc.doctorAddress}</p>
          <p><span className="font-semibold">Speciality:</span> {doc.speciality}</p>
        </div>
      ))}
    </div>
  );
};

export default DoctorList;
