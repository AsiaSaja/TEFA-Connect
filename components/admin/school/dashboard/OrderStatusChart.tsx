'use client';

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const orderData = [
  { name: "Diproses", value: 5, color: "#000a1e" },
  { name: "Menunggu", value: 12, color: "#2dbcfe" },
];

export default function OrderStatusChart() {
  const total = orderData.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="bg-white p-stack-lg rounded-xl border border-outline-variant/50 shadow-sm">
      <h4 className="font-headline-md text-label-md uppercase text-on-surface-variant tracking-widest mb-6">
        Status Pesanan
      </h4>

      <div className="flex items-center justify-center h-40 relative">
        <ResponsiveContainer width="100%" height="100%" minWidth={100} minHeight={100}>
          <PieChart>
            <Pie
              data={orderData}
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={65}
              paddingAngle={2}
              dataKey="value"
              stroke="none"
            >
              {orderData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center Label */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <p className="font-bold text-headline-md">{total}</p>
            <p className="text-[10px] text-on-surface-variant">Total</p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        {orderData.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-caption">
              {item.name} ({item.value})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
