import React from "react";

function StatCard({ title, value, color }) {
  return (
    <div className="p-6 bg-white shadow rounded-lg">
      <h2 className="font-semibold">{title}</h2>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

export default StatCard;
