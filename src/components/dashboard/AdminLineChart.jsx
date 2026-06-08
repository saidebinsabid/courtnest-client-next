"use client";

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";

// Imported via next/dynamic with `ssr: false`, so this only ever renders on the
// client — no mount guard needed; recharts can measure the DOM straight away.
const AdminLineChart = ({ data = [] }) => {
  // Fallback data if none is provided
  const chartData = data.length > 0 ? data : [
    { name: "Jan", Sales: 0, Registrations: 0, "Booked Slots": 0 },
    { name: "Feb", Sales: 0, Registrations: 0, "Booked Slots": 0 },
    { name: "Mar", Sales: 0, Registrations: 0, "Booked Slots": 0 },
    { name: "Apr", Sales: 0, Registrations: 0, "Booked Slots": 0 },
    { name: "May", Sales: 0, Registrations: 0, "Booked Slots": 0 },
    { name: "Jun", Sales: 0, Registrations: 0, "Booked Slots": 0 },
  ];

  return (
    <motion.div
      className="w-full h-80 text-zinc-100"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 10, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis
            dataKey="name"
            stroke="#71717a"
            tick={{ fill: "#a1a1aa", fontSize: 12 }}
            tickLine={{ stroke: "#27272a" }}
          />
          <YAxis
            stroke="#71717a"
            tick={{ fill: "#a1a1aa", fontSize: 12 }}
            tickLine={{ stroke: "#27272a" }}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#09090b",
              borderColor: "#27272a",
              borderRadius: "12px",
              color: "#f4f4f5",
            }}
            itemStyle={{ fontSize: "12px" }}
            labelStyle={{ fontWeight: "bold", marginBottom: "4px", fontSize: "12px", color: "#a3e635" }}
          />
          <Legend
            verticalAlign="top"
            height={36}
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: "12px", color: "#d4d4d8", paddingBottom: "10px" }}
          />
          <Line
            type="monotone"
            dataKey="Sales"
            stroke="#a3e635"
            strokeWidth={3}
            activeDot={{ r: 6, stroke: "#a3e635", strokeWidth: 2, fill: "#09090b" }}
            dot={{ stroke: "#a3e635", strokeWidth: 2, r: 3, fill: "#09090b" }}
          />
          <Line
            type="monotone"
            dataKey="Registrations"
            stroke="#df4f15"
            strokeWidth={3}
            activeDot={{ r: 6, stroke: "#df4f15", strokeWidth: 2, fill: "#09090b" }}
            dot={{ stroke: "#df4f15", strokeWidth: 2, r: 3, fill: "#09090b" }}
          />
          <Line
            type="monotone"
            dataKey="Booked Slots"
            stroke="#10b981"
            strokeWidth={3}
            activeDot={{ r: 6, stroke: "#10b981", strokeWidth: 2, fill: "#09090b" }}
            dot={{ stroke: "#10b981", strokeWidth: 2, r: 3, fill: "#09090b" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default AdminLineChart;
