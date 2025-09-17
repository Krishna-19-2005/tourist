import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export const KYCForm = () => {
  const [idType, setIdType] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [idImage, setIdImage] = useState<File | null>(null);
  const [selfie, setSelfie] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idImage || !selfie) return alert("Upload both ID image and selfie");

    setLoading(true);

    try {
      // Upload to Supabase storage
      const { data: idImgData } = await supabase.storage
        .from("kyc")
        .upload(`id-${Date.now()}.jpg`, idImage);

      const { data: selfieData } = await supabase.storage
        .from("kyc")
        .upload(`selfie-${Date.now()}.jpg`, selfie);

      // Insert into Supabase table
      const { error } = await supabase.from("kyc_requests").insert([
        {
          id_type: idType,
          id_number: idNumber,
          image_url: idImgData?.path,
          selfie_url: selfieData?.path,
          status: "pending",
        },
      ]);

      if (error) throw error;
      alert("KYC submitted! Awaiting verification.");
    } catch (err) {
      console.error(err);
      alert("Error submitting KYC");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded-2xl shadow">
      <h2 className="text-xl font-bold mb-4">KYC Verification</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="ID Type (Aadhaar, Passport...)"
          className="w-full border p-2 rounded"
          value={idType}
          onChange={(e) => setIdType(e.target.value)}
        />
        <input
          type="text"
          placeholder="ID Number"
          className="w-full border p-2 rounded"
          value={idNumber}
          onChange={(e) => setIdNumber(e.target.value)}
        />
        <input type="file" onChange={(e) => setIdImage(e.target.files?.[0] ?? null)} />
        <input type="file" onChange={(e) => setSelfie(e.target.files?.[0] ?? null)} />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          {loading ? "Submitting..." : "Submit KYC"}
        </button>
      </form>
    </div>
  );
};
