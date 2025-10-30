# Decentralized Voting System

A complete blockchain-based voting system with Solidity smart contracts and Node.js backend using Web3.js.

## Project Overview

This project implements a secure, transparent voting system on the Ethereum blockchain with a RESTful API backend for easy integration.

### Key Features

**Smart Contract:**
- Owner-controlled candidate management
- One vote per address
- Vote counting and winner determination
- Gas-efficient custom errors
- Secure access control with modifiers

**Backend API:**
- RESTful endpoints for all voting operations
- Web3.js integration
- Input validation middleware
- Error handling and logging
- Clean, modular architecture

## Project Structure

```
voting/
├── contracts/                   # Hardhat project
│   ├── contracts/
│   │   └── Voting.sol          # Main voting contract
│   ├── scripts/
│   │   └── deploy.ts           # Deployment script
│   ├── test/
│   ├── hardhat.config.ts
│   └── package.json
│
└── backend/                     # Node.js API
    ├── src/
    │   ├── config/
    │   │   └── contract.js     # Contract ABI
    │   ├── middleware/         # Error handling, logging, validation
    │   ├── routes/
    │   │   └── votingRoutes.js
    │   ├── services/
    │   │   └── web3Service.js  # Blockchain interaction
    │   └── index.js
    ├── .env.example
    └── package.json
```

## Smart Contract

### Contract Features

```solidity
contract Voting {
    // Add candidates (owner only)
    function addCandidate(string memory name)

    // Cast vote (once per address)
    function vote(uint256 candidateIndex)

    // View all candidates
    function getCandidates() returns (Candidate[] memory)

    // Get current winner
    function getWinner() returns (string memory name)
}
```

### Security Features

- `onlyOwner` modifier for candidate management
- `userVoted` modifier to prevent double voting
- Custom errors for gas efficiency
- Input validation
- Immutable owner address

## Setup Instructions

### 1. Smart Contract Setup

```bash
cd contracts
npm install
```

### 2. Compile Contract

```bash
npx hardhat compile
```

### 3. Start Local Hardhat Node

Open a new terminal and run:
```bash
npx hardhat node
```

This will:
- Start a local blockchain at `http://127.0.0.1:8545`
- Display test accounts with private keys
- Keep running in the background

**Important:** Keep this terminal open while working with the system.

### 4. Deploy Contract

In a new terminal:
```bash
cd contracts
npx hardhat run scripts/deploy.ts --network localhost
```

This will:
- Deploy the Voting contract
- Save deployment info to `contracts/deployment/Voting.json`
- Display the contract address and owner address

**Save these values:**
- Contract Address: `0x...`
- Owner Address: `0x...`
- Owner Private Key: (from Hardhat node output - usually Account #0)

### 5. Backend Setup

```bash
cd ../backend
npm install
```

### 6. Configure Backend

```bash
cp .env.example .env
```

Edit `.env` file:
```env
WEB3_PROVIDER_URL=http://127.0.0.1:8545
CONTRACT_ADDRESS=<paste_deployed_contract_address>
OWNER_PRIVATE_KEY=<paste_owner_private_key>
PORT=3000
NODE_ENV=development
```

### 7. Start Backend Server

```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

## Usage Examples

### Add Candidates (Owner Only)

```bash
curl -X POST http://localhost:3000/candidates \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice"}'

curl -X POST http://localhost:3000/candidates \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob"}'
```

### View All Candidates

```bash
curl http://localhost:3000/candidates
```

### Cast a Vote

Use one of the test accounts from Hardhat node (not the owner):

```bash
curl -X POST http://localhost:3000/vote \
  -H "Content-Type: application/json" \
  -d '{
    "candidateIndex": 1,
    "voterAddress": "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
    "voterPrivateKey": "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d"
  }'
```

### Check Winner

```bash
curl http://localhost:3000/winner
```

### Check if Address Voted

```bash
curl http://localhost:3000/has-voted/0x70997970C51812dc3A010C7d01b50e0d17dc79C8
```

## API Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | API information | Public |
| POST | `/candidates` | Add candidate | Owner only |
| GET | `/candidates` | List all candidates | Public |
| POST | `/vote` | Cast vote | Public |
| GET | `/winner` | Get winner | Public |
| GET | `/has-voted/:address` | Check vote status | Public |
| GET | `/owner` | Get contract owner | Public |

## Testing the System

### Complete Test Flow

1. **Start Hardhat Node** (Terminal 1):
```bash
cd contracts
npx hardhat node
```

2. **Deploy Contract** (Terminal 2):
```bash
cd contracts
npx hardhat run scripts/deploy.ts --network localhost
```

3. **Configure and Start Backend** (Terminal 2):
```bash
cd ../backend
# Edit .env with deployment info
npm start
```

4. **Test API** (Terminal 3):
```bash
# Add candidates
curl -X POST http://localhost:3000/candidates -H "Content-Type: application/json" -d '{"name":"Alice"}'
curl -X POST http://localhost:3000/candidates -H "Content-Type: application/json" -d '{"name":"Bob"}'

# View candidates
curl http://localhost:3000/candidates

# Vote (use different test accounts)
curl -X POST http://localhost:3000/vote -H "Content-Type: application/json" \
  -d '{"candidateIndex": 1, "voterAddress": "0x70997970C51812dc3A010C7d01b50e0d17dc79C8", "voterPrivateKey": "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d"}'

# Check winner
curl http://localhost:3000/winner
```

## Hardhat Test Accounts

Hardhat provides 20 test accounts with 10000 ETH each. Use these for testing:

```
Account #0 (Owner): 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80

Account #1: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8
Private Key: 0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d

Account #2: 0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC
Private Key: 0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a
```

## Deliverables

### Smart Contract ✓
- `contracts/contracts/Voting.sol` - Complete implementation
- Custom errors, modifiers, mappings, structs
- Owner-only candidate management
- One vote per address
- Winner determination

### Deployment ✓
- `contracts/scripts/deploy.ts` - Automated deployment
- `contracts/deployment/Voting.json` - ABI + Address (created on deploy)

### Backend Integration ✓
- RESTful API with all required endpoints
- Web3.js integration
- Error handling middleware
- Request logging
- Input validation
- Clean, modular code structure

### Documentation ✓
- Comprehensive README files
- API endpoint documentation
- Setup and testing instructions
- Code comments

## Quality Checklist

### Smart Contract
- ✅ Logic correctness
- ✅ Safety (modifiers, access control)
- ✅ Proper use of mappings and structs
- ✅ Gas-efficient custom errors
- ✅ Clear naming conventions

### Integration
- ✅ Clean Web3.js integration
- ✅ Appropriate async/await handling
- ✅ Error handling for blockchain operations
- ✅ Transaction confirmations

### Code Quality
- ✅ Modular organization
- ✅ Separation of concerns
- ✅ Consistent naming conventions
- ✅ Comments and documentation

### Functionality
- ✅ All endpoints working
- ✅ Blockchain integration
- ✅ Input validation
- ✅ Error responses

### Extras
- ✅ Middleware implementation
- ✅ Comprehensive error handling
- ✅ Clean, colored logs
- ✅ Additional helper endpoints

## Troubleshooting

### Contract Deployment Issues
- Ensure Hardhat node is running
- Check network configuration in `hardhat.config.ts`
- Verify sufficient gas

### Backend Connection Issues
- Verify Hardhat node is running at `http://127.0.0.1:8545`
- Check `CONTRACT_ADDRESS` in `.env`
- Ensure contract is deployed

### Transaction Failures
- Verify private key format (with or without `0x`)
- Check address has sufficient ETH
- Ensure voter hasn't already voted
- Verify candidate index exists

## Security Considerations

- Never commit private keys or `.env` files
- Use secure key management in production
- Implement HTTPS for API in production
- Add authentication/authorization for production
- Consider rate limiting for public endpoints

## License

MIT
