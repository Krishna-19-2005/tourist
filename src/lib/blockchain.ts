// src/lib/blockchain.ts
import { ethers } from "ethers";

// Replace with your deployed contract details
const CONTRACT_ADDRESS = "0xd9145CCE52D386f254917e481eB44e9943F39138";
const CONTRACT_ABI = [
  {
    "inputs": [{ "internalType": "string", "name": "kycHash", "type": "string" }],
    "name": "registerKYC",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "tripHash", "type": "string" },
      { "internalType": "uint256", "name": "startDate", "type": "uint256" },
      { "internalType": "uint256", "name": "endDate", "type": "uint256" }
    ],
    "name": "registerTrip",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "string", "name": "hash", "type": "string" }],
    "name": "verifyHash",
    "outputs": [{ "internalType": "bool", "name": "", "type": "bool" }],
    "stateMutability": "view",
    "type": "function"
  }
];

// ✅ Async getContract function
export const getContract = async () => {
  if (!(window as any).ethereum) throw new Error("MetaMask not found");

  // Request accounts if not already connected
  await (window as any).ethereum.request({ method: "eth_requestAccounts" });

  const provider = new ethers.BrowserProvider((window as any).ethereum);
  const signer = await provider.getSigner(); // ✅ await signer
  return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
};

export const recordKYCOnBlockchain = async (kycHash: string) => {
  const contract = await getContract(); // ✅ await contract
  const tx = await contract.registerKYC(kycHash);
  await tx.wait();
  return tx.hash;
};

export const recordTripOnBlockchain = async (
  tripHash: string,
  startDate: number,
  endDate: number
) => {
  const contract = await getContract();
  const tx = await contract.registerTrip(tripHash, startDate, endDate);
  await tx.wait();
  return tx.hash;
};

export const verifyHashOnChain = async (hash: string): Promise<boolean> => {
  const contract = await getContract();
  const isValid: boolean = await contract.verifyHash(hash);
  return isValid;
};