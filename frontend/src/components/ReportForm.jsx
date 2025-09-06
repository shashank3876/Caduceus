import React, { useState } from "react";
import axios from "axios";

const ReportForm = ({ onSubmit }) => {
  const [treatmentId, setTreatmentId] = useState("");
  const [file, setFile] = useState(null);
  const [uploading , setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) =>{
    const selected = e.target.files[0];
    if(selected && selected.type.startsWith("image/")){
      setFile(selected);
      setError("");
    }else{
      setError("Please upload a valid image file.");
      setFile(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!treatmentId || !file) {
      alert("Please fill in all required fields.");
      return;
    }

    try{
      setUploading(true);
      setError("");

      const formData = new FormData();
      formData.append("file", file);

      const pinataApiKey = process.env.REACT_APP_PINATA_API_KEY;
      const pinataSecretApiKey = process.env.REACT_APP_PINATA_API_SECRET;

      const res = await axios.post(
        "https://api.pinata.cloud/pinning/pinFileToIPFS",
        formData,{
          maxBodyLength: Infinity,
          headers: {
            "Content-Type": `multipart/form-data"; boundary=${formData._boundary}`,
            pinata_api_key: pinataApiKey,
            pinata_secret_api_key: pinataSecretApiKey,
          },

        });

      const ipfsHash = res.data.IpfsHash;

      const payload = {
        treatmentId: Number(treatmentId),
        reportCID: ipfsHash,
      }

      onSubmit(payload);

      setSuccess(true);
      setTreatmentId("");
      setFile(null);
      setTimeout(() => setSuccess(false), 3000);
    }catch(err){
      console.error("Error uploading file:", err);
      setError("Failed to upload file. Please try again.");
    }finally{
      setUploading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md max-w-lg mx-auto mt-10">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Add Report to Treatment</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Treatment ID</label>
          <input
            type="number"
            value={treatmentId}
            onChange={(e) => setTreatmentId(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter treatment ID"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Upload Report</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Submit Report
        </button>

        {success && (
          <p className="text-green-600 text-sm mt-2">Report submitted successfully!</p>
        )}
      </form>
    </div>
  );
};

export default ReportForm;
