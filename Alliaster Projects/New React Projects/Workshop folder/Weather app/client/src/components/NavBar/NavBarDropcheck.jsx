import React from "react";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import ListSubheader from "@mui/material/ListSubheader";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Check from "@mui/icons-material/Check";

function UnitsDropdown() {
  const [value, setValue] = React.useState(""); // stores selected value

  // Map value to labels for display
  const optionLabels = {
    tempC: "Temperature (°C)",
    tempF: "Temperature (°F)",
    windKph: "Wind Speed (kph)",
    windMph: "Wind Speed (mph)",
    precipMm: "Precipitation (mm)",
    precipIn: "Precipitation (in)",
  };

  return (
    <FormControl sx={{ m: 1, minWidth: 220 }}>
      <InputLabel id="units-label">Switch to Imperial</InputLabel>
      <Select
        labelId="units-label"
        value={""}
        label="Switch to Imperial"
        displayEmpty
        onChange={(e) => setValue(e.target.value)}

      >
        {/* Temperature group */}
        <ListSubheader>Temperature</ListSubheader>
        <MenuItem value="tempC">
          <ListItemIcon>{value === "tempC" && <Check fontSize="small" />}</ListItemIcon>
          <ListItemText primary="Celsius (°C)" />
        </MenuItem>
        <MenuItem value="tempF">
          <ListItemIcon>{value === "tempF" && <Check fontSize="small" />}</ListItemIcon>
          <ListItemText primary="Fahrenheit (°F)" />
        </MenuItem>

        {/* Wind speed group */}
        <ListSubheader>Wind Speed</ListSubheader>
        <MenuItem value="windKph">
          <ListItemIcon>{value === "windKph" && <Check fontSize="small" />}</ListItemIcon>
          <ListItemText primary="kp/h" />
        </MenuItem>
        <MenuItem value="windMph">
          <ListItemIcon>{value === "windMph" && <Check fontSize="small" />}</ListItemIcon>
          <ListItemText primary="mph" />
        </MenuItem>

        {/* Precipitation group */}
        <ListSubheader>Precipitation</ListSubheader>
        <MenuItem value="precipMm">
          <ListItemIcon>{value === "precipMm" && <Check fontSize="small" />}</ListItemIcon>
          <ListItemText primary="Millimetes (mm)" />
        </MenuItem>
        <MenuItem value="precipIn">
          <ListItemIcon>{value === "precipIn" && <Check fontSize="small" />}</ListItemIcon>
          <ListItemText primary="Inches (in)" />
        </MenuItem>
      </Select>
    </FormControl>
  );
}

export default UnitsDropdown;
