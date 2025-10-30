// Request validation middleware

export const validateAddCandidate = (req, res, next) => {
  const { name } = req.body;

  if (!name || typeof name !== 'string') {
    return res.status(400).json({
      success: false,
      error: { message: 'Candidate name is required and must be a string' },
    });
  }

  if (name.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: { message: 'Candidate name cannot be empty' },
    });
  }

  if (name.length > 100) {
    return res.status(400).json({
      success: false,
      error: { message: 'Candidate name is too long (max 100 characters)' },
    });
  }

  next();
};

export const validateVote = (req, res, next) => {
  const { candidateIndex, voterAddress, voterPrivateKey } = req.body;

  if (!candidateIndex || !Number.isInteger(Number(candidateIndex))) {
    return res.status(400).json({
      success: false,
      error: { message: 'Valid candidate index is required' },
    });
  }

  if (Number(candidateIndex) <= 0) {
    return res.status(400).json({
      success: false,
      error: { message: 'Candidate index must be greater than 0' },
    });
  }

  if (!voterAddress || typeof voterAddress !== 'string') {
    return res.status(400).json({
      success: false,
      error: { message: 'Voter address is required' },
    });
  }

  if (!voterPrivateKey || typeof voterPrivateKey !== 'string') {
    return res.status(400).json({
      success: false,
      error: { message: 'Voter private key is required' },
    });
  }

  next();
};
