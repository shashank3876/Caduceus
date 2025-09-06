// scripts/deploy.js
const { ethers, artifacts } = require("hardhat");
const path = require("path");
const fs = require("fs");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with account:", await deployer.getAddress());
  console.log("Account balance:", (await deployer.getBalance()).toString());

  // Change "Doctel" to match your contract name
  const Doctel = await ethers.getContractFactory("Doctel");
  const doctel = await Doctel.deploy();
  await doctel.deployed();

  console.log("✅ Doctel deployed to:", doctel.address);

  saveFrontendFiles(doctel);
}

function saveFrontendFiles(contract) {
  const contractsDir = path.join(__dirname, "..", "frontend", "src", "contracts");

  if (!fs.existsSync(contractsDir)) {
    fs.mkdirSync(contractsDir);
  }

  fs.writeFileSync(
    path.join(contractsDir, "contract-address.json"),
    JSON.stringify({ Doctel: contract.address }, undefined, 2)
  );

  const ContractArtifact = artifacts.readArtifactSync("Doctel");

  fs.writeFileSync(
    path.join(contractsDir, "Doctel.json"),
    JSON.stringify(ContractArtifact, null, 2)
  );
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
