import React, { useContext, useState } from "react";
import { Web3Context } from "../context/Web3Context";

const genderMap = {
  0: "Male",
  1: "Female",
  2: "Other",
};

const bloodTypeMap = {
  0: "A+",
  1: "A−",
  2: "B+",
  3: "B−",
  4: "AB+",
  5: "AB−",
  6: "O+",
  7: "O−",
};

const PatientDetails = () => {
  const { contract } = useContext(Web3Context);
  const [inputUID, setInputUID] = useState("");
  const [patient, setPatient] = useState(null);
  const [treatments, setTreatments] = useState([]);
  const [error, setError] = useState("");

  const formatDate = (timestamp) => {
    if (!timestamp) return "-";
    return new Date(Number(timestamp) * 1000).toLocaleDateString();
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!contract || !inputUID) return;

    try {
      const pat = await contract.methods.patientUIDS(inputUID).call();

      if (Number(pat.patient_Id) === 0) {
        setPatient(null);
        setError("No patient found with that UID.");
        return;
      }

      const parsed = {
        uid: pat.patientUID?.toString(),
        height: pat.height.toString(),
        weight: pat.weight.toString(),
        dob: formatDate(pat.dob),
        gender: genderMap[pat.gender] || "Unknown",
        bloodType: bloodTypeMap[pat.bloodType] || "Unknown",
      };

      const treatmentIds = await contract.methods.getTreatmentGone(inputUID).call();

      setPatient(parsed);
      setTreatments(treatmentIds);
      setError("");
    } catch (err) {
      console.error(err);
      setPatient(null);
      setTreatments([]);
      setError("Error fetching patient details.");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Search Patient Details</h1>

      <form onSubmit={handleSearch} className="mb-6">
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <input
            type="number"
            placeholder="Enter Patient UID"
            className="px-4 py-2 rounded-lg border w-full sm:w-auto flex-grow"
            value={inputUID}
            onChange={(e) => setInputUID(e.target.value)}
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Search
          </button>
        </div>
      </form>

      {error && (
        <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">{error}</div>
      )}

      {patient && (
        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Patient Information</h2>
          <ul className="space-y-2 text-gray-700">
            <li><span className="font-semibold">UID:</span> {patient.uid}</li>
            <li><span className="font-semibold">Height:</span> {patient.height} cm</li>
            <li><span className="font-semibold">Weight:</span> {patient.weight} kg</li>
            <li><span className="font-semibold">DOB:</span> {patient.dob}</li>
            <li><span className="font-semibold">Gender:</span> {patient.gender}</li>
            <li><span className="font-semibold">Blood Type:</span> {patient.bloodType}</li>
            <li>
              <span className="font-semibold">Treatments:</span>{" "}
              {treatments.length > 0 ? treatments.join(", ") : "No treatments found"}
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default PatientDetails;
