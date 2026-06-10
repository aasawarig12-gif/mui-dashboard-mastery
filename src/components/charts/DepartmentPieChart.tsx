import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface PieData {
  name: string;
  value: number;
}

const DepartmentPieChart = () => {
  const [data, setData] = useState<PieData[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setData([
        { name: "HR", value: 20 },
        { name: "IT", value: 50 },
        { name: "Sales", value: 30 },
        { name: "Finance", value: 40 },
      ]);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ width: "100%", height: 300 }}>
      <h2>Department Distribution</h2>

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
          />
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DepartmentPieChart;