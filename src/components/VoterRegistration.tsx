import { useState } from "react";
import type { Address } from "viem";
import "./VoterRegistration.css";
import "./common.css";

interface VoterRegistrationProps {
  onRegisterVoters: (addresses: Address[]) => Promise<void>;
  loading?: boolean;
}

export default function VoterRegistration({
  onRegisterVoters,
  loading = false,
}: VoterRegistrationProps) {
  const [voterAddresses, setVoterAddresses] = useState<string[]>([""]);

  const addVoterInput = () => {
    setVoterAddresses([...voterAddresses, ""]);
  };

  const removeVoterInput = (index: number) => {
    if (voterAddresses.length > 1) {
      setVoterAddresses(voterAddresses.filter((_, i) => i !== index));
    }
  };

  const updateVoterAddress = (index: number, value: string) => {
    const updated = [...voterAddresses];
    updated[index] = value;
    setVoterAddresses(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validAddresses = voterAddresses
      .map((addr) => addr.trim())
      .filter((addr) => addr.startsWith("0x") && addr.length === 42) as Address[];

    if (validAddresses.length === 0) {
      alert("Please enter at least one valid voter address");
      return;
    }

    await onRegisterVoters(validAddresses);
    // Clear inputs after successful registration
    setVoterAddresses([""]);
  };

  return (
    <div className="voter-registration">
      <h3 className="section-title">Register Voters</h3>
      <p className="section-description">
        Add voter addresses. Each address can vote once in this election.
      </p>
      <form onSubmit={handleSubmit} className="voter-form">
        <div className="voter-inputs">
          {voterAddresses.map((address, index) => (
            <div key={index} className="voter-input-row">
              <input
                type="text"
                value={address}
                onChange={(e) => updateVoterAddress(index, e.target.value)}
                placeholder="0x..."
                className="voter-input"
                disabled={loading}
              />
              {voterAddresses.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeVoterInput(index)}
                  className="btn btn-remove"
                  disabled={loading}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>
        <div className="voter-actions">
          <button
            type="button"
            onClick={addVoterInput}
            className="btn btn-secondary"
            disabled={loading}
          >
            + Add Voter
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading || voterAddresses.every((addr) => !addr.trim())}
          >
            {loading ? "Registering..." : "Register Voters"}
          </button>
        </div>
      </form>
    </div>
  );
}

