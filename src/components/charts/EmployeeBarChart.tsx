import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    department: "HR",
    employees: 20,
  },
  {
    department: "IT",
    employees: 50,
  },
  {
    department: "Sales",
    employees: 30,
  },
  {
    department: "Finance",
    employees: 40,
  },
];

const EmployeeBarChart = () => {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <h2>Employee Statistics</h2>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="department" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="employees" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EmployeeBarChart;