import { useEffect, useState } from "react";
import { useAccount } from "wagmi";
import type { Address } from "viem";
import Header from "./components/Header";
import LoginPage from "./components/LoginPage";
import StateBadge from "./components/StateBadge";
import ElectionDiscovery from "./components/ElectionDiscovery";
import ElectionOwner from "./components/ElectionOwner";
import CandidateList from "./components/CandidateList";
import WinnerDisplay from "./components/WinnerDisplay";
import {
  owner,
  currentState,
  candidateCount,
  voterCount,
  getCandidate,
  voterOf,
  startRegistration,
  addCandidate,
  registerVoters,
  startVoting,
  vote,
  closeElection,
  DEFAULT_CONTRACT_ADDRESS,
} from "./util/contract";
import "./App.css";

type Candidate = { id: bigint; name: string; voteCount: bigint };

export default function App() {
  const { address, isConnected } = useAccount();
  const [contractAddress, setContractAddress] = useState<Address>(DEFAULT_CONTRACT_ADDRESS);
  const [isOwner, setIsOwner] = useState(false);
  const [state, setState] = useState<number | null>(null);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [voter, setVoter] = useState<{
    isRegistered: boolean;
    hasVoted: boolean;
  } | null>(null);
  const [candidateCountValue, setCandidateCountValue] = useState(0);
  const [voterCountValue, setVoterCountValue] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function refreshAll() {
    setError(null);
    try {
      const [own, st, cnt, vCnt] = await Promise.all([
        owner(contractAddress),
        currentState(contractAddress),
        candidateCount(contractAddress),
        voterCount(contractAddress),
      ]);

      setIsOwner(!!address && address.toLowerCase() === own.toLowerCase());
      setState(Number(st));
      setCandidateCountValue(Number(cnt));
      setVoterCountValue(Number(vCnt));

      // Load all candidates
      const ids = Array.from({ length: Number(cnt) }, (_, i) => BigInt(i + 1));
      const list = await Promise.all(
        ids.map((id) => getCandidate(id, contractAddress))
      );
      setCandidates(list);

      // Load voter info if address is connected
      if (address) {
        try {
          const v = await voterOf(address, contractAddress);
          setVoter(v);
        } catch {
          setVoter(null); // not registered
        }
      } else {
        setVoter(null);
      }
    } catch (err: any) {
      setError(err?.shortMessage || err?.message || "Failed to load election data");
    }
  }

  useEffect(() => {
    // Only refresh when wallet is connected
    if (isConnected && address) {
      refreshAll().catch(console.error);
    }
  }, [address, contractAddress, isConnected]);

  // Owner actions
  async function onStartRegistration() {
    await txWrap(() => startRegistration(contractAddress));
  }

  async function onAddCandidate(name: string) {
    await txWrap(() => addCandidate(name, contractAddress));
  }

  async function onRegisterVoters(addresses: Address[]) {
    await txWrap(() => registerVoters(addresses, contractAddress));
  }

  async function onStartVoting() {
    await txWrap(() => startVoting(contractAddress));
  }

  async function onVote(candidateId: bigint) {
    await txWrap(() => vote(candidateId, contractAddress));
  }

  async function onCloseElection() {
    await txWrap(() => closeElection(contractAddress));
  }

  async function onGetWinner() {
    // This will trigger the WinnerDisplay component to refresh
    await refreshAll();
  }

  async function txWrap(fn: () => Promise<`0x${string}`>) {
    setLoading(true);
    setError(null);
    try {
      await fn();
      // Wait a bit for the transaction to be mined
      await new Promise((r) => setTimeout(r, 1500));
      await refreshAll();
    } catch (e: any) {
      setError(e?.shortMessage || e?.message || "Transaction failed");
    } finally {
      setLoading(false);
    }
  }

  const handleContractAddressChange = (address: Address) => {
    setContractAddress(address);
    // Reset state when contract changes
    setState(null);
    setCandidates([]);
    setVoter(null);
  };

  // Show login page if wallet is not connected
  if (!isConnected) {
    return (
      <div className="app">
        <Header />
        <LoginPage />
      </div>
    );
  }

  // Show election interface when wallet is connected
  return (
    <div className="app">
      <Header />
      <div className="app-container">
        <ElectionDiscovery
          onContractAddressChange={handleContractAddressChange}
          currentAddress={contractAddress}
        />

        {error && (
          <div className="error-alert">
            <span className="error-icon">⚠️</span>
            <span className="error-text">{error}</span>
          </div>
        )}

        {state !== null && (
          <div className="state-section">
            <StateBadge state={state} />
          </div>
        )}

        {isOwner && state !== null && (
          <ElectionOwner
            state={state}
            onStartRegistration={onStartRegistration}
            onAddCandidate={onAddCandidate}
            onRegisterVoters={onRegisterVoters}
            onStartVoting={onStartVoting}
            onCloseElection={onCloseElection}
            onGetWinner={onGetWinner}
            loading={loading}
            candidateCount={candidateCountValue}
            voterCount={voterCountValue}
          />
        )}

        {/* Voting status messages */}
        {state === 2 && address && (
          <>
            {!voter?.isRegistered && (
              <div className="info-card">
                <h3>⛔ Not Registered</h3>
                <p>
                  You are not registered as a voter in this election. Please
                  contact the election owner to register your address.
                </p>
              </div>
            )}
            {voter?.isRegistered && voter?.hasVoted && (
              <div className="info-card success">
                <h3>✅ Vote Cast</h3>
                <p>
                  You have already voted in this election. Thank you for your
                  participation!
                </p>
              </div>
            )}
            {voter?.isRegistered && !voter?.hasVoted && !isOwner && (
              <div className="info-card voting">
                <h3>🗳️ Cast Your Vote</h3>
                <p>
                  Select a candidate from the list below to cast your vote. You
                  can only vote once.
                </p>
              </div>
            )}
          </>
        )}

        {/* Winner Display - shown when election is closed */}
        {state === 3 && (
          <WinnerDisplay
            contractAddress={contractAddress}
            electionState={state}
          />
        )}

        {/* Candidate List - shown for all states */}
        {state !== null && candidates.length > 0 && (
          <CandidateList
            candidates={candidates}
            electionState={state}
            onVote={state === 2 ? onVote : undefined}
            loading={loading}
            isRegistered={voter?.isRegistered || false}
            hasVoted={voter?.hasVoted || false}
            isOwner={isOwner}
          />
        )}
      </div>
    </div>
  );
}
