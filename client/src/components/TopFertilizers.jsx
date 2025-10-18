import React from "react";

const TopFertilizers = ({ data }) => {
  const topRequired = [...data].sort((a, b) => b.requirement - a.requirement).slice(0, 5);
  const leastAvailable = [...data].sort((a, b) => a.available - b.available).slice(0, 5);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
      <div className="bg-white p-4 rounded-2xl shadow-md">
        <h2 className="text-lg font-semibold mb-3">Top 5 Fertilizers (Most Required)</h2>
        <ul>
          {topRequired.map((f) => (
            <li key={f.name} className="border-b p-2">{f.name} - {f.requirement}</li>
          ))}
        </ul>
      </div>
      <div className="bg-white p-4 rounded-2xl shadow-md">
        <h2 className="text-lg font-semibold mb-3">Top 5 Fertilizers (Least Available)</h2>
        <ul>
          {leastAvailable.map((f) => (
            <li key={f.name} className="border-b p-2">{f.name} - {f.available}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TopFertilizers;
