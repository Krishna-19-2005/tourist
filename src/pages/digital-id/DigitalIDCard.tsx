import { QRCodeCanvas } from "qrcode.react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export const DigitalIDCard = () => {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Fetch user digital ID from Supabase
    async function fetchDigitalID() {
      const { data, error } = await supabase
        .from("kyc")
        .select("*")
        .single();

      if (error) {
        console.error("Error fetching digital ID:", error.message);
      } else {
        setUser(data);
      }
    }

    fetchDigitalID();
  }, []);

  if (!user) {
    return (
      <div className="text-center mt-10 text-gray-500">
        Loading your Digital ID...
      </div>
    );
  }

  return (
    <div className="max-w-sm mx-auto mt-10 p-6 bg-white rounded-2xl shadow text-center">
      <h2 className="text-xl font-bold mb-4">Digital Tourist ID</h2>

      <img
        src={user.avatar_url || "/placeholder-avatar.png"}
        alt="User"
        className="w-24 h-24 rounded-full mx-auto mb-4"
      />

      <p className="font-semibold">{user.full_name || "No Name"}</p>
      <p>ID: {user.id_number || "TID-xxxx"}</p>
      <p>Issued: {user.issued_date || "—"}</p>
      <p>Expiry: {user.expiry_date || "—"}</p>

      {/* ✅ Show Blockchain Transaction */}
        {user.blockchain_tx && (
        <p className="text-xs text-green-600 mt-2">
            ✅ Verified on Blockchain:{" "}
            <a
            href={`https://sepolia.etherscan.io/tx/${user.blockchain_tx}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
            >
            View on Etherscan
            </a>
        </p>
        )}


      <div className="mt-4">
        <QRCodeCanvas
          value={`https://your-domain.com/verify/${user.id_number}`}
          size={128}
        />
      </div>
    </div>
  );
};
