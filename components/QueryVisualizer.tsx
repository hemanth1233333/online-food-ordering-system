
import React, { useEffect, useState } from 'react';
import { db } from '../services/db';
import { OrderDetailView, ItemPopularity } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export const QueryVisualizer: React.FC = () => {
  const [joinData, setJoinData] = useState<OrderDetailView[]>([]);
  const [aggData, setAggData] = useState<ItemPopularity[]>([]);

  useEffect(() => {
    setJoinData(db.getOrdersWithDetails());
    setAggData(db.getItemPopularity());
  }, []);

  return (
    <div className="space-y-12">
      {/* JOIN Query Visualization */}
      <section>
        <div className="mb-4">
          <h3 className="text-xl font-bold text-slate-800">1. Joined SQL Query (Multi-Table)</h3>
          <p className="text-slate-500 text-sm">
            Displays complete data join between <strong>Users</strong>, <strong>Orders</strong>, <strong>Restaurant</strong>, and the new <strong>Payment</strong> table.
            This demonstrates 3NF compliance by joining the Payment entity rather than storing payment details in Order.
          </p>
        </div>
        
        <div className="bg-slate-900 rounded-lg p-4 mb-4 overflow-x-auto">
          <code className="text-green-400 font-mono text-sm whitespace-pre">
{`SELECT u.name AS customer_name, r.name AS restaurant_name, 
       o.order_date, o.total_amount, 
       p.status AS payment_status, p.transaction_ref
FROM Orders o
JOIN Users u ON o.user_id = u.user_id
JOIN Restaurant r ON o.restaurant_id = r.restaurant_id
-- 3NF: Payment details stored in separate table, joined here
LEFT JOIN Payment p ON o.order_id = p.order_id;`}
          </code>
        </div>

        <div className="bg-white border rounded-lg overflow-hidden shadow-sm overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-100 border-b font-semibold text-gray-600">
              <tr>
                <th className="px-6 py-3">Customer Name</th>
                <th className="px-6 py-3">Restaurant</th>
                <th className="px-6 py-3 text-right">Amount</th>
                <th className="px-6 py-3">Payment Status</th>
                <th className="px-6 py-3">Transaction Ref</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {joinData.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-3 font-medium text-gray-900">{row.customer}</td>
                  <td className="px-6 py-3 text-blue-600">{row.restaurant}</td>
                  <td className="px-6 py-3 text-right font-mono">${row.total_amount.toFixed(2)}</td>
                  <td className="px-6 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      row.payment_status === 'SUCCESS' ? 'bg-green-100 text-green-800' : 
                      row.payment_status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {row.payment_status}
                    </span>
                  </td>
                  <td className="px-6 py-3 font-mono text-xs text-gray-500">{row.transaction_ref}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Aggregate Query Visualization */}
      <section>
        <div className="mb-4">
          <h3 className="text-xl font-bold text-slate-800">2. Aggregate Query (Visualization)</h3>
          <p className="text-slate-500 text-sm">Counts frequency of menu items ordered to determine popularity.</p>
        </div>

        <div className="bg-slate-900 rounded-lg p-4 mb-4 overflow-x-auto">
          <code className="text-green-400 font-mono text-sm whitespace-pre">
{`SELECT m.name, COUNT(*) AS order_count
FROM OrderItems oi
JOIN MenuItem m ON oi.item_id = m.item_id
GROUP BY m.name
ORDER BY order_count DESC;`}
          </code>
        </div>

        <div className="bg-white p-6 rounded-lg border shadow-sm h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={aggData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip cursor={{fill: '#f3f4f6'}} />
              <Legend />
              <Bar dataKey="order_count" name="Orders Count" fill="#ea580c" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
};
