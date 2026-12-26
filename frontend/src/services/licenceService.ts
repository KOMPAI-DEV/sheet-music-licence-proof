import { BrowserProvider } from "ethers";
import { SEPOLIA_CHAIN_ID } from "../config";

const getProvider = async (): Promise<BrowserProvider> => {
  if (!window.ethereum) {
    throw new Error("MetaMask not found. Please install MetaMask.");
  }
  const provider = new BrowserProvider(window.ethereum);
  const network = await provider.getNetwork();
  if (network.chainId !== SEPOLIA_CHAIN_ID) {
    throw new Error("Wrong network. Switch MetaMask to Sepolia and reload the page.");
  }
  return provider;
};

export const connectWallet = async (): Promise<string> => {
  const provider = await getProvider();
  const accounts: string[] = await provider.send("eth_requestAccounts", []);
  return accounts[0];
};
