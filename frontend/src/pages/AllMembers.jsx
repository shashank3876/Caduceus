import React,{useState,useEffect,useContext} from "react";
import { Web3Context } from "../context/Web3Context";
import DoctorList from "../components/DoctorList";
import PatientList from "../components/PatientList";

// Mock data


const AllMembers = () => {
  const {web3,contract ,isConnected} = useContext(Web3Context);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);

  useEffect(() =>{
    if(isConnected && contract){
      fetchAllData();
    }
  },[isConnected,contract]);
  
  const fetchAllData = async()=>{
    try{
      const doctorCount = await contract.methods.doctorCount().call();
      const patientCount = await contract.methods.patientCount().call();

      const doctorPromises = [];
      for(let i=1;i<= doctorCount;i++){
        doctorPromises.push(contract.methods.doctorIds(i).call())
      }
      const doctorResults = await Promise.all(doctorPromises);

      const formattedDoctors = doctorResults.map((doc) =>({
        doctorUID: doc.doctorUID?.toString(),
        doctorAddress: doc.doctorAddress,
        speciality: doc.speciality
      }));
      setDoctors(formattedDoctors);

      const patientPromises = [];
      for(let i=1;i<= patientCount;i++){
        patientPromises.push(contract.methods.patientIds(i).call())
      }

      const patientResults = await Promise.all(patientPromises);
      console.log("Patient Results:", patientResults);
      const formattedPatients = patientResults.map((pat) =>({
        patientUID: pat.patientUID?.toString(),
      }))
      setPatients(formattedPatients);

    }catch(error){
      console.error("Error fetching data:", error);
      alert("Failed to fetch data. Please try again.");
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">All Members</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Doctors</h2>
          <DoctorList doctors={doctors} />
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Patients</h2>
          <PatientList patients={patients} />
        </div>
      </div>
    </div>
  );
};

export default AllMembers;
