'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { useState } from "react";

const salesData2024 = [
  { month: "JAN", value: 4800000 },
  { month: "FEB", value: 6600000 },
  { month: "MAR", value: 5400000 },
  { month: "APR", value: 15500000 },
  { month: "MEI", value: 7800000 },
  { month: "JUN", value: 8400000 },
];

const salesData2023 = [
  { month: "JAN", value: 3200000 },
  { month: "FEB", value: 4100000 },
  { month: "MAR", value: 5800000 },
  { month: "APR", value: 6200000 },
  { month: "MEI", value: 5500000 },
  { month: "JUN", value: 7100000 },
];

const dataByYear: Record<string, typeof salesData2024> = {
  "2024": salesData2024,
  "2023": salesData2023,
};

function formatRupiah(value: number) {
  return `Rp ${(value / 1000000).toFixed(1)}jt`;
}

interface TooltipPayloadItem {
  value: number;
  payload: { month: string };
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
}) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-primary text-white px-4 py-2 rounded-lg shadow-lg text-caption">
        <p className="font-bold">{payload[0].payload.month}</p>
        <p>Rp {payload[0].value.toLocaleString("id-ID")}</p>
      </div>
    );
  }
  return null;
}

export default function SalesChart() {
  const [selectedYear, setSelectedYear] = useState("2024");
  const data = dataByYear[selectedYear];

  // Highlight the month with the highest value
  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <div className="bg-white p-stack-lg rounded-xl border border-outline-variant/50 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h4 className="font-headline-md text-headline-md text-primary">
          Performa Penjualan Bulanan
        </h4>
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="bg-surface-container-low border-none rounded-lg text-caption px-4 py-2 outline-none cursor-pointer focus:ring-2 focus:ring-secondary/20"
        >
          <option value="2024">Tahun 2024</option>
          <option value="2023">Tahun 2023</option>
        </select>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%" minWidth={200} minHeight={200}>
          <BarChart data={data} barCategoryGap="20%">
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#e3e2e6"
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fontWeight: 600, fill: "#44474e" }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tickFormatter={formatRupiah}
              tick={{ fontSize: 10, fill: "#44474e" }}
              width={65}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(0,10,30,0.03)" }} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={48}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.value === maxValue ? "#00658d" : "rgba(0,10,30,0.1)"}
                  className="transition-colors duration-200"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
