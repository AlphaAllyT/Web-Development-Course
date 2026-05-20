import React from "react";

const box = {
    background: "#fff",
    borderRadius: "7px",
    boxShadow: "0 2px 5px #ccc",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gridTemplateRows: "auto auto",
    width: "100%",
    marginTop: "20px"
};

function HourlyTemp() {
    return (
        <div style={box}>
            <div style={{display: "flex"}}>
                <p style={{padding: "0 10px 0 10px"}}>🌏</p>
                <p>3 PM</p>
            </div>
            <div>
                <p style={{display: "flex", justifyContent: "end", paddingRight: "15px"}}>20</p>
            </div>
        </div>
    )
}

export default HourlyTemp;