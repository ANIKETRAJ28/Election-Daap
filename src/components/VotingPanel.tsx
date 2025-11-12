import CandidateList, { type Candidate } from "./CandidateList";
import "./VotingPanel.css";
import "./common.css";

interface VotingPanelProps {
  candidates: Candidate[];
  onVote: (candidateId: bigint) => void;
  loading?: boolean;
  isRegistered: boolean;
  hasVoted: boolean;
  electionState: number;
}

export default function VotingPanel({
  candidates,
  onVote,
  loading = false,
  isRegistered,
  hasVoted,
  electionState,
}: VotingPanelProps) {
  if (electionState !== 2) {
    return null;
  }

  if (!isRegistered) {
    return (
      <div className="voting-panel">
        <div className="voting-card not-registered">
          <h2 className="voting-title">⛔ Not Registered</h2>
          <p className="voting-message">
            You are not registered as a voter in this election. Please contact
            the election owner to register your address.
          </p>
        </div>
      </div>
    );
  }

  if (hasVoted) {
    return (
      <div className="voting-panel">
        <div className="voting-card already-voted">
          <h2 className="voting-title">✅ Vote Cast</h2>
          <p className="voting-message">
            You have already voted in this election. Thank you for your
            participation!
          </p>
        </div>
        <CandidateList candidates={candidates} electionState={electionState} />
      </div>
    );
  }

  return (
    <div className="voting-panel">
      <div className="voting-card">
        <h2 className="voting-title">🗳️ Cast Your Vote</h2>
        <p className="voting-message">
          Select a candidate from the list below to cast your vote. You can only
          vote once.
        </p>
      </div>
      <CandidateList
        candidates={candidates}
        showVoteButton={true}
        onVote={onVote}
        loading={loading}
        electionState={electionState}
      />
    </div>
  );
}

