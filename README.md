# 🎓 Blockchain-Based Academic Certificate Verification System

A full-stack system where **institutes** issue academic certificates whose
hash is anchored on the **Ethereum Sepolia Testnet**, so anyone (a
**verifier**) can confirm a certificate is authentic and untampered —
either by Certificate ID or by scanning a QR code.

> ⚠️ Status: Modules 1–4 complete (Project structure, Backend setup,
> Smart contract, MongoDB connection + models). Auth, certificate
> issuance, verification, and the React frontend are built in the
> following modules.

## Tech Stack
| Layer | Tech |
|---|---|
| Frontend | React (Vite) + Tailwind CSS |
| Backend | Node.js + Express.js |
| Database | MongoDB (Mongoose) |
| Blockchain | Solidity + Hardhat + Ethers.js, Sepolia Testnet |
| Wallet | MetaMask |
| Auth | JWT |
| Extras | QR Code generation/scanning |

## Folder Structure
```
certificate-verification-system/
├── backend/       # Express REST API
├── blockchain/    # Hardhat smart contract project
├── frontend/      # React (Vite) app — added in a later module
└── README.md
```

## How On-Chain Verification Works (in plain English)
1. An institute issues a certificate. The backend saves full details
   (student name, course, grade, etc.) in **MongoDB**.
2. The backend computes a `keccak256` hash of those details and writes
   **only the certificate ID + hash** to the smart contract on Sepolia.
3. To verify, anyone enters a Certificate ID (or scans its QR code).
   The backend fetches the details from MongoDB, recomputes the hash,
   and asks the smart contract: "does this hash match what you have
   stored for this ID, and is it still active (not revoked)?"
4. Match + not revoked → **✅ Valid**. Otherwise → **❌ Invalid**.

This means certificate data is never stored publicly on-chain (privacy),
while still being cryptographically tamper-proof (trust).

## Getting Started (so far)

### 1. Smart Contract (`/blockchain`)
```bash
cd blockchain
npm install
cp .env.example .env       # fill in SEPOLIA_RPC_URL and PRIVATE_KEY
npx hardhat compile
npx hardhat test
npx hardhat run scripts/deploy.js --network sepolia
```
Copy the deployed contract address printed in the console — you'll need
it for the backend's `.env`.

**Getting Sepolia RPC URL & test ETH:**
- RPC URL: create a free project at [infura.io](https://infura.io) or [alchemy.com](https://alchemy.com)
- Test ETH: [sepoliafaucet.com](https://sepoliafaucet.com)

### 2. Backend (`/backend`)
```bash
cd backend
npm install
cp .env.example .env        # fill in MONGO_URI, JWT_SECRET, CONTRACT_ADDRESS, etc.
npm run dev
```
Server runs at `http://localhost:5000`. Visit `/` for a health check.

### 3. MongoDB
- Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Copy your connection string into `backend/.env` as `MONGO_URI`
- Whitelist your IP (or `0.0.0.0/0` for development) in Atlas Network Access

### 4. Frontend
Coming in the next module.

## Roadmap
- [x] Project structure
- [x] Backend setup (Express, middleware, error handling)
- [x] Smart contract (issue / revoke / verify certificates)
- [x] MongoDB connection + User & Certificate models
- [ ] JWT Authentication (register/login for Institute, Student, Verifier)
- [ ] Certificate issuance API (hash + write to blockchain + save to DB)
- [ ] Verification API (Certificate ID + QR code)
- [ ] React frontend (Institute/Student/Verifier dashboards, MetaMask connect)
- [ ] QR code generation & scanning
- [ ] Polish, deployment guide

## License
MIT — free to use for learning, portfolio, and resume projects.
