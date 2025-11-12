import { useState } from "react";
import type { Address } from "viem";
import "./ElectionDiscovery.css";
import "./common.css";

interface ElectionDiscoveryProps {
  onContractAddressChange: (address: Address) => void;
  currentAddress?: Address;
}

export default function ElectionDiscovery({
  onContractAddressChange,
  currentAddress,
}: ElectionDiscoveryProps) {
  const [inputAddress, setInputAddress] = useState(
    currentAddress || "0x5fbdb2315678afecb367f032d93f642f64180aa3"
  );
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Basic address validation
    if (!inputAddress.startsWith("0x") || inputAddress.length !== 42) {
      setError("Invalid Ethereum address format");
      return;
    }

    try {
      onContractAddressChange(inputAddress as Address);
    } catch (err) {
      setError("Failed to set contract address");
    }
  };

  return (
    <div className="election-discovery">
      <div className="discovery-card">
        <h2 className="discovery-title">📍 Find Election</h2>
        <p className="discovery-description">
          Enter the contract address of the election you want to participate in
        </p>
        <form onSubmit={handleSubmit} className="discovery-form">
          <div className="input-group">
            <input
              type="text"
              value={inputAddress}
              onChange={(e) => setInputAddress(e.target.value)}
              placeholder="0x..."
              className="address-input"
            />
            <button type="submit" className="btn btn-primary">
              Load Election
            </button>
          </div>
          {error && <p className="error-message">{error}</p>}
        </form>
        {currentAddress && (
          <div className="current-address">
            <span className="address-label">Current Election:</span>
            <span className="address-value">{currentAddress}</span>
          </div>
        )}
      </div>
    </div>
  );
}

