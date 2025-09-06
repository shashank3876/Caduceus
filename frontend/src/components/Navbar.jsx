import { Link } from "react-router-dom";
import ConnectWalletButton from "./ConnectWalletButton";

const Navbar = () => {

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="text-xl font-bold">
          <Link to="/">DocTel DApp</Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/add-doctor" className="hover:underline">Add Doctor</Link>
          <Link to="/add-patient" className="hover:underline">Add Patient</Link>
          <Link to="/add-treatment" className="hover:underline">Add Treatment</Link>
          <Link to="/all-members" className="hover:underline">All Members</Link>
          {/* <Link to="/view-treatments" className="hover:underline">View Treatments</Link> */}
          <Link to="/patient-details" className="hover:underline">Patient Details</Link>
          <Link to="/all-treatments" className="hover:underline">All Treatments</Link>
        </div>

        {/* Wallet Info */}
        <ConnectWalletButton/>
       
      </div>
    </nav>
  );
};

export default Navbar;
