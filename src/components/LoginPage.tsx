import { useConnect } from "wagmi";
import "./LoginPage.css";

export default function LoginPage() {
  const { connect, connectors, isPending } = useConnect();

  const handleConnect = () => {
    const connector = connectors[0]; // Use first connector (MetaMask)
    if (connector) {
      connect({ connector });
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-icon">🗳️</div>
          <h1 className="login-title">Election DApp</h1>
          <p className="login-subtitle">Decentralized Voting Platform</p>
          <p className="login-description">
            Connect your MetaMask wallet to start participating in elections.
            Vote securely on the blockchain with complete transparency.
          </p>
          <button
            onClick={handleConnect}
            className="login-button"
            disabled={isPending}
          >
            {isPending ? (
              <>
                <span className="spinner"></span>
                Connecting...
              </>
            ) : (
              <>
                <svg
                  className="metamask-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M22.56 2.59L13.34 9.5L15.18 4.57L22.56 2.59Z"
                    fill="#E17726"
                  />
                  <path
                    d="M1.44 2.59L10.58 9.55L8.82 4.57L1.44 2.59Z"
                    fill="#E27625"
                  />
                  <path
                    d="M19.02 17.52L16.64 20.8L21.85 22.14L23.18 17.67L19.02 17.52Z"
                    fill="#E27625"
                  />
                  <path
                    d="M0.82 17.67L2.15 22.14L7.36 20.8L4.98 17.52L0.82 17.67Z"
                    fill="#E27625"
                  />
                  <path
                    d="M6.79 11.02L5.38 13.22L10.67 13.44L10.48 7.84L6.79 11.02Z"
                    fill="#E27625"
                  />
                  <path
                    d="M17.21 11.02L13.46 7.77L13.33 13.44L18.62 13.22L17.21 11.02Z"
                    fill="#E27625"
                  />
                  <path
                    d="M7.36 20.8L10.88 19.32L7.89 17.6L7.36 20.8Z"
                    fill="#E27625"
                  />
                  <path
                    d="M13.12 19.32L16.64 20.8L16.11 17.6L13.12 19.32Z"
                    fill="#E27625"
                  />
                  <path
                    d="M16.64 20.8L13.12 19.32L13.47 21.36L13.43 22.01L16.64 20.8Z"
                    fill="#D5BFB2"
                  />
                  <path
                    d="M7.36 20.8L10.57 22.01L10.53 21.36L10.88 19.32L7.36 20.8Z"
                    fill="#D5BFB2"
                  />
                  <path
                    d="M10.67 16.45L7.89 15.59L9.74 14.66L10.67 16.45Z"
                    fill="#233447"
                  />
                  <path
                    d="M13.33 16.45L14.26 14.66L16.13 15.59L13.33 16.45Z"
                    fill="#233447"
                  />
                  <path
                    d="M7.36 20.8L7.94 17.52L4.98 17.67L7.36 20.8Z"
                    fill="#CC6228"
                  />
                  <path
                    d="M16.06 17.52L16.64 20.8L19.02 17.67L16.06 17.52Z"
                    fill="#CC6228"
                  />
                  <path
                    d="M18.62 13.22L13.33 13.44L13.59 16.45L14.52 14.66L16.39 15.59L18.62 13.22Z"
                    fill="#CC6228"
                  />
                  <path
                    d="M7.89 15.59L9.74 14.66L10.67 16.45L10.93 13.44L5.38 13.22L7.89 15.59Z"
                    fill="#CC6228"
                  />
                  <path
                    d="M5.38 13.22L7.89 17.6L7.94 17.52L7.89 15.59L5.38 13.22Z"
                    fill="#E27625"
                  />
                  <path
                    d="M16.39 15.59L16.34 17.52L16.41 17.6L18.62 13.22L16.39 15.59Z"
                    fill="#E27625"
                  />
                  <path
                    d="M10.93 13.44L10.67 16.45L11.07 19.92L11.19 15.12L10.93 13.44Z"
                    fill="#E27625"
                  />
                  <path
                    d="M13.33 13.44L13.09 15.09L13.17 19.92L13.59 16.45L13.33 13.44Z"
                    fill="#E27625"
                  />
                  <path
                    d="M13.59 16.45L13.17 19.92L13.47 21.36L13.87 19.48L16.34 17.52L16.39 15.59L13.59 16.45Z"
                    fill="#F5841F"
                  />
                  <path
                    d="M7.89 15.59L7.94 17.52L10.41 19.48L10.81 21.36L11.07 19.92L10.67 16.45L7.89 15.59Z"
                    fill="#F5841F"
                  />
                  <path
                    d="M13.43 22.01L13.47 21.36L13.17 19.92L10.81 21.36L10.85 22.01L10.57 22.01L7.36 20.8L8.19 20.48L10.88 19.32L13.12 19.32L15.81 20.48L16.64 20.8L13.43 22.01Z"
                    fill="#C0AC9D"
                  />
                  <path
                    d="M13.12 19.32L13.17 19.92L13.47 21.36L13.43 22.01L10.57 22.01L10.53 21.36L10.81 21.36L10.88 19.32L13.12 19.32Z"
                    fill="#161616"
                  />
                  <path
                    d="M21.85 9.14L23.18 4.67L22.56 2.59L13.46 9.02L17.21 11.02L21.72 11.77L21.88 11.01L21.85 9.14Z"
                    fill="#763E1A"
                  />
                  <path
                    d="M0.82 4.67L2.15 9.14L2.1 11.01L2.28 11.77L6.79 11.02L10.58 9.02L1.44 2.59L0.82 4.67Z"
                    fill="#763E1A"
                  />
                  <path
                    d="M21.72 11.77L17.21 11.02L18.62 13.22L16.34 17.52L19.02 17.67H23.18L21.72 11.77Z"
                    fill="#F5841F"
                  />
                  <path
                    d="M6.79 11.02L2.28 11.77L0.82 17.67H4.98L7.89 15.59L5.38 13.22L6.79 11.02Z"
                    fill="#F5841F"
                  />
                  <path
                    d="M13.33 13.44L13.46 9.02L15.18 4.57H8.82L10.58 9.02L10.93 13.44L11.05 15.15L11.07 19.92H13.17L13.19 15.15L13.33 13.44Z"
                    fill="#F5841F"
                  />
                </svg>
                Connect with MetaMask
              </>
            )}
          </button>
          <div className="login-features">
            <div className="feature">
              <span className="feature-icon">🔒</span>
              <span className="feature-text">Secure & Transparent</span>
            </div>
            <div className="feature">
              <span className="feature-icon">⚡</span>
              <span className="feature-text">Fast & Efficient</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🌐</span>
              <span className="feature-text">Decentralized</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

