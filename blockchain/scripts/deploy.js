// scripts/deploy.js
// Deploys CertificateVerification.sol to whichever network you specify
// Usage: npx hardhat run scripts/deploy.js --network sepolia

const hre = require("hardhat");

async function main() {
  console.log("🚀 Starting deployment...");

  // Get the contract factory (compiled bytecode + ABI)
  const CertificateVerification = await hre.ethers.getContractFactory(
    "CertificateVerification"
  );

  // Deploy the contract
  const contract = await CertificateVerification.deploy();

  // Wait until the deployment transaction is mined
  await contract.waitForDeployment();

  const contractAddress = await contract.getAddress();

  console.log("✅ CertificateVerification deployed to:", contractAddress);
  console.log("👉 Copy this address into backend/.env as CONTRACT_ADDRESS");

  // Automatically authorize the deployer's own wallet as a test institute
  // (Remove/change this in production — real institutes should be authorized manually)
  const [deployer] = await hre.ethers.getSigners();
  const tx = await contract.authorizeInstitute(deployer.address);
  await tx.wait();
  console.log("✅ Deployer wallet authorized as an institute:", deployer.address);
}

main().catch((error) => {
  console.error("❌ Deployment failed:", error);
  process.exitCode = 1;
});
