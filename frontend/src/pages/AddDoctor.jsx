import React,{useContext}from "react";
import DoctorForm from "../components/DoctorForm";
import { Web3Context } from "../context/Web3Context";

const AddDoctor = () => {
  const {contract,account,web3} = useContext(Web3Context);
  const handleDoctorSubmit = async ({doctorUID,doctorAddress,speciality}) => {
    if(!contract || !account){
      alert("Please connect your wallet first.");
      return;
    }
    try{
      const tx = await contract.methods.addDoctor(doctorUID,doctorAddress,speciality).send({from: account});
      console.log("Transaction successful:", tx);
      alert("Doctor added successfully!");

    }catch(error){
      console.error("Error adding doctor:", error);
      alert("Failed to add doctor. Please try again.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Add Doctor</h1>
      <DoctorForm onSubmit={handleDoctorSubmit} />
    </div>
  );
};

export default AddDoctor;
