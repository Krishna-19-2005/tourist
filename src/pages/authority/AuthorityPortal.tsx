import { useState } from "react";

export const AuthorityPortal = () => {
  const [idNumber, setIdNumber] = useState("");

  const handleVerify = async () => {
    // Call Supabase or Edge Function to verify digital ID
    alert(`Verifying ID ${idNumber}...`);
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded-2xl shadow">
      <h2 className="text-xl font-bold mb-4">Authority Verification Portal</h2>
      <input
        type="text"
        placeholder="Enter Digital ID Number"
        className="w-full border p-2 rounded mb-4"
        value={idNumber}
        onChange={(e) => setIdNumber(e.target.value)}
      />
      <button
        onClick={handleVerify}
        className="w-full bg-green-600 text-white py-2 rounded"
      >
        Verify
      </button>
    </div>
  );
};
