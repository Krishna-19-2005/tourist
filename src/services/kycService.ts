import { supabase } from "@/lib/supabaseClient";
import { recordKYCOnBlockchain } from "@/lib/blockchain";

export async function submitKYC(data: any) {
  // Hash the data or just stringify
  const kycHash = JSON.stringify(data);

  // Call blockchain
  const txHash = await recordKYCOnBlockchain(kycHash);

  // Save to Supabase with tx hash
  return await supabase.from("kyc").insert([{ ...data, blockchain_tx: txHash }]);
}
