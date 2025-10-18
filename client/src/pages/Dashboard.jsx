import React from "react";
import fertilizersData from "../data/fertilizersData";
import FertilizerTable from "../components/FertilizerTable";
import FertilizerGraph from "../components/FertilizerGraph";
import TopFertilizers from "../components/TopFertilizers";

const Dashboard = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6 text-green-600">
        Fertilizer Supply Dashboard
      </h1>
      <FertilizerTable data={fertilizersData} />
      <FertilizerGraph data={fertilizersData} />
      <TopFertilizers data={fertilizersData} />
    </div>
  );
};

export default Dashboard;
