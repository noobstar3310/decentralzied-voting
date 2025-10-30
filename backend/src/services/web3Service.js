import Web3 from 'web3';
import dotenv from 'dotenv';
import { CONTRACT_ABI } from '../config/contract.js';

dotenv.config();

class Web3Service {
  constructor() {
    this.web3 = null;
    this.contract = null;
    this.ownerAccount = null;
    this.initialize();
  }

  initialize() {
    try {
      // Initialize Web3 with provider
      this.web3 = new Web3(process.env.WEB3_PROVIDER_URL || 'http://127.0.0.1:8545');

      // Initialize contract instance
      const contractAddress = process.env.CONTRACT_ADDRESS;
      if (!contractAddress) {
        throw new Error('CONTRACT_ADDRESS not set in environment variables');
      }

      this.contract = new this.web3.eth.Contract(CONTRACT_ABI, contractAddress);

      // Set up owner account if private key is provided
      if (process.env.OWNER_PRIVATE_KEY) {
        this.ownerAccount = this.web3.eth.accounts.privateKeyToAccount(
          process.env.OWNER_PRIVATE_KEY.startsWith('0x')
            ? process.env.OWNER_PRIVATE_KEY
            : `0x${process.env.OWNER_PRIVATE_KEY}`
        );
        this.web3.eth.accounts.wallet.add(this.ownerAccount);
      }

      console.log('✓ Web3 service initialized');
      console.log(`✓ Connected to: ${process.env.WEB3_PROVIDER_URL}`);
      console.log(`✓ Contract address: ${contractAddress}`);
    } catch (error) {
      console.error('✗ Failed to initialize Web3 service:', error.message);
      throw error;
    }
  }

  async addCandidate(candidateName) {
    try {
      if (!this.ownerAccount) {
        throw new Error('Owner account not configured. Set OWNER_PRIVATE_KEY in .env');
      }

      const tx = await this.contract.methods.addCandidate(candidateName).send({
        from: this.ownerAccount.address,
        gas: 200000,
      });

      return {
        success: true,
        transactionHash: tx.transactionHash,
        candidateName,
      };
    } catch (error) {
      throw this.handleContractError(error);
    }
  }

  async vote(candidateIndex, voterAddress, voterPrivateKey) {
    try {
      // Create account from private key
      const voterAccount = this.web3.eth.accounts.privateKeyToAccount(
        voterPrivateKey.startsWith('0x') ? voterPrivateKey : `0x${voterPrivateKey}`
      );

      // Add to wallet temporarily
      this.web3.eth.accounts.wallet.add(voterAccount);

      const tx = await this.contract.methods.vote(candidateIndex).send({
        from: voterAddress,
        gas: 200000,
      });

      // Remove from wallet after transaction
      this.web3.eth.accounts.wallet.remove(voterAccount.address);

      return {
        success: true,
        transactionHash: tx.transactionHash,
        candidateIndex,
        voter: voterAddress,
      };
    } catch (error) {
      throw this.handleContractError(error);
    }
  }

  async getCandidates() {
    try {
      const candidates = await this.contract.methods.getCandidates().call();

      // Format candidates for response
      return candidates.map((candidate, index) => ({
        index: index + 1,
        name: candidate.name,
        voteCount: Number(candidate.voteCount),
      }));
    } catch (error) {
      throw this.handleContractError(error);
    }
  }

  async getWinner() {
    try {
      const winnerName = await this.contract.methods.getWinner().call();

      // Get all candidates to find winner details
      const candidates = await this.getCandidates();
      const winner = candidates.find(c => c.name === winnerName);

      return {
        name: winnerName,
        voteCount: winner ? winner.voteCount : 0,
      };
    } catch (error) {
      throw this.handleContractError(error);
    }
  }

  async hasVoted(address) {
    try {
      return await this.contract.methods.s_hasVoted(address).call();
    } catch (error) {
      throw this.handleContractError(error);
    }
  }

  async getContractOwner() {
    try {
      return await this.contract.methods.i_ownerAddress().call();
    } catch (error) {
      throw this.handleContractError(error);
    }
  }

  isValidAddress(address) {
    return this.web3.utils.isAddress(address);
  }

  handleContractError(error) {
    // Parse contract errors
    if (error.message.includes('Voting__NotOwner')) {
      return new Error('Only the contract owner can perform this action');
    } else if (error.message.includes('Voting__UserHasVoted')) {
      return new Error('This address has already voted');
    } else if (error.message.includes('Voting__CandidateDoesNotExist')) {
      return new Error('Candidate does not exist');
    } else if (error.message.includes('Voting__NoCandidates')) {
      return new Error('No candidates have been added yet');
    } else if (error.message.includes('insufficient funds')) {
      return new Error('Insufficient funds for transaction');
    }

    return error;
  }
}

// Export singleton instance
export default new Web3Service();
