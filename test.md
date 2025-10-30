🗳️ Decentralized Voting System

A complete blockchain-based voting system built with Solidity, Hardhat, and a Node.js (Express + Web3.js) backend.
It provides a secure, transparent, and verifiable method for users to cast votes, managed through blockchain smart contracts.

🚀 Overview

This project demonstrates a fully functional decentralized voting platform with:

✅ Smart contract for managing candidates and votes

✅ Node.js backend exposing RESTful APIs

✅ Full deployment, testing, and validation workflow

✅ Comprehensive API test suite

🧱 Project Structure
voting/
├── contracts/                        # Hardhat project
│   ├── contracts/Voting.sol          # Solidity contract
│   ├── scripts/deploy.ts             # Deployment script
│   ├── scripts/copy-deployment.js    # Helper script to sync ABI & address
│   ├── deployment/Voting.json        # Generated on deployment
│   └── hardhat.config.ts
│
├── backend/                          # Node.js backend
│   ├── src/
│   │   ├── routes/votingRoutes.js    # API routes
│   │   ├── middleware/               # Validation, logging, error handling
│   │   └── config/contract.js        # Contract ABI & address
│   ├── .env.example
│   └── package.json
│
├── README.md                         # You are here
└── test-api.sh                       # Optional test script

⚙️ Smart Contract (Voting.sol)
Key Features

Owner-only candidate management

One vote per address (prevent double voting)

Vote counting & automatic winner calculation

Gas-efficient custom errors

Proper use of structs, mappings, and modifiers

🌐 Backend Overview

Tech Stack: Node.js, Express, Web3.js v4
Core Features:

RESTful API for blockchain interaction

Input validation & error handling

Request logging via Morgan

Auto-import of ABI and contract address after deployment

🧩 API Endpoints
Method	Endpoint	Description
GET	/	Health check
GET	/owner	Get contract owner
POST	/candidates	Add candidate (owner only)
GET	/candidates	Get all candidates & vote counts
POST	/vote	Cast a vote
GET	/winner	Get current winner
GET	/has-voted/:address	Check if address has voted
🛠️ Deployment Guide
1. Start Hardhat Local Node
cd contracts
npx hardhat node


Keep this terminal running. Copy the owner’s private key (Account #0).

2. Deploy the Smart Contract
cd contracts
npx hardhat run scripts/deploy.ts --network localhost


You’ll see a deployed contract address. Copy it.

3. Sync Deployment with Backend
cd contracts
node scripts/copy-deployment.js

4. Configure Backend Environment
cd ../backend
cp .env.example .env


Edit .env:

WEB3_PROVIDER_URL=http://127.0.0.1:8545
CONTRACT_ADDRESS=<DEPLOYED_CONTRACT_ADDRESS>
OWNER_PRIVATE_KEY=<ACCOUNT_0_PRIVATE_KEY>
PORT=3000
NODE_ENV=development

5. Install and Run Backend
npm install
npm start


You should see logs confirming contract and node connection.

🧪 Testing the System

You can test with curl or run the provided script.

1. Add Candidates
curl -X POST http://localhost:3000/candidates -H "Content-Type: application/json" -d '{"name":"Alice"}'
curl -X POST http://localhost:3000/candidates -H "Content-Type: application/json" -d '{"name":"Bob"}'
curl -X POST http://localhost:3000/candidates -H "Content-Type: application/json" -d '{"name":"Charlie"}'

2. Get Candidates
curl http://localhost:3000/candidates

3. Cast Votes

Use test accounts from Hardhat.

Example:

curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 1,
    "voterAddress": "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
    "voterPrivateKey": "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d"
  }'

4. Get Winner
curl http://localhost:3000/winner

5. Check if Address Has Voted
curl http://localhost:3000/has-voted/<address>

6. Test Script (optional)
chmod +x test-api.sh
./test-api.sh

⚡ Quick Reference
Account	Address	Private Key
Owner (#0)	0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266	0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
Voter #1	0x70997970C51812dc3A010C7d01b50e0d17dc79C8	0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
Voter #2	0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC	0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a

Run these simultaneously:

Hardhat node (npx hardhat node)

Backend server (npm start)

Testing terminal (curl or script)

🧰 Troubleshooting
Issue	Possible Cause	Solution
Connection refused	Hardhat node not running	Run npx hardhat node
CONTRACT_ADDRESS not set	Missing .env config	Verify .env contents
Only owner can perform this action	Wrong private key	Use Account #0 for owner actions
This address has already voted	Double voting attempt	Use a new test account
🧾 Summary

Deliverables

✅ Solidity Smart Contract (Voting.sol)

✅ Express.js Backend with Web3.js

✅ Deployment Scripts (Hardhat + Node.js)

✅ REST API + Tests

✅ Comprehensive Documentation

Core Functionalities

Candidate registration (owner only)

Secure vote casting

Vote tracking per address

Real-time result fetching

🎯 Outcome

You now have a fully functional decentralized voting system that:

Uses blockchain to ensure transparency and integrity

Exposes easy-to-use REST APIs

Is tested and documented end-to-end

Enjoy building and extending your voting system!

Would you like me to make the final README shorter and more polished for GitHub (under 300 lines) or keep this detailed developer version?