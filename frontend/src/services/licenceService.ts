import { BrowserProvider, Contract, JsonRpcProvider } from "ethers";
import type { Licence, LicenceStatus } from "../models/Licence";
import { CONTRACT_ABI, CONTRACT_ADDRESS, RPC_URL, SEPOLIA_CHAIN_ID } from "../config";

const STATUSES: LicenceStatus[] = ["NotFound", "Valid", "Revoked"];

// Reading goes through a public node, so anyone can check a licence without MetaMask.
const readProvider = new JsonRpcProvider(RPC_URL, SEPOLIA_CHAIN_ID, { staticNetwork: true });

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

export const getOwner = async (): Promise<string> => {
  const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, readProvider);
  return contract.owner();
};

export const getLicence = async (licenceId: number): Promise<Licence> => {
  const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, readProvider);
  const raw = await contract.getLicence(licenceId);
  return {
    licenceId: Number(raw.licenceId),
    workId: Number(raw.workId),
    holder: raw.holder,
    students: Number(raw.students),
    issuedAt: new Date(Number(raw.issuedAt) * 1000),
    status: STATUSES[Number(raw.status)],
  };
};

export const getLicencesOf = async (holder: string): Promise<Licence[]> => {
  const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, readProvider);
  const ids: bigint[] = await contract.getLicencesOf(holder);
  const licences: Licence[] = [];
  for (const id of ids) {
    licences.push(await getLicence(Number(id)));
  }
  return licences;
};

export const issueLicence = async (
  holder: string,
  workId: number,
  students: number,
): Promise<{ licenceId: number; txHash: string }> => {
  const provider = await getProvider();
  const signer = await provider.getSigner();
  const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  const tx = await contract.issueLicence(holder, workId, students);
  const receipt = await tx.wait();
  for (const log of receipt.logs) {
    const parsed = contract.interface.parseLog(log);
    if (parsed && parsed.name === "LicenceIssued") {
      return { licenceId: Number(parsed.args.licenceId), txHash: receipt.hash };
    }
  }
  throw new Error("The licence was issued, but its number could not be read.");
};

export const revokeLicence = async (licenceId: number): Promise<string> => {
  const provider = await getProvider();
  const signer = await provider.getSigner();
  const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  const tx = await contract.revokeLicence(licenceId);
  const receipt = await tx.wait();
  return receipt.hash;
};
