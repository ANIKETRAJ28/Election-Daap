import { http, createConfig, injected } from "wagmi";
import { defineChain } from "viem";
import { metaMask } from "wagmi/connectors";

const anvi = defineChain({
  id: Number(import.meta.env.VITE_CHAIN_ID),
  name: "Anvil",
  nativeCurrency: {
    name: "Ether",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: {
    default: { http: [import.meta.env.VITE_RPC_URL] },
  },
});

export const config = createConfig({
  chains: [anvi],
  connectors: [metaMask(), injected({ shimDisconnect: true })],
  transports: {
    [anvi.id]: http(import.meta.env.VITE_RPC_URL),
  },
});
