import { useEffect, useState } from "react";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { employees } from "../../data/employees";

const columns = [
  {
    field: "id",
    headerName: "ID",
    width: 90,
  },
  {
    field: "name",
    headerName: "Name",
    width: 150,
    editable: true,
  },
  {
    field: "department",
    headerName: "Department",
    width: 150,
    editable: true,
  },
  {
    field: "salary",
    headerName: "Salary",
    width: 150,
  },
];

const EmployeeGrid = () => {
    const [loading, setLoading] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 2000);

  return () => clearTimeout(timer);
}, []);
  return (
    <div style={{ height: 400, width: "100%" }}>
     <DataGrid
 rows={employees}
  columns={columns}
  loading={loading}
  checkboxSelection
  slots={{
    toolbar: GridToolbar,
  }}
  pageSizeOptions={[5, 10, 20]}
  initialState={{
    pagination: {
      paginationModel: {
        page: 0,
        pageSize: 5,
      },
    },
  }}
/>
    </div>
  );
};

export default EmployeeGrid;