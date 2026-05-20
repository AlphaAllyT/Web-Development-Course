import React from "react";

const box = {
    background: "#fff",
    borderRadius: "7px",
    boxShadow: "0 2px 5px #ccc",
    width: "60px",
    height: "120px",
    padding: "5px 20px 10px 20px"
};


function DailyTemp() {
    return (
        <div style={box}>
            <div style={{textAlign: "center"}}>
                <p>Mon</p>
            </div>
            <div style={{textAlign: "center"}}>
                <p>🌏</p>
            </div>
            <div style={{display: "flex", justifyContent: "space-between"}}>
                <p>30</p>
                <p>14</p>
            </div>
        </div>
    )
}

export default DailyTemp;