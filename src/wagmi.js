// src/wagmi.js
import { http, createConfig } from 'wagmi';
import { mainnet, sepolia } from 'wagmi/chains';
import { injected, walletConnect } from 'wagmi/connectors';

// Replace 'YOUR_PROJECT_ID' with the one you get from cloud.reown.com
// For now, you can leave it as a string, but the 'Connect' button needs it!
const projectId = '89f69b0a2e26cd4ce56c5d7cc0f099e5'; 

export const config = createConfig({
  chains: [mainnet, sepolia], // Support real Ethereum and the Testnet
  connectors: [
    injected(), // Supports MetaMask, Brave, etc.
    walletConnect({ projectId }), // Supports mobile wallets
  ],
  transports: {
    [mainnet.id]: http(), // Public "phone line" to Mainnet
    [sepolia.id]: http(), // Public "phone line" to Sepolia
  },
});