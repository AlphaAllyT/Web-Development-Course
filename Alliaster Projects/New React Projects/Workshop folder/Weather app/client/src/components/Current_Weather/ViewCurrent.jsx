import React from "react";

const box = {
    display: "flex", 
    justifyContent: "space-between", 
    alignItems: "center", 
    background: "#fff",
    borderRadius: "7px",
    boxShadow: "0 2px 5px #ccc",
    padding: "20px",
    width: "500px",
    height: "150px",    
}

function CurrentView() {
    return (
        <div style={box}>
            <div>
                <p>Bellville South, Cape Town</p> 
                <p>Tuesday, Dec 31, 2025</p>
            </div>
            <div style={{display:"flex"}}>
                <p style={{paddingRight: 30}}>🌏</p>
                <p>20</p>
            </div>
        </div>    
    ) 
}

export default CurrentView;