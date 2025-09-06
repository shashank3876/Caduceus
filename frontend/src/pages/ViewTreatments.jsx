import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { Web3Context } from "../context/Web3Context";
import { FaUserMd, FaFileMedical, FaStethoscope } from "react-icons/fa";

const ViewTreatment = () => {
  const { id } = useParams();
  const { contract, web3 } = useContext(Web3Context);

  const [events, setEvents] = useState([]);
  const [treatment, setTreatment] = useState(null);
  const [loading, setLoading] = useState(true);

  const formatTimestamp = (timestamp) => {
    const date = new Date(Number(timestamp) * 1000);
    return date.toLocaleString();
  };

  const ipfsLink = (hash) =>
    `https://gateway.pinata.cloud/ipfs/${hash}`;

  const fetchEvents = async () => {
    if (!contract) return;

    try {
      const treatmentId = Number(id);

      
      const tData = await contract.methods.treatments(treatmentId).call();
      setTreatment(tData);

      
      const [treatAdded, doctorAdded, reportsAdded] = await Promise.all([
        contract.getPastEvents("treatmentAdded", {
          filter: { treatId: treatmentId },
          fromBlock: 0,
          toBlock: "latest",
        }),
        contract.getPastEvents("doctorAddedToTreatment", {
          filter: { treatId: treatmentId },
          fromBlock: 0,
          toBlock: "latest",
        }),
        contract.getPastEvents("ReportAddedToTreatment", {
          filter: { treatId: treatmentId },
          fromBlock: 0,
          toBlock: "latest",
        }),
      ]);

      
      const allEvents = [
        ...treatAdded.map((e) => ({
          type: "TREATMENT_ADDED",
          timestamp: e.returnValues.times,
          data: {
            patientUID: e.returnValues.patUID,
          },
        })),
        ...doctorAdded.map((e) => ({
          type: "DOCTOR_ASSIGNED",
          timestamp: e.returnValues.times,
          data: {
            doctorUID: e.returnValues.docUID,
          },
        })),
        ...reportsAdded.map((e) => ({
          type: "REPORT_ADDED",
          timestamp: e.returnValues.times,
          data: {
            cid: e.returnValues.report,
          },
        })),
      ];

      
      allEvents.sort((a, b) => Number(a.timestamp) - Number(b.timestamp));
      setEvents(allEvents);
    } catch (err) {
      console.error("Error fetching events:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [contract, id]);

  const renderEvent = (event, index) => {
    const { type, timestamp, data } = event;

    switch (type) {
      case "TREATMENT_ADDED":
        return (
          <div key={index} className="p-4 border rounded shadow bg-blue-50">
            <FaStethoscope className="text-blue-600 text-xl mb-1" />
            <p className="font-bold">Treatment Created</p>
            <p>Patient UID: {data.patientUID?.toString()}</p>
            <p className="text-sm text-gray-500">{formatTimestamp(timestamp)}</p>
          </div>
        );

      case "DOCTOR_ASSIGNED":
        return (
          <div key={index} className="p-4 border rounded shadow bg-green-50">
            <FaUserMd className="text-green-600 text-xl mb-1" />
            <p className="font-bold">Doctor Assigned</p>
            <p>Doctor UID: {data.doctorUID?.toString()}</p>
            <p className="text-sm text-gray-500">{formatTimestamp(timestamp)}</p>
          </div>
        );

      case "REPORT_ADDED":
        return (
          <div key={index} className="p-4 border rounded shadow bg-purple-50">
            <FaFileMedical className="text-purple-600 text-xl mb-1" />
            <p className="font-bold">Report Uploaded</p>
            <p>IPFS CID: {data.cid}</p>
            <a
              href={ipfsLink(data.cid)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              View in IPFS
            </a>
            <div className="mt-2">
              <img
                src={ipfsLink(data.cid)}
                alt="Report"
                className="max-w-xs rounded border"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            </div>
            <p className="text-sm text-gray-500 mt-1">{formatTimestamp(timestamp)}</p>
          </div>
        );

      default:
        return null;
    }
  };

  if (loading) return <div className="p-8 text-center">Loading treatment details...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Treatment Timeline</h1>

      <div className="mb-6 border rounded p-4 bg-gray-50">
        <p><strong>Treatment ID:</strong> {treatment.treatment_Id?.toString()}</p>
        <p><strong>Patient UID:</strong> {treatment.patientUID?.toString()}</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {events.length > 0 ? events.map(renderEvent) : <p>No events found.</p>}
      </div>
    </div>
  );
};

export default ViewTreatment;