# Quick Start Guide

Get your voting system running in 5 minutes!

## Prerequisites
- Node.js installed
- 3 terminal windows ready

---

## Terminal 1: Start Blockchain

```bash
cd contracts
npx hardhat node
```

**Copy the first private key shown** (Account #0)

---

## Terminal 2: Deploy & Configure

```bash
# Deploy contract
cd contracts
npx hardhat run scripts/deploy.ts --network localhost

# Copy deployment to backend
node scripts/copy-deployment.js

# Setup backend
cd ../backend
npm install
cp .env.example .env
```

**Edit `.env` file:**
```env
CONTRACT_ADDRESS=<paste_address_from_deploy>
OWNER_PRIVATE_KEY=<paste_key_from_terminal_1>
```

**Start backend:**
```bash
npm start
```

---

## Terminal 3: Test API

```bash
# Add candidates
curl -X POST http://localhost:3000/candidates \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice"}'

curl -X POST http://localhost:3000/candidates \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob"}'

# View candidates
curl http://localhost:3000/candidates

# Vote (using Account #1)
curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 1,
    "voterAddress": "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
    "voterPrivateKey": "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d"
  }'

# Get winner
curl http://localhost:3000/winner
```

---

## Done! 🎉

Your voting system is running. Check the full documentation:
- **Main README:** `README.md`
- **Deployment Guide:** `DEPLOYMENT_GUIDE.md`
- **API Tests:** `API_TESTS.md`
