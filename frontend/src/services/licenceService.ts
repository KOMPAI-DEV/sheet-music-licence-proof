import { BrowserProvider } from "ethers";

const getProvider = async (): Promise<BrowserProvider> => {
  if (!window.ethereum) {
    throw new Error("MetaMask not found. Please install MetaMask.");
  }
  const provider = new BrowserProvider(window.ethereum);
  return provider;
};

export const connectWallet = async (): Promise<string> => {
  const provider = await getProvider();
  const accounts: string[] = await provider.send("eth_requestAccounts", []);
  return accounts[0];
};
