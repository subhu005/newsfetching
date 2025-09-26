import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function GraphSection({ news }) {
  // Simple count of news by source
  const data = news.reduce((acc, item) => {
    const source = item.source?.name || "Unknown";
    acc[source] = (acc[source] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.keys(data).map((key) => ({ name: key, count: data[key] }));

  return (
    <div className="graph-section">
      <h2>News Source Distribution</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#ffcc00" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
