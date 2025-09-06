import React,{useContext} from "react";
import PatientForm from "../components/PatientForm";
import { Web3Context } from "../context/Web3Context";

const AddPatient = () => {
  const { contract, account, isConnected } = useContext(Web3Context);
  const handlePatientSubmit = async (formData) => {
    if(!isConnected){
      alert("Please connect your wallet first.");
      return;
    }
    const {patientUID,weight,height,gender,dob,bloodType} = formData;
    try{
      await contract.methods.addPatient(
        Number(patientUID),
        Number(weight),
        Number(height),
        Number(gender),
        Number(dob),
        Number(bloodType)
      ).send({from: account});
      alert("Patient added successfully!");

    }catch(error){
      console.error("Error adding patient:", error);
      alert("Failed to add patient. Please try again.");

    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Add Patient</h1>
      <PatientForm onSubmit={handlePatientSubmit} />
    </div>
  );
};

export default AddPatient;
