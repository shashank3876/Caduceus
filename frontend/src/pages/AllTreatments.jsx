import React, { useState,useContext } from "react";
import {Web3Context} from "../context/Web3Context";
import {FaStethoscope} from "react-icons/fa";
import { useNavigate } from "react-router-dom";


const AllTreatments = () => {
  const {contract} = useContext(Web3Context);
  const [uid, setUid] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    setError("");
    setResults([]);
    if (!uid) {
      setError("Please enter a Patient UID.");
      return;
    }
    if(!contract){
      setError("Web3 contract is not initialized.");
      return;
    }

    try{
      setLoading(true);

      const treatmentIds = await contract.methods.getTreatmentGone(uid).call();

      if(treatmentIds.length === 0){
        setError("No treatments found for that Patient UID.");
        return;
      }

      const treatments = await Promise.all(
        treatmentIds.map(async (id) =>{
          const treatment = await contract.methods.treatments(id).call();
          return{
            treatmentId: treatment.treatment_Id?.toString(),
            patientUID: treatment.patientUID?.toString()
          };
        })
      );

      setResults(treatments);

    }catch(err){
      console.error("Error fetching treatments:", err);
      setError("An error occurred while fetching treatments.");
      return;
    }finally{
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Patient Treatment History</h1>

      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
        <input
          type="number"
          placeholder="Enter Patient UID"
          value={uid}
          onChange={(e) => setUid(e.target.value)}
          className="px-4 py-2 rounded border w-full sm:w-auto flex-grow"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          Search
        </button>
      </form>

      {error && (
        <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">{error}</div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {results.map((treatment) => (
          <div
            key={treatment.treatmentId}
            onClick={() => navigate(`/view-treatments/${treatment.treatmentId}`)}
            className="bg-white shadow-md rounded-lg p-4 border border-gray-100"
          >
             <FaStethoscope className="text-5xl text-blue-500 mb-4" />
            <h2 className="text-lg font-semibold text-gray-700 mb-2">Treatment #{treatment.treatmentId}</h2>
            <p className="text-gray-600">
              <span className="font-medium">Patient UID:</span> {treatment.patientUID}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllTreatments;
