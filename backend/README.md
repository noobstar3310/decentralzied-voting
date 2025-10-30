# Voting System Backend

Node.js backend with Web3.js integration for a decentralized voting system.

## Features

- RESTful API for blockchain voting system
- Web3.js integration with smart contract
- Error handling and validation middleware
- Request logging with Morgan
- Clean code organization and modularity

## Prerequisites

- Node.js (v16 or higher)
- Running Hardhat local node
- Deployed Voting smart contract

## Installation

1. Install dependencies:
```bash
cd backend
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
```

3. Edit `.env` file with your configuration:
```env
WEB3_PROVIDER_URL=http://127.0.0.1:8545
CONTRACT_ADDRESS=your_deployed_contract_address
OWNER_PRIVATE_KEY=your_owner_private_key
PORT=3000
NODE_ENV=development
```

## Running the Server

Development mode with auto-reload:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### 1. Health Check
```http
GET /
```
Returns API information and available endpoints.

### 2. Add Candidate (Owner Only)
```http
POST /candidates
Content-Type: application/json

{
  "name": "Candidate Name"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Candidate added successfully",
  "data": {
    "success": true,
    "transactionHash": "0x...",
    "candidateName": "Candidate Name"
  }
}
```

### 3. Get All Candidates
```http
GET /candidates
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "index": 1,
      "name": "Alice",
      "voteCount": 5
    },
    {
      "index": 2,
      "name": "Bob",
      "voteCount": 3
    }
  ]
}
```

### 4. Cast Vote
```http
POST /vote
Content-Type: application/json

{
  "candidateIndex": 1,
  "voterAddress": "0x...",
  "voterPrivateKey": "0x..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Vote cast successfully",
  "data": {
    "success": true,
    "transactionHash": "0x...",
    "candidateIndex": 1,
    "voter": "0x..."
  }
}
```

### 5. Get Winner
```http
GET /winner
```

**Response:**
```json
{
  "success": true,
  "data": {
    "name": "Alice",
    "voteCount": 5
  }
}
```

### 6. Check if Address Has Voted
```http
GET /has-voted/0x1234...
```

**Response:**
```json
{
  "success": true,
  "data": {
    "address": "0x1234...",
    "hasVoted": true
  }
}
```

### 7. Get Contract Owner
```http
GET /owner
```

**Response:**
```json
{
  "success": true,
  "data": {
    "ownerAddress": "0x..."
  }
}
```

## Error Handling

All errors return a consistent format:

```json
{
  "success": false,
  "error": {
    "message": "Error description"
  }
}
```

Common errors:
- `400` - Bad request (validation errors)
- `500` - Server error (blockchain/contract errors)

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── contract.js          # Contract ABI
│   ├── middleware/
│   │   ├── errorHandler.js      # Error handling
│   │   ├── logger.js            # Request logging
│   │   └── validator.js         # Input validation
│   ├── routes/
│   │   └── votingRoutes.js      # API routes
│   ├── services/
│   │   └── web3Service.js       # Web3 & contract interaction
│   └── index.js                 # Express server
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Testing with cURL

Add a candidate (owner):
```bash
curl -X POST http://localhost:3000/candidates \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice"}'
```

Get all candidates:
```bash
curl http://localhost:3000/candidates
```

Cast a vote:
```bash
curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 1,
    "voterAddress": "0xYourAddress",
    "voterPrivateKey": "0xYourPrivateKey"
  }'
```

Get winner:
```bash
curl http://localhost:3000/winner
```

## Security Notes

- Never commit `.env` file or private keys to version control
- In production, use environment variables or secure key management
- The API requires private keys for transactions - ensure secure transmission (HTTPS)
- Consider implementing authentication/authorization for production use

## Development

The project uses ES6 modules (`"type": "module"` in package.json).

Key dependencies:
- `express` - Web framework
- `web3` - Ethereum JavaScript API
- `dotenv` - Environment variables
- `cors` - Cross-origin resource sharing
- `morgan` - HTTP request logger
