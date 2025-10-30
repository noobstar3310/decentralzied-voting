# Quick Deployment Guide

Follow these steps to get your voting system up and running.

## Step-by-Step Instructions

### Step 1: Start Hardhat Local Node

Open a terminal and run:
```bash
cd contracts
npx hardhat node
```

**Keep this terminal open!** You should see output like:
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/

Accounts
========
Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 (10000 ETH)
Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
```

**Important:** Copy the Account #0 private key - you'll need it for the backend configuration.

---

### Step 2: Deploy the Smart Contract

Open a **new terminal** and run:
```bash
cd contracts
npx hardhat run scripts/deploy.ts --network localhost
```

You should see:
```
Deploying Voting contract...
Voting contract deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
Deployment info saved to: /path/to/deployment/Voting.json
Contract owner: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
```

**Copy the contract address** - you'll need it next.

---

### Step 3: Copy Deployment Info to Backend

Run this helper script:
```bash
cd contracts
node scripts/copy-deployment.js
```

This automatically updates the backend with your deployed contract's ABI and address.

---

### Step 4: Configure Backend Environment

```bash
cd ../backend
cp .env.example .env
```

Edit the `.env` file:
```env
WEB3_PROVIDER_URL=http://127.0.0.1:8545
CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3  # Your deployed address
OWNER_PRIVATE_KEY=0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80  # From Step 1
PORT=3000
NODE_ENV=development
```

---

### Step 5: Install Backend Dependencies

```bash
npm install
```

---

### Step 6: Start the Backend Server

```bash
npm start
```

You should see:
```
[SUCCESS] Server running on http://localhost:3000
[INFO] Environment: development
[INFO] Web3 Provider: http://127.0.0.1:8545
✓ Web3 service initialized
✓ Connected to: http://127.0.0.1:8545
✓ Contract address: 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

---

## Testing the System

### Test 1: Add Candidates (Owner Only)

```bash
curl -X POST http://localhost:3000/candidates \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice"}'

curl -X POST http://localhost:3000/candidates \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob"}'

curl -X POST http://localhost:3000/candidates \
  -H "Content-Type: application/json" \
  -d '{"name":"Charlie"}'
```

### Test 2: View All Candidates

```bash
curl http://localhost:3000/candidates
```

Expected response:
```json
{
  "success": true,
  "count": 3,
  "data": [
    {"index": 1, "name": "Alice", "voteCount": 0},
    {"index": 2, "name": "Bob", "voteCount": 0},
    {"index": 3, "name": "Charlie", "voteCount": 0}
  ]
}
```

### Test 3: Cast Votes

Use different test accounts from Hardhat (NOT Account #0 which is the owner):

**Vote 1 - Account #1 votes for Alice:**
```bash
curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 1,
    "voterAddress": "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
    "voterPrivateKey": "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d"
  }'
```

**Vote 2 - Account #2 votes for Alice:**
```bash
curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 1,
    "voterAddress": "0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC",
    "voterPrivateKey": "0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a"
  }'
```

**Vote 3 - Account #3 votes for Bob:**
```bash
curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 2,
    "voterAddress": "0x90F79bf6EB2c4f870365E785982E1f101E93b906",
    "voterPrivateKey": "0x7c852118294e51e653712a81e05800f419141751be58f605c371e15141b007a6"
  }'
```

### Test 4: Check Vote Counts

```bash
curl http://localhost:3000/candidates
```

Expected response:
```json
{
  "success": true,
  "count": 3,
  "data": [
    {"index": 1, "name": "Alice", "voteCount": 2},
    {"index": 2, "name": "Bob", "voteCount": 1},
    {"index": 3, "name": "Charlie", "voteCount": 0}
  ]
}
```

### Test 5: Get Winner

```bash
curl http://localhost:3000/winner
```

Expected response:
```json
{
  "success": true,
  "data": {
    "name": "Alice",
    "voteCount": 2
  }
}
```

### Test 6: Check if Address Has Voted

```bash
curl http://localhost:3000/has-voted/0x70997970C51812dc3A010C7d01b50e0d17dc79C8
```

Expected response:
```json
{
  "success": true,
  "data": {
    "address": "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
    "hasVoted": true
  }
}
```

### Test 7: Try to Vote Twice (Should Fail)

```bash
curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 2,
    "voterAddress": "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
    "voterPrivateKey": "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d"
  }'
```

Expected error:
```json
{
  "success": false,
  "error": {
    "message": "This address has already voted"
  }
}
```

---

## Quick Reference

### Hardhat Test Accounts

| Account | Address | Private Key |
|---------|---------|-------------|
| #0 (Owner) | 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 | 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80 |
| #1 | 0x70997970C51812dc3A010C7d01b50e0d17dc79C8 | 0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d |
| #2 | 0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC | 0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a |
| #3 | 0x90F79bf6EB2c4f870365E785982E1f101E93b906 | 0x7c852118294e51e653712a81e05800f419141751be58f605c371e15141b007a6 |

### Terminal Setup

You'll need **3 terminals** running simultaneously:

1. **Terminal 1:** Hardhat node (`npx hardhat node`)
2. **Terminal 2:** Backend server (`npm start` in backend folder)
3. **Terminal 3:** Testing with curl commands

---

## Troubleshooting

### "Connection refused" error
- Make sure Hardhat node is running in Terminal 1
- Check that the node is at `http://127.0.0.1:8545`

### "CONTRACT_ADDRESS not set" error
- Make sure you created and configured `.env` file
- Verify the contract address is correct

### "Only the contract owner can perform this action"
- You're trying to add candidates with a non-owner account
- Make sure OWNER_PRIVATE_KEY in .env matches Account #0

### "This address has already voted"
- Each address can only vote once
- Use a different test account

---

## All Set!

Your decentralized voting system is now running. The system includes:

✅ Smart contract deployed on local blockchain
✅ RESTful API with Web3.js integration
✅ Error handling and validation
✅ Request logging
✅ Comprehensive testing examples

Enjoy your voting system!
