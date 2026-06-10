import { useState } from "react";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import dayjs, { Dayjs } from "dayjs";

const TimeSelector = () => {
  const [value, setValue] = useState<Dayjs | null>(
    dayjs()
  );

  return (
    <TimePicker
      label="Select Time"
      value={value}
      onChange={(newValue) => setValue(newValue)}
    />
  );
};

export default TimeSelector;