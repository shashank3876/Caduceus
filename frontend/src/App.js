import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

// Pages
import Home from "./pages/Home";
import AddDoctor from "./pages/AddDoctor";
import AddPatient from "./pages/AddPatient";
import AddTreatment from "./pages/AddTreatment";
import ViewTreatments from "./pages/ViewTreatments";
import NotFound from "./pages/NotFound";
import AllMembers from "./pages/AllMembers";
import PatientDetails from "./pages/PatientDetails";
import AllTreatments from "./pages/AllTreatments";

const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add-doctor" element={<AddDoctor />} />
          <Route path="/add-patient" element={<AddPatient />} />
          <Route path="/add-treatment" element={<AddTreatment />} />
          <Route path="/view-treatments/:id" element={<ViewTreatments />} />
          <Route path="/all-members" element={<AllMembers />} />
          <Route path="/patient-details" element={<PatientDetails />} />
          <Route path="/all-treatments" element={<AllTreatments />} />
          {/* Catch-all route for 404 Not Found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
