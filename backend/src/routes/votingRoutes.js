import express from 'express';
import web3Service from '../services/web3Service.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { validateAddCandidate, validateVote } from '../middleware/validator.js';

const router = express.Router();

/**
 * @route   POST /candidates
 * @desc    Add a new candidate (only owner)
 * @access  Owner only
 */
router.post('/candidates', validateAddCandidate, asyncHandler(async (req, res) => {
  const { name } = req.body;

  const result = await web3Service.addCandidate(name);

  res.status(201).json({
    success: true,
    message: 'Candidate added successfully',
    data: result,
  });
}));

/**
 * @route   GET /candidates
 * @desc    Get all candidates with their vote counts
 * @access  Public
 */
router.get('/candidates', asyncHandler(async (req, res) => {
  const candidates = await web3Service.getCandidates();

  res.status(200).json({
    success: true,
    count: candidates.length,
    data: candidates,
  });
}));

/**
 * @route   POST /vote
 * @desc    Cast a vote for a candidate
 * @access  Public (requires voter address and private key)
 * @body    { candidateIndex, voterAddress, voterPrivateKey }
 */
router.post('/vote', validateVote, asyncHandler(async (req, res) => {
  const { candidateIndex, voterAddress, voterPrivateKey } = req.body;

  // Validate address format
  if (!web3Service.isValidAddress(voterAddress)) {
    return res.status(400).json({
      success: false,
      error: { message: 'Invalid voter address format' },
    });
  }

  // Check if user has already voted
  const hasVoted = await web3Service.hasVoted(voterAddress);
  if (hasVoted) {
    return res.status(400).json({
      success: false,
      error: { message: 'This address has already voted' },
    });
  }

  const result = await web3Service.vote(
    Number(candidateIndex),
    voterAddress,
    voterPrivateKey
  );

  res.status(200).json({
    success: true,
    message: 'Vote cast successfully',
    data: result,
  });
}));

/**
 * @route   GET /winner
 * @desc    Get the current winner
 * @access  Public
 */
router.get('/winner', asyncHandler(async (req, res) => {
  const winner = await web3Service.getWinner();

  res.status(200).json({
    success: true,
    data: winner,
  });
}));

/**
 * @route   GET /has-voted/:address
 * @desc    Check if an address has voted
 * @access  Public
 */
router.get('/has-voted/:address', asyncHandler(async (req, res) => {
  const { address } = req.params;

  if (!web3Service.isValidAddress(address)) {
    return res.status(400).json({
      success: false,
      error: { message: 'Invalid address format' },
    });
  }

  const hasVoted = await web3Service.hasVoted(address);

  res.status(200).json({
    success: true,
    data: {
      address,
      hasVoted,
    },
  });
}));

/**
 * @route   GET /owner
 * @desc    Get the contract owner address
 * @access  Public
 */
router.get('/owner', asyncHandler(async (req, res) => {
  const owner = await web3Service.getContractOwner();

  res.status(200).json({
    success: true,
    data: {
      ownerAddress: owner,
    },
  });
}));

export default router;
