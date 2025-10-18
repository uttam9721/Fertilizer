import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

const FertilizerGraph = ({ data }) => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold mb-3">Fertilizer Requirement vs Availability</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="requirement" fill="#34d399" name="Requirement" />
          <Bar dataKey="available" fill="#60a5fa" name="Available" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default FertilizerGraph;
