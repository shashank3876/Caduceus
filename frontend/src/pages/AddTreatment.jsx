import React, { useContext } from "react";
import TreatmentForm from "../components/TreatmentForm";
import ReportForm from "../components/ReportForm";
import AssignDoctorToTreatment from "../components/AssignDoctorToTreatment";
import { Web3Context } from "../context/Web3Context";



const AddTreatment = () => {
  const { contract, account } = useContext(Web3Context);
  
  const handleTreatmentSubmit = async (data) => {
    
    try{
      if(!contract || !account || account.length === 0){
        console.error("Web3 not initialized or wallet not connected.");
        return;
      }
      const { patientUID } = data;
      const res = await contract.methods.addTreatment(patientUID).send({from: account});
      console.log("Treatment added successfully:", res.events.treatmentAdded.returnValues.treatId);
      return res.events.treatmentAdded.returnValues.treatId;

    }catch(error){
      console.error("Error adding treatment:", error);
      alert("Failed to add treatment. Please try again.");
    }
  };

  const handleAssignDoctor = async (data) => {
    try{
      if(!contract || !account || account.length === 0){
        console.error("Web3 not initialized or wallet not connected.");
        return;
      }
      const { treatmentId,doctorUID } = data;
      const res = await contract.methods.addDoctorToTreatment(treatmentId,doctorUID).send({from: account});
      alert("Doctor added to treatment successfully.");

    }catch(error){
      console.error("Error adding doctor to treatment:", error);
      alert("Something went wrong. Please try again.");
    }

  };

  const handleReportSubmit = async (data) => {
     try{
      if(!contract || !account || account.length === 0){
        console.error("Web3 not initialized or wallet not connected.");
        return;
      }
      const { treatmentId,reportCID } = data;
      const res = await contract.methods.addReportTreat(treatmentId,reportCID).send({from: account});
      alert("Report added successfully.");

    }catch(error){
      console.error("Error adding report:", error);
      alert("Failed to add report. Please try again.");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Add Treatment</h1>
      <TreatmentForm onSubmit={handleTreatmentSubmit} />
      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Add Doctor to Treatment</h2>
        <AssignDoctorToTreatment onSubmit={handleAssignDoctor} />
      </div>
      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Add Report</h2>
        <ReportForm onSubmit={handleReportSubmit} />
      </div>
    </div>
  );
};

export default AddTreatment;
