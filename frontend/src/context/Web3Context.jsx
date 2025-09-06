import React, { createContext, useState, useEffect } from "react";
import Web3 from "web3";
import ContractABI from "../contracts/DocTel.json"; // Make sure this is the correct path

export const Web3Context = createContext();

export const Web3Provider = ({ children }) => {
  const [web3, setWeb3] = useState(null);
  const [account, setAccount] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [contract, setContract] = useState(null);
  const [networkId, setNetworkId] = useState(null);

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const web3Instance = new Web3(window.ethereum);
        await window.ethereum.request({ method: "eth_requestAccounts" });

        const accounts = await web3Instance.eth.getAccounts();
        const netId = await web3Instance.eth.net.getId();
        const deployedNetwork = ContractABI.networks[netId];

        if (!deployedNetwork) {
          alert("Smart contract not deployed on this network.");
          return;
        }

        const contractInstance = new web3Instance.eth.Contract(
          ContractABI.abi,
          deployedNetwork.address
        );

        setWeb3(web3Instance);
        setAccount(accounts[0]);
        setIsConnected(true);
        setNetworkId(netId);
        setContract(contractInstance);

        // Listen for changes
        window.ethereum.on("accountsChanged", (accounts) => {
          setAccount(accounts[0] || null);
          setIsConnected(!!accounts[0]);
        });

        window.ethereum.on("chainChanged", () => {
          window.location.reload(); // Refresh on network change
        });
      } catch (err) {
        console.error("Error connecting to wallet:", err);
        alert("Wallet connection failed.");
      }
    } else {
      alert("Please install MetaMask or another Web3 wallet.");
    }
  };

  useEffect(() => {
    const autoConnect = async () => {
      if (window.ethereum && window.ethereum.selectedAddress) {
        await connectWallet();
      }
    };
    autoConnect();
  }, []);

  return (
    <Web3Context.Provider
      value={{
        web3,
        account,
        isConnected,
        connectWallet,
        contract,
        networkId,
      }}
    >
      {children}
    </Web3Context.Provider>
  );
};
