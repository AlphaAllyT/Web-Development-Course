import React from "react";
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import ListSubheader from '@mui/material/ListSubheader';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

function NavSelect() {
    return (
        <div>
            <FormControl sx={{ m: 1, minWidth: 120}}>
                <InputLabel id="grouped-select-label">
                Grouping
                </InputLabel>
                <Select
                labelId="grouped-select-label"
                defaultValue=""
                id="grouped-select"
                label="Grouping"
                >
                <MenuItem value="">
                    <em>None</em>
                </MenuItem>
                <ListSubheader>Category 1</ListSubheader>
                <MenuItem value={1}>Option 1</MenuItem>
                <MenuItem value={2}>Option 2</MenuItem>
                <ListSubheader>Category 2</ListSubheader>
                <MenuItem value={3}>Option 3</MenuItem>
                <MenuItem value={4}>Option 4</MenuItem>
                </Select>
            </FormControl>
        </div>
    )
}

export default NavSelect;