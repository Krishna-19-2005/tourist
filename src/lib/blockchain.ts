import { ethers } from "ethers";

export async function getContract() {
  if (typeof window === "undefined") {
    throw new Error("Must be run in browser");
  }

  if (!(window as any).ethereum) {
    alert("MetaMask is not installed. Please install it first.");
    throw new Error("MetaMask not installed");
  }

  const provider = await new ethers.BrowserProvider((window as any).ethereum);
  await provider.send("eth_requestAccounts", []);
  const signer = await provider.getSigner();

  return new ethers.Contract(
    "0xd9145CCE52D386f254917e481eB44e9943F39138", // your contract address
    [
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
    ],
    signer
  );
}

export async function recordKYCOnBlockchain(kycHash: string) {
  const contract = await getContract(); // ✅ await here
  const tx = await contract.registerKYC(kycHash);
  await tx.wait();
  console.log("✅ KYC recorded:", tx.hash);
  return tx.hash;
}

export async function recordTripOnBlockchain(tripHash: string, startDate: number, endDate: number) {
  const contract = await getContract();
  const tx = await contract.registerTrip(tripHash, startDate, endDate);
  await tx.wait();
  console.log("✅ Trip recorded:", tx.hash);
  return tx.hash;
}
