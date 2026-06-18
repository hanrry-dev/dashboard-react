import Card from "../components/Card";
import Chart from "../components/Chart";
import { stats, chartData } from "../data/mockData";

export default function Dashboard() {
  return (
    <div className="p-6 bg-gray-900 min-h-screen">
      
      <h1 className="text-white text-2xl mb-6">
        Dashboard
      </h1>

      {/* Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((item, index) => (
          <Card key={index} {...item} />
        ))}
      </div>

      {/* Gráfico */}
      <div className="mt-8 bg-gray-800 p-4 rounded-xl">
        <Chart data={chartData} />
      </div>

    </div>
  );
}