import React, { useContext } from "react";
import { Web3Context } from "../context/Web3Context";

const ConnectWalletButton = () => {
  const { account, connectWallet, isConnected } = useContext(Web3Context);

  return (
    <div className="flex items-center gap-4">
      {isConnected ? (
        <p className="text-green-600 font-medium">
          Connected: {account.slice(0, 6)}...{account.slice(-4)}
        </p>
      ) : (
        <button
          onClick={connectWallet}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Connect Wallet
        </button>
      )}
    </div>
  );
};

export default ConnectWalletButton;
