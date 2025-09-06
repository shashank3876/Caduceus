import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md text-center">
      <h1 className="text-4xl font-bold text-red-600 mb-4">404</h1>
      <p className="text-lg text-gray-700 mb-4">Page not found</p>
      <Link to="/" className="text-blue-500 underline">Go back to Home</Link>
    </div>
  );
};

export default NotFound;
