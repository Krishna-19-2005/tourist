// src/services/digitalIdService.ts
import { supabase } from "../lib/supabaseClient";
import { recordTripOnBlockchain } from "../lib/blockchain";

export interface DigitalID {
  trip_id: string;
  user_id: string;
  issued_date: string;
  expiry_date: string;
}

export async function createDigitalID(data: DigitalID) {
  // Generate unique digital ID number
  const digitalIdNumber = `TRIP-${Date.now()}`;
  const tripHash = btoa(`${data.user_id}-${digitalIdNumber}`);

  // Record on blockchain
  const txHash = await recordTripOnBlockchain(
    tripHash,
    Date.parse(data.issued_date) / 1000,
    Date.parse(data.expiry_date) / 1000
  );

  const { data: insertData, error } = await supabase
    .from("digital_trip_ids")
    .insert([{
      ...data,
      digital_id_number: digitalIdNumber,
      trip_hash: tripHash,
      blockchain_tx_hash: txHash
    }])
    .select()
    .single();

  if (error) throw error;

  return insertData;
}

export async function fetchDigitalID(userId: string) {
  const { data, error } = await supabase
    .from("digital_trip_ids")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (error) throw error;
  return data;
}
