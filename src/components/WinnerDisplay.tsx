import { useEffect, useState } from "react";
import { getWinner } from "../util/contract";
import type { Address } from "viem";
import "./WinnerDisplay.css";
import "./common.css";

interface Winner {
  id: bigint;
  name: string;
  voteCount: bigint;
}

interface WinnerDisplayProps {
  contractAddress?: Address;
  electionState: number;
}

export default function WinnerDisplay({
  contractAddress,
  electionState,
}: WinnerDisplayProps) {
  const [winner, setWinner] = useState<Winner | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorDismissed, setErrorDismissed] = useState(false);

  useEffect(() => {
    if (electionState === 3) {
      setErrorDismissed(false);
      loadWinner();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [electionState, contractAddress]);

  const loadWinner = async () => {
    setLoading(true);
    setError(null);
    setErrorDismissed(false);
    try {
      const result = await getWinner(contractAddress);
      setWinner(result);
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : typeof err === "object" && err !== null && "shortMessage" in err
          ? String(err.shortMessage)
          : typeof err === "object" && err !== null && "message" in err
          ? String(err.message)
          : "Failed to load winner";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleDismissError = () => {
    setErrorDismissed(true);
  };

  if (electionState !== 3) {
    return null;
  }

  // If error is dismissed, don't show anything (allows other UI to continue)
  if (errorDismissed) {
    return null;
  }

  // Show error message with dismiss button if error exists and not dismissed
  if (error) {
    return (
      <div className="winner-display">
        <div className="winner-card error">
          <div className="error-header">
            <p className="error-message">{error}</p>
            <button
              onClick={handleDismissError}
              className="error-close-button"
              aria-label="Close error message"
            >
              ✕
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="winner-display">
        <div className="winner-card loading">
          <p>Loading winner...</p>
        </div>
      </div>
    );
  }

  if (!winner) {
    return (
      <div className="winner-display">
        <div className="winner-card">
          <button
            onClick={loadWinner}
            className="btn btn-primary btn-large"
          >
            Get Winner
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="winner-display">
      <div className="winner-card">
        <div className="winner-header">
          <div className="winner-icon">🏆</div>
          <h2 className="winner-title">Election Winner</h2>
        </div>
        <div className="winner-content">
          <div className="winner-name">{winner.name}</div>
          <div className="winner-details">
            <div className="winner-detail">
              <span className="detail-label">Candidate ID</span>
              <span className="detail-value">#{String(winner.id)}</span>
            </div>
            <div className="winner-detail">
              <span className="detail-label">Total Votes</span>
              <span className="detail-value">{String(winner.voteCount)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
