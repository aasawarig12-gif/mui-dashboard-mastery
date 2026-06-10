import DateSelector from "../components/date/DateSelector";
import TimeSelector from "../components/date/TimeSelector";
import AnalyticsCards from "../components/charts/AnalyticsCards";
import DepartmentPieChart from "../components/charts/DepartmentPieChart";
import EmployeeBarChart from "../components/charts/EmployeeBarChart";
import EmployeeGrid from "../components/datagrid/EmployeeGrid";
import NotificationListener from "../components/notifications/NotificationListener";
import NotificationSnackbar from "../components/notifications/NotificationSnackbar";
import LiveEmployeeCounter from "../components/charts/LiveEmployeeCounter";

const Dashboard = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Employee Dashboard</h1>

      <AnalyticsCards />

      <LiveEmployeeCounter />

      <EmployeeBarChart />

      <DepartmentPieChart />

      <EmployeeGrid />

      <NotificationListener />
      <h1>Employee Dashboard</h1>
        <DateSelector />
        <TimeSelector />
      <NotificationSnackbar />

    </div>
  );
};

export default Dashboard;