# API Testing Collection

Complete collection of API tests for the Voting System.

## Prerequisites

- Hardhat node running at `http://127.0.0.1:8545`
- Contract deployed
- Backend server running at `http://localhost:3000`

---

## 1. Health Check

**Request:**
```bash
curl http://localhost:3000/
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Voting System API",
  "version": "1.0.0",
  "endpoints": {
    "POST /candidates": "Add a new candidate (owner only)",
    "GET /candidates": "Get all candidates with vote counts",
    "POST /vote": "Cast a vote for a candidate",
    "GET /winner": "Get the current winner",
    "GET /has-voted/:address": "Check if address has voted",
    "GET /owner": "Get contract owner address"
  }
}
```

---

## 2. Get Contract Owner

**Request:**
```bash
curl http://localhost:3000/owner
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "ownerAddress": "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"
  }
}
```

---

## 3. Add Candidates (Owner Only)

### Add Alice
**Request:**
```bash
curl -X POST http://localhost:3000/candidates \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice"}'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Candidate added successfully",
  "data": {
    "success": true,
    "transactionHash": "0x...",
    "candidateName": "Alice"
  }
}
```

### Add Bob
**Request:**
```bash
curl -X POST http://localhost:3000/candidates \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob"}'
```

### Add Charlie
**Request:**
```bash
curl -X POST http://localhost:3000/candidates \
  -H "Content-Type: application/json" \
  -d '{"name":"Charlie"}'
```

### Validation Test - Empty Name (Should Fail)
**Request:**
```bash
curl -X POST http://localhost:3000/candidates \
  -H "Content-Type: application/json" \
  -d '{"name":""}'
```

**Expected Response:**
```json
{
  "success": false,
  "error": {
    "message": "Candidate name cannot be empty"
  }
}
```

---

## 4. Get All Candidates

**Request:**
```bash
curl http://localhost:3000/candidates
```

**Expected Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "index": 1,
      "name": "Alice",
      "voteCount": 0
    },
    {
      "index": 2,
      "name": "Bob",
      "voteCount": 0
    },
    {
      "index": 3,
      "name": "Charlie",
      "voteCount": 0
    }
  ]
}
```

---

## 5. Cast Votes

### Vote 1 - Account #1 votes for Alice
**Request:**
```bash
curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 1,
    "voterAddress": "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
    "voterPrivateKey": "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Vote cast successfully",
  "data": {
    "success": true,
    "transactionHash": "0x...",
    "candidateIndex": 1,
    "voter": "0x70997970C51812dc3A010C7d01b50e0d17dc79C8"
  }
}
```

### Vote 2 - Account #2 votes for Alice
**Request:**
```bash
curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 1,
    "voterAddress": "0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC",
    "voterPrivateKey": "0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a"
  }'
```

### Vote 3 - Account #3 votes for Bob
**Request:**
```bash
curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 2,
    "voterAddress": "0x90F79bf6EB2c4f870365E785982E1f101E93b906",
    "voterPrivateKey": "0x7c852118294e51e653712a81e05800f419141751be58f605c371e15141b007a6"
  }'
```

### Vote 4 - Account #4 votes for Alice
**Request:**
```bash
curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 1,
    "voterAddress": "0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65",
    "voterPrivateKey": "0x47e179ec197488593b187f80a00eb0da91f1b9d0b13f8733639f19c30a34926a"
  }'
```

### Vote 5 - Account #5 votes for Charlie
**Request:**
```bash
curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 3,
    "voterAddress": "0x9965507D1a55bcC2695C58ba16FB37d819B0A4dc",
    "voterPrivateKey": "0x8b3a350cf5c34c9194ca85829a2df0ec3153be0318b5e2d3348e872092edffba"
  }'
```

---

## 6. Get Updated Candidates

**Request:**
```bash
curl http://localhost:3000/candidates
```

**Expected Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "index": 1,
      "name": "Alice",
      "voteCount": 3
    },
    {
      "index": 2,
      "name": "Bob",
      "voteCount": 1
    },
    {
      "index": 3,
      "name": "Charlie",
      "voteCount": 1
    }
  ]
}
```

---

## 7. Get Winner

**Request:**
```bash
curl http://localhost:3000/winner
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "name": "Alice",
    "voteCount": 3
  }
}
```

---

## 8. Check Vote Status

### Check if Account #1 has voted
**Request:**
```bash
curl http://localhost:3000/has-voted/0x70997970C51812dc3A010C7d01b50e0d17dc79C8
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "address": "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
    "hasVoted": true
  }
}
```

### Check if Account #6 has voted (hasn't voted)
**Request:**
```bash
curl http://localhost:3000/has-voted/0x976EA74026E726554dB657fA54763abd0C3a0aa9
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "address": "0x976EA74026E726554dB657fA54763abd0C3a0aa9",
    "hasVoted": false
  }
}
```

---

## 9. Error Cases

### Try to vote twice (Should Fail)
**Request:**
```bash
curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 2,
    "voterAddress": "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
    "voterPrivateKey": "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d"
  }'
```

**Expected Response:**
```json
{
  "success": false,
  "error": {
    "message": "This address has already voted"
  }
}
```

### Vote for non-existent candidate (Should Fail)
**Request:**
```bash
curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 99,
    "voterAddress": "0x976EA74026E726554dB657fA54763abd0C3a0aa9",
    "voterPrivateKey": "0x14de9cc0f6a5f4c8b0e3e6c1f7a7f8b9c5e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7"
  }'
```

**Expected Response:**
```json
{
  "success": false,
  "error": {
    "message": "Candidate does not exist"
  }
}
```

### Invalid candidate index (Should Fail)
**Request:**
```bash
curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 0,
    "voterAddress": "0x976EA74026E726554dB657fA54763abd0C3a0aa9",
    "voterPrivateKey": "0x14de9cc0f6a5f4c8b0e3e6c1f7a7f8b9c5e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7"
  }'
```

**Expected Response:**
```json
{
  "success": false,
  "error": {
    "message": "Candidate index must be greater than 0"
  }
}
```

### Invalid address format (Should Fail)
**Request:**
```bash
curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 1,
    "voterAddress": "invalid_address",
    "voterPrivateKey": "0x14de9cc0f6a5f4c8b0e3e6c1f7a7f8b9c5e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7"
  }'
```

**Expected Response:**
```json
{
  "success": false,
  "error": {
    "message": "Invalid voter address format"
  }
}
```

### Missing required field (Should Fail)
**Request:**
```bash
curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 1,
    "voterAddress": "0x976EA74026E726554dB657fA54763abd0C3a0aa9"
  }'
```

**Expected Response:**
```json
{
  "success": false,
  "error": {
    "message": "Voter private key is required"
  }
}
```

---

## Complete Test Script

Save this as `test-api.sh`:

```bash
#!/bin/bash

API_URL="http://localhost:3000"

echo "=== Voting System API Tests ==="
echo ""

echo "1. Health Check"
curl -s $API_URL | jq
echo ""

echo "2. Get Contract Owner"
curl -s $API_URL/owner | jq
echo ""

echo "3. Add Candidates"
curl -s -X POST $API_URL/candidates -H "Content-Type: application/json" -d '{"name":"Alice"}' | jq
curl -s -X POST $API_URL/candidates -H "Content-Type: application/json" -d '{"name":"Bob"}' | jq
curl -s -X POST $API_URL/candidates -H "Content-Type: application/json" -d '{"name":"Charlie"}' | jq
echo ""

echo "4. Get All Candidates"
curl -s $API_URL/candidates | jq
echo ""

echo "5. Cast Votes"
curl -s -X POST $API_URL/vote -H "Content-Type: application/json" \
  -d '{"candidateIndex":1,"voterAddress":"0x70997970C51812dc3A010C7d01b50e0d17dc79C8","voterPrivateKey":"0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d"}' | jq

curl -s -X POST $API_URL/vote -H "Content-Type: application/json" \
  -d '{"candidateIndex":1,"voterAddress":"0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC","voterPrivateKey":"0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a"}' | jq

curl -s -X POST $API_URL/vote -H "Content-Type: application/json" \
  -d '{"candidateIndex":2,"voterAddress":"0x90F79bf6EB2c4f870365E785982E1f101E93b906","voterPrivateKey":"0x7c852118294e51e653712a81e05800f419141751be58f605c371e15141b007a6"}' | jq
echo ""

echo "6. Get Winner"
curl -s $API_URL/winner | jq
echo ""

echo "7. Check Vote Status"
curl -s $API_URL/has-voted/0x70997970C51812dc3A010C7d01b50e0d17dc79C8 | jq
echo ""

echo "=== Tests Complete ==="
```

Make it executable:
```bash
chmod +x test-api.sh
./test-api.sh
```

**Note:** Requires `jq` for JSON formatting. Install with: `sudo apt install jq` (Linux) or `brew install jq` (Mac)
