import { useState } from "react";
import type { Address } from "viem";
import VoterRegistration from "./VoterRegistration";
import "./ElectionOwner.css";
import "./common.css";

interface ElectionOwnerProps {
  state: number | null;
  onStartRegistration: () => Promise<void>;
  onAddCandidate: (name: string) => Promise<void>;
  onRegisterVoters: (addresses: Address[]) => Promise<void>;
  onStartVoting: () => Promise<void>;
  onCloseElection: () => Promise<void>;
  onGetWinner: () => Promise<void>;
  loading?: boolean;
  candidateCount: number;
  voterCount: number;
}

export default function ElectionOwner({
  state,
  onStartRegistration,
  onAddCandidate,
  onRegisterVoters,
  onStartVoting,
  onCloseElection,
  onGetWinner,
  loading = false,
  candidateCount,
  voterCount,
}: ElectionOwnerProps) {
  const [candidateName, setCandidateName] = useState("");

  const handleAddCandidate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateName.trim()) {
      alert("Please enter a candidate name");
      return;
    }
    await onAddCandidate(candidateName.trim());
    setCandidateName("");
  };

  return (
    <div className="election-owner">
      <div className="owner-card">
        <div className="owner-header">
          <h2 className="owner-title">👑 Owner Controls</h2>
          <div className="owner-stats">
            <div className="stat">
              <span className="stat-label">Candidates</span>
              <span className="stat-value">{candidateCount}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Voters</span>
              <span className="stat-value">{voterCount}</span>
            </div>
          </div>
        </div>

        {/* Created State - Start Registration */}
        {state === 0 && (
          <div className="owner-section">
            <p className="section-info">
              Start the registration phase to add candidates and register voters.
            </p>
            <button
              onClick={onStartRegistration}
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Starting..." : "Start Registration"}
            </button>
          </div>
        )}

        {/* Registration State - Add Candidates and Voters */}
        {state === 1 && (
          <div className="owner-section">
            <div className="candidate-management">
              <h3 className="section-title">Add Candidates</h3>
              <p className="section-description">
                Add candidates who will participate in this election.
              </p>
              <form onSubmit={handleAddCandidate} className="candidate-form">
                <div className="input-group">
                  <input
                    type="text"
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    placeholder="Candidate name"
                    className="candidate-input"
                    disabled={loading}
                  />
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading || !candidateName.trim()}
                  >
                    {loading ? "Adding..." : "Add Candidate"}
                  </button>
                </div>
              </form>
            </div>

            <VoterRegistration
              onRegisterVoters={onRegisterVoters}
              loading={loading}
            />

            <div className="owner-actions">
              <p className="section-info">
                Once you've added candidates and registered voters, you can start
                the voting phase.
              </p>
              <button
                onClick={onStartVoting}
                className="btn btn-primary btn-large"
                disabled={loading || candidateCount === 0 || voterCount < 2}
              >
                {loading
                  ? "Starting..."
                  : "Start Voting Phase"}
              </button>
            </div>
          </div>
        )}

        {/* Voting State - Close Election */}
        {state === 2 && (
          <div className="owner-section">
            <p className="section-info">
              Voting is in progress. Close the election when all votes have been
              cast.
            </p>
            <button
              onClick={onCloseElection}
              className="btn btn-primary btn-large"
              disabled={loading}
            >
              {loading ? "Closing..." : "Close Election"}
            </button>
          </div>
        )}

        {/* Closed State - Get Winner */}
        {state === 3 && (
          <div className="owner-section">
            <p className="section-info">
              The election is closed. You can view the winner below.
            </p>
            <button
              onClick={onGetWinner}
              className="btn btn-primary btn-large"
              disabled={loading}
            >
              {loading ? "Loading..." : "View Winner"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

