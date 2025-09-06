// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;
pragma experimental ABIEncoderV2;

contract DocTel{

    uint public patientCount = 0;
    uint public doctorCount = 0;
    uint public treatmentCount = 0;

    struct Patient {
      uint patient_Id;
      uint patientUID;
      uint weight;
      uint height;
      uint gender;
      uint dob;
      uint bloodType;
      uint[] goneTreatment;
    }

    struct Doctor {
        uint doctor_Id;
        uint doctorUID;
        address doctorAddress;
        string speciality;
        uint[] doneTreatment;
        string[] identity;
    }

    struct Treatment {
        uint treatment_Id;
        uint patientUID;
        uint[] doctorUID;
        string[] reports;
    }

    mapping(uint=>Patient) public patientIds;
    mapping(uint=>Patient) public patientUIDS;

    mapping(uint=>Doctor) public doctorIds;
    mapping(uint=>Doctor) public doctorUIDS;
    mapping(address=>Doctor) public doctorAddrs;

    mapping(uint => Treatment) public treatments;

    event treatmentAdded(uint indexed treatId, uint indexed patUID, uint times);
    event doctorAddedToTreatment(uint indexed treatId, uint indexed docUID,  uint times);
    event ReportAddedToTreatment(uint indexed treatId, string report,  uint times);


    modifier onlyDoctor() {
        require(doctorAddrs[msg.sender].doctorAddress != address(0x0),"Not Admin");
        _;
    }

    function addPatient(uint _patientUID, uint _weight, uint _height, uint _gender, uint _dob, uint _bloodType) onlyDoctor public {
        bool isExisting = (patientUIDS[_patientUID].patient_Id != 0);
        if (!isExisting) {                    //add
            patientCount++;
            Patient memory pat;
            pat.patient_Id = patientCount;
            pat.patientUID = _patientUID;
            pat.weight = _weight;
            pat.height = _height;
            pat.gender = _gender;
            pat.dob = _dob;
            pat.bloodType = _bloodType;
            patientIds[patientCount] = pat;
            patientUIDS[_patientUID] = pat;  
        }
        else {                                  //modify
            Patient memory pat = patientUIDS[_patientUID];
            pat.patientUID = _patientUID;
            pat.weight = _weight;
            pat.height = _height;
            pat.gender = _gender;
            pat.dob = _dob;
            pat.bloodType = _bloodType;
            patientIds[patientCount] = pat;
            patientUIDS[_patientUID] = pat;       
        }
    }

    function addDoctor (uint _doctorUID, address _doctorAddress, string calldata _speciality)  public {
        bool isExisting = (doctorUIDS[_doctorUID].doctor_Id != 0);
        if (!isExisting) {
            doctorCount++;
            Doctor memory doc;
            doc.doctor_Id = doctorCount;
            doc.doctorUID = _doctorUID;
            doc.doctorAddress = _doctorAddress;
            doc.speciality = _speciality;
            doctorIds[doctorCount] = doc;
            doctorUIDS[_doctorUID] = doc;
            doctorAddrs[_doctorAddress] = doc;
        }                    
        else {
            Doctor memory doc = doctorUIDS[_doctorUID];
            doc.doctorUID = _doctorUID;
            doc.doctorAddress = _doctorAddress;
            doc.speciality = _speciality;
            doctorIds[doctorCount] = doc;
            doctorUIDS[_doctorUID] = doc;
            doctorAddrs[_doctorAddress] = doc;
            
        }
    }

    function addTreatment (uint _patientUID) public onlyDoctor{
        treatmentCount++;
        Treatment memory aux;
        aux.treatment_Id = treatmentCount;
        aux.patientUID = _patientUID;
        treatments[treatmentCount] = aux;
        patientUIDS[_patientUID].goneTreatment.push(treatmentCount);
        emit treatmentAdded(treatmentCount, _patientUID, block.timestamp);

    }

    function addDoctorToTreatment (uint _treatment_Id, uint _doctorUID) public onlyDoctor{
        treatments[_treatment_Id].doctorUID.push(_doctorUID);
        emit doctorAddedToTreatment(_treatment_Id, _doctorUID, block.timestamp);
    }

    function addReportTreat (uint _treatment_Id, string memory _report) public onlyDoctor{
        treatments[_treatment_Id].reports.push(_report);
        emit ReportAddedToTreatment(_treatment_Id, _report, block.timestamp);
    }

    function getTreatmentGone(uint _patientUID)public view returns (uint[] memory){
        return patientUIDS[_patientUID].goneTreatment;
    }

    function getdocTreatmentGone(uint _treatment_Id)public view returns (uint[] memory){
        return treatments[_treatment_Id].doctorUID;
    }

    function getReportTreat(uint _treatment_Id)public view returns (string[] memory){
        return treatments[_treatment_Id].reports;
    }
}