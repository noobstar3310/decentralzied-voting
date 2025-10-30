// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract Voting {
    error Voting__NotOwner();
    error Voting__CandidateDoesNotExist();
    error Voting__UserHasVoted();
    error Voting__NoCandidates();

    address public immutable i_ownerAddress;
    uint256 private s_candidateCount = 0;

    mapping (uint256 => Candidate) public s_Candidates;
    mapping (address => bool) public s_hasVoted;

    struct Candidate {
        string name;
        uint voteCount;
    }

    modifier onlyOwner() {
        if (msg.sender != i_ownerAddress) {
            revert Voting__NotOwner();
        }
        _;
    }

    modifier userVoted() {
        if (s_hasVoted[msg.sender]){
            revert Voting__UserHasVoted();
        }
        _;
    }

    constructor(){
        i_ownerAddress = msg.sender;
    }

    function addCandidate(string memory name) public onlyOwner{
        s_candidateCount ++;
        s_Candidates[s_candidateCount] = Candidate({name: name, voteCount: 0});
    }

    function vote(uint256 candidateIndex) public userVoted {
        if (candidateIndex > s_candidateCount || candidateIndex <= 0) {
            revert Voting__CandidateDoesNotExist();
        } else {
            s_Candidates[candidateIndex].voteCount += 1;
        }
        s_hasVoted[msg.sender] = true;
    }

    function getCandidates() public view returns (Candidate[] memory){
        Candidate[] memory candidates = new Candidate[](s_candidateCount);
        
        for (uint256 i = 1; i <= s_candidateCount; i++) {
            candidates[i - 1] = s_Candidates[i];
        }
        
        return candidates;
    }

    function getWinner() public view returns (string memory name){
        if (s_candidateCount == 0) {
            revert Voting__NoCandidates();
        }
        
        uint256 winningVoteCount = 0;
        uint256 winningCandidateId = 0;
        
        for (uint256 i = 1; i <= s_candidateCount; i++) {
            if (s_Candidates[i].voteCount > winningVoteCount) {
                winningVoteCount = s_Candidates[i].voteCount;
                winningCandidateId = i;
            }
        }
        
        return s_Candidates[winningCandidateId].name;
    }
}