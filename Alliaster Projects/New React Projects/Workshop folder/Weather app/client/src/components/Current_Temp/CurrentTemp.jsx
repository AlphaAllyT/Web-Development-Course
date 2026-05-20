import React from "react";

const box = {
    background: "#fff",
    borderRadius: "7px",
    boxShadow: "0 2px 5px #ccc",
    padding: "10px",
    width: "120px",
    height: "80px",    
}

function CurrentTemp() {
    return (
        <div style={box}>
            <p>Feels like</p>
            <p>18</p>
        </div>
    )

}

export default CurrentTemp;