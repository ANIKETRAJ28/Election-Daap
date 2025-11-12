import { useAccount } from "wagmi";
import Connect from "./Connect";
import "./Header.css";

export default function Header() {
  const { isConnected } = useAccount();

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <h1 className="logo-text">🗳️ Election DApp</h1>
          <p className="logo-subtitle">Decentralized Voting Platform</p>
        </div>
        {/* Only show wallet info when connected */}
        {isConnected && (
          <div className="wallet-section">
            <Connect />
          </div>
        )}
      </div>
    </header>
  );
}

