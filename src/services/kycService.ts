// src/services/kycService.ts
import { supabase } from "../lib/supabaseClient";
import { recordKYCOnBlockchain } from "../lib/blockchain";

export interface KYCRequest {
  id_type: string;
  id_number: string;
  image_url: string;
  selfie_url: string;
}

export async function submitKYC(data: KYCRequest) {
  const { data: insertData, error } = await supabase
    .from("kyc_requests")
    .insert([{ ...data, status: "pending" }])
    .select()
    .single();

  if (error) throw error;

  return insertData;
}

export async function approveKYC(kycId: string, kycHash: string) {
  // Call blockchain
  const txHash = await recordKYCOnBlockchain(kycHash);

  // Update status + blockchain ref in Supabase
  const { error } = await supabase
    .from("kyc_requests")
    .update({ status: "approved", kyc_hash: kycHash, blockchain_tx_hash: txHash })
    .eq("id", kycId);

  if (error) throw error;
}
