import { useState } from "react";
import { Button } from "@mui/material";

const LiveEmployeeCounter = () => {
  const [count, setCount] = useState(150);

  return (
    <div>
      <h2>Total Employees: {count}</h2>

      <Button
        variant="contained"
        onClick={() => setCount((prev) => prev + 1)}
      >
        Simulate New Employee
      </Button>
    </div>
  );
};

export default LiveEmployeeCounter;