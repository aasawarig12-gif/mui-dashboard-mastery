import { useState } from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { TextField } from "@mui/material";
import dayjs, { Dayjs } from "dayjs";

const DateSelector = () => {
  const [value, setValue] = useState<Dayjs | null>(
    dayjs()
  );

  return (
    <DatePicker
      label="Select Date"
      value={value}
      onChange={(newValue) => setValue(newValue)}
    />
  );
};

export default DateSelector;