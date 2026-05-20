import { useState } from "react";
import { FormControl, Select, MenuItem } from "@mui/material";

function Test() {
  const [selectedDay, setSelectedDay] = useState("");

  return (
    <FormControl size="small" sx={{ minWidth: 150 }}>
      <Select
        value={selectedDay}
        onChange={(e) => setSelectedDay(e.target.value)}
        displayEmpty
        sx={{
          color: "dark",
          ".MuiSelect-icon": { color: "dark" },
          ".MuiOutlinedInput-notchedOutline": {
            borderColor: "white",
          },
        }}
      >
        <MenuItem value="" disabled>
          Choose a day
        </MenuItem>
        <MenuItem value="monday">Monday</MenuItem>
        <MenuItem value="tuesday">Tuesday</MenuItem>
        <MenuItem value="wednesday">Wednesday</MenuItem>
      </Select>
    </FormControl>
  );
}

export default Test;
