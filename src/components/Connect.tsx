import { useAccount, useConnect, useDisconnect } from "wagmi";
import "./Connect.css";

export default function Connect() {
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();

  const handleConnect = () => {
    const connector = connectors[0]; // Use first connector (MetaMask)
    if (connector) {
      connect({ connector });
    }
  };

  if (isConnected && address) {
    return (
      <div className="wallet-info">
        <span className="wallet-address">
          {`${address.slice(0, 6)}…${address.slice(-4)}`}
        </span>
        <button
          onClick={() => disconnect()}
          className="disconnect-button"
          title="Disconnect Wallet"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleConnect}
      className="connect-button"
      disabled={isPending}
    >
      {isPending ? "Connecting..." : "Connect Wallet"}
    </button>
  );
}

