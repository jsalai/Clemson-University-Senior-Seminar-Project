import { useState } from "react";
import Link from "next/link";

export default function Orders() {
  // Placeholder orders data
  const [orders, setOrders] = useState([
    { id: 1, date: "2023-03-12", items: "Coozie, Sticker Pack", total: "$19.99" },
    { id: 2, date: "2023-02-28", items: "T-Shirt, Keychain", total: "$34.99" },
    { id: 3, date: "2023-01-15", items: "Hoodie, Poster", total: "$49.99" }
  ]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-3xl">
        <h2 className="text-xl font-semibold mb-4">Past Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3">Order ID</th>
                <th scope="col" className="px-6 py-3">Date</th>
                <th scope="col" className="px-6 py-3">Items</th>
                <th scope="col" className="px-6 py-3">Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id} className="bg-white border-b">
                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                    {order.id}
                  </th>
                  <td className="px-6 py-4">
                    {order.date}
                  </td>
                  <td className="px-6 py-4">
                    {order.items}
                  </td>
                  <td className="px-6 py-4">
                    {order.total}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4">
          <Link href="/" passHref>
            
            <Link href="/" passHref>
  <button className="your-button-styles">Back to Home</button>
</Link>

           
          </Link>
        </div>
      </div>
    </div>
  );
}
