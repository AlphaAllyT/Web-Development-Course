import React, { useState } from "react";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

function HourlyForcast() {
  const [selectedDay, setSelectedDay] = useState(""); // state for selected city
  const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

  return (
    <FormControl size="small" sx={{ minWidth: 150, color:"success.dark" }}>
      {!selectedDay ? <InputLabel id="day-label">Choose a Day</InputLabel> : null}
      <Select        
        labelId="day-label"
        value={selectedDay}
        onChange={(e) => setSelectedDay(e.target.value)}        
      >
        {days.map((day) => (
            <MenuItem key={day.toLowerCase()} value={day.toLowerCase()}>
                {day}
            </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

export default HourlyForcast;