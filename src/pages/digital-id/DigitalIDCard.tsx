import { QRCodeCanvas } from "qrcode.react";

export const DigitalIDCard = () => {
  const user = { name: "John Doe", idNumber: "TRIP12345", issued: "2025-09-17", expiry: "2025-09-25" };

  return (
    <div className="max-w-sm mx-auto mt-10 p-6 bg-white rounded-2xl shadow text-center">
      <h2 className="text-xl font-bold mb-4">Digital Tourist ID</h2>
      <img src="/placeholder-avatar.png" alt="User" className="w-24 h-24 rounded-full mx-auto mb-4" />
      <p className="font-semibold">{user.name}</p>
      <p>ID: {user.idNumber}</p>
      <p>Issued: {user.issued}</p>
      <p>Expiry: {user.expiry}</p>
      <div className="mt-4">
        <QRCodeCanvas value={`https://your-domain.com/verify/${user.idNumber}`} size={128} />
      </div>
    </div>
  );
};
