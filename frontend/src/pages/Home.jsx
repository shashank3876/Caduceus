import React from "react";
import { Link } from "react-router-dom";
import { UserPlus, User, FileText, History } from "lucide-react";

const Home = () => {
  return (
    <div className="px-4 py-10 sm:px-6 lg:px-8 bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-white p-8 rounded-2xl shadow-md text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
          Welcome to DocTel DApp
        </h1>
        <p className="text-gray-600 text-lg mb-6 max-w-2xl mx-auto">
          A blockchain-based system for secure treatment records, doctor management,
          and patient registration — decentralized and tamper-proof.
        </p>
        <Link
          to="/add-patient"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition duration-300"
        >
          Get Started
        </Link>
      </section>

      {/* Feature Highlights */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-lg transition">
          <UserPlus className="w-10 h-10 text-blue-600 mx-auto mb-3" />
          <h3 className="text-lg font-semibold mb-2">Add Doctor</h3>
          <p className="text-sm text-gray-600">
            Register a verified doctor and their blockchain credentials.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-lg transition">
          <User className="w-10 h-10 text-green-600 mx-auto mb-3" />
          <h3 className="text-lg font-semibold mb-2">Register Patient</h3>
          <p className="text-sm text-gray-600">
            Create a secure on-chain profile for every patient.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-lg transition">
          <FileText className="w-10 h-10 text-purple-600 mx-auto mb-3" />
          <h3 className="text-lg font-semibold mb-2">Add Treatment & Reports</h3>
          <p className="text-sm text-gray-600">
            Log treatments and attach detailed medical reports.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-lg transition">
          <History className="w-10 h-10 text-red-500 mx-auto mb-3" />
          <h3 className="text-lg font-semibold mb-2">View Treatment History</h3>
          <p className="text-sm text-gray-600">
            Access the full treatment timeline of any registered patient.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
