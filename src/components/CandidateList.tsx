import "./CandidateList.css";
import "./common.css";

export interface Candidate {
  id: bigint;
  name: string;
  voteCount: bigint;
}

interface CandidateListProps {
  candidates: Candidate[];
  showVoteButton?: boolean;
  onVote?: (candidateId: bigint) => void;
  loading?: boolean;
  electionState?: number;
  isRegistered?: boolean;
  hasVoted?: boolean;
  isOwner?: boolean;
}

export default function CandidateList({
  candidates,
  showVoteButton = false,
  onVote,
  loading = false,
  electionState,
  isRegistered = false,
  hasVoted = false,
  isOwner = false,
}: CandidateListProps) {
  if (candidates.length === 0) {
    return (
      <div className="candidate-list empty">
        <p className="empty-message">No candidates registered yet.</p>
      </div>
    );
  }

  // Show vote button if:
  // - Election is in voting state (state === 2)
  // - User is registered
  // - User hasn't voted
  // - onVote callback is provided
  // - User is not the owner (owner can't vote)
  const shouldShowVoteButton =
    electionState === 2 &&
    isRegistered &&
    !hasVoted &&
    !isOwner &&
    onVote !== undefined;

  return (
    <div className="candidate-list">
      <h2 className="candidate-list-title">Candidates</h2>
      <div className="candidate-grid">
        {candidates.map((candidate) => (
          <div key={String(candidate.id)} className="candidate-card">
            <div className="candidate-header">
              <div className="candidate-id">#{String(candidate.id)}</div>
            </div>
            <h3 className="candidate-name">{candidate.name}</h3>
            <div className="candidate-votes">
              <span className="vote-count">{String(candidate.voteCount)}</span>
              <span className="vote-label">votes</span>
            </div>
            {(shouldShowVoteButton || showVoteButton) && onVote && (
              <button
                onClick={() => onVote(candidate.id)}
                className="btn btn-vote"
                disabled={loading}
              >
                {loading ? "Voting..." : "Vote"}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

