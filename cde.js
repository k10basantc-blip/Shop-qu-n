import { useState } from "react";

export default function ShopAcc() {
  const [accounts] = useState([
    { id: 1, name: "ACC #01", price: "120K", rank: "Kim Cương", desc: "Có Alok, nhiều skin" },
    { id: 2, name: "ACC #02", price: "250K", rank: "Huyền Thoại", desc: "Full skin súng hiếm" },
    { id: 3, name: "ACC #03", price: "80K", rank: "Vàng", desc: "Acc phụ, giá rẻ" }
  ]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        SHOP ACC FREE FIRE
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {accounts.map((acc) => (
          <div key={acc.id} className="bg-white rounded-2xl shadow p-4">
            <h2 className="text-xl font-semibold">{acc.name}</h2>
            <p>Rank: {acc.rank}</p>
            <p>{acc.desc}</p>
            <p className="text-lg font-bold mt-2">{acc.price}</p>
            <button className="mt-3 w-full bg-blue-500 text-white py-2 rounded-xl">
              Mua ngay
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <p>Liên hệ Zalo: 0xxxxxxxx</p>
        <p>Facebook: fb.com/yourshop</p>
      </div>
    </div>
  );
}
