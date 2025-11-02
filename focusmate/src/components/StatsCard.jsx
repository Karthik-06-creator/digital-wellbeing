// src/components/StatsCard.jsx
import React from "react";

const StatsCard = ({ title, value, color }) => {
  return (
    <div className={`${color} text-white rounded-2xl p-6 shadow-lg`}>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
};

export default StatsCard;
