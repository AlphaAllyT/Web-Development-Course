import React, {useState} from "react";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

function Input() {
const [inputValue, setinputValue] = useState("");
function handleSubmit(event){ 
    event.preventDefault();
    setinputValue("");
    console.log(inputValue);
};
    return(
        <form onSubmit={handleSubmit} style={{textAlign: "center"}}>
            <h1>What is the weather like?</h1>
            <TextField 
                id="outlined-basic" 
                label="Search for a place..." 
                type="text" 
                size="small"
                color="success.dark"
                sx={{mr: 3, "& .MuiInputLabel-root": {fontSize: 13}, width: 300}}
                value={inputValue}
                onChange={input=>setinputValue(input.target.value)}                
            />
            <Button variant="contained" type="submit" size="medium" >Search</Button>
        </form>
    )
};

export default Input;