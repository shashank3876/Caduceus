import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Web3Provider } from "./context/Web3Context";

// We import bootstrap here, but you can remove if you want
//import "bootstrap/dist/css/bootstrap.css";
import "./index.css";

// This is the entry point of your application, but it just renders the Dapp
// react component. All of the logic is contained in it.

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
   <Web3Provider>
     <App />
    </Web3Provider>      
   
  </React.StrictMode>
);
