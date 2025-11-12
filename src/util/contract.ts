import { getWalletClient, writeContract, readContract } from "wagmi/actions";
import type { Address, Abi } from "viem";
import abi from "../abi/Election.json";
import { config } from "../config/rpcConfig";

export const DEFAULT_CONTRACT_ADDRESS = (import.meta.env
  .VITE_CONTRACT_ADDRESS || "0x5fbdb2315678afecb367f032d93f642f64180aa3") as Address;
export const electionAbi = abi as Abi;

// Helper to get contract address (allows dynamic addresses)
export function getContractAddress(contractAddress?: Address): Address {
  return contractAddress || DEFAULT_CONTRACT_ADDRESS;
}

/**
 * Utility: Get wallet client (throws if no wallet connected)
 */
export async function walletClient() {
  const wc = await getWalletClient(config);
  if (!wc) throw new Error("Wallet not connected");
  return wc;
}

/**
 * Read-only: Owner address
 */
export async function owner(contractAddress?: Address): Promise<Address> {
  const result = await readContract(config, {
    address: getContractAddress(contractAddress),
    abi: electionAbi,
    functionName: "owner",
  });
  return result as Address;
}

/**
 * Read-only: Current election state
 */
export async function currentState(contractAddress?: Address): Promise<number> {
  const result = await readContract(config, {
    address: getContractAddress(contractAddress),
    abi: electionAbi,
    functionName: "currentState",
  });
  return result as number;
}

/**
 * Read-only: Candidate count
 */
export async function candidateCount(contractAddress?: Address): Promise<bigint> {
  const result = await readContract(config, {
    address: getContractAddress(contractAddress),
    abi: electionAbi,
    functionName: "candidateCount",
  });
  return result as bigint;
}

/**
 * Read-only: Voter count
 */
export async function voterCount(contractAddress?: Address): Promise<bigint> {
  const result = await readContract(config, {
    address: getContractAddress(contractAddress),
    abi: electionAbi,
    functionName: "voterCount",
  });
  return result as bigint;
}

/**
 * Read-only: Get candidate by ID
 */
export async function getCandidate(
  id: bigint,
  contractAddress?: Address
): Promise<{ id: bigint; name: string; voteCount: bigint }> {
  const result = await readContract(config, {
    address: getContractAddress(contractAddress),
    abi: electionAbi,
    functionName: "getCandidate",
    args: [id],
  });
  return result as { id: bigint; name: string; voteCount: bigint };
}

/**
 * Read-only: Get voter info
 */
export async function voterOf(
  addr: Address,
  contractAddress?: Address
): Promise<{ isRegistered: boolean; hasVoted: boolean }> {
  const result = await readContract(config, {
    address: getContractAddress(contractAddress),
    abi: electionAbi,
    functionName: "getVoter",
    args: [addr],
  });
  return result as { isRegistered: boolean; hasVoted: boolean };
}

/**
 * Owner-only: Start Registration phase
 */
export async function startRegistration(contractAddress?: Address) {
  return writeContract(config, {
    address: getContractAddress(contractAddress),
    abi: electionAbi,
    functionName: "startRegistration",
    args: [], // required even if empty
  });
}

/**
 * Owner-only: Add candidate
 */
export async function addCandidate(name: string, contractAddress?: Address) {
  return writeContract(config, {
    address: getContractAddress(contractAddress),
    abi: electionAbi,
    functionName: "addCandidate",
    args: [name],
  });
}

/**
 * Owner-only: Register multiple voters
 */
export async function registerVoters(addresses: Address[], contractAddress?: Address) {
  return writeContract(config, {
    address: getContractAddress(contractAddress),
    abi: electionAbi,
    functionName: "registerVoters",
    args: [addresses],
  });
}

/**
 * Owner-only: Start voting phase
 */
export async function startVoting(contractAddress?: Address) {
  return writeContract(config, {
    address: getContractAddress(contractAddress),
    abi: electionAbi,
    functionName: "startVoting",
    args: [],
  });
}

/**
 * Registered voter: Vote for a candidate
 */
export async function vote(candidateId: bigint, contractAddress?: Address) {
  return writeContract(config, {
    address: getContractAddress(contractAddress),
    abi: electionAbi,
    functionName: "vote",
    args: [candidateId],
  });
}

/**
 * Owner-only: Close election
 */
export async function closeElection(contractAddress?: Address) {
  return writeContract(config, {
    address: getContractAddress(contractAddress),
    abi: electionAbi,
    functionName: "closeElection",
    args: [],
  });
}

/**
 * Read-only: Get winner
 */
export async function getWinner(contractAddress?: Address): Promise<{
  id: bigint;
  name: string;
  voteCount: bigint;
}> {
  const result = await readContract(config, {
    address: getContractAddress(contractAddress),
    abi: electionAbi,
    functionName: "getWinner",
  });
  return result as { id: bigint; name: string; voteCount: bigint };
}
