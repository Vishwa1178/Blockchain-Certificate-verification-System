// test/CertificateVerification.test.js
// Basic tests to confirm the contract behaves correctly before deploying to Sepolia.
// Run with: npx hardhat test

const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("CertificateVerification", function () {
  let contract;
  let owner, institute, otherAccount;

  // Runs before each test — gives us a fresh contract every time
  beforeEach(async function () {
    [owner, institute, otherAccount] = await ethers.getSigners();

    const CertificateVerification = await ethers.getContractFactory(
      "CertificateVerification"
    );
    contract = await CertificateVerification.deploy();
    await contract.waitForDeployment();
  });

  it("should set the deployer as the owner", async function () {
    expect(await contract.owner()).to.equal(owner.address);
  });

  it("should allow owner to authorize an institute", async function () {
    await contract.authorizeInstitute(institute.address);
    expect(await contract.authorizedInstitutes(institute.address)).to.equal(true);
  });

  it("should NOT allow a non-owner to authorize an institute", async function () {
    await expect(
      contract.connect(otherAccount).authorizeInstitute(institute.address)
    ).to.be.revertedWith("Only contract owner can perform this action");
  });

  it("should allow an authorized institute to issue a certificate", async function () {
    await contract.authorizeInstitute(institute.address);

    const certId = "CERT-2026-0001";
    const certHash = ethers.keccak256(ethers.toUtf8Bytes("student data goes here"));

    await contract.connect(institute).issueCertificate(certId, certHash);

    const [isValid, issuer, , isRevoked] = await contract.verifyCertificate(certId, certHash);

    expect(isValid).to.equal(true);
    expect(issuer).to.equal(institute.address);
    expect(isRevoked).to.equal(false);
  });

  it("should return isValid = false if the hash doesn't match (tampered certificate)", async function () {
    await contract.authorizeInstitute(institute.address);

    const certId = "CERT-2026-0002";
    const originalHash = ethers.keccak256(ethers.toUtf8Bytes("original data"));
    const tamperedHash = ethers.keccak256(ethers.toUtf8Bytes("tampered data"));

    await contract.connect(institute).issueCertificate(certId, originalHash);

    const [isValid] = await contract.verifyCertificate(certId, tamperedHash);
    expect(isValid).to.equal(false);
  });

  it("should NOT allow an unauthorized wallet to issue certificates", async function () {
    const certId = "CERT-2026-0003";
    const certHash = ethers.keccak256(ethers.toUtf8Bytes("data"));

    await expect(
      contract.connect(otherAccount).issueCertificate(certId, certHash)
    ).to.be.revertedWith("Not an authorized institute");
  });

  it("should allow the issuing institute to revoke a certificate", async function () {
    await contract.authorizeInstitute(institute.address);

    const certId = "CERT-2026-0004";
    const certHash = ethers.keccak256(ethers.toUtf8Bytes("data"));

    await contract.connect(institute).issueCertificate(certId, certHash);
    await contract.connect(institute).revokeCertificate(certId);

    const [isValid, , , isRevoked] = await contract.verifyCertificate(certId, certHash);
    expect(isValid).to.equal(false);
    expect(isRevoked).to.equal(true);
  });

  it("should prevent duplicate certificate IDs", async function () {
    await contract.authorizeInstitute(institute.address);

    const certId = "CERT-2026-0005";
    const certHash = ethers.keccak256(ethers.toUtf8Bytes("data"));

    await contract.connect(institute).issueCertificate(certId, certHash);

    await expect(
      contract.connect(institute).issueCertificate(certId, certHash)
    ).to.be.revertedWith("Certificate ID already exists");
  });
});
