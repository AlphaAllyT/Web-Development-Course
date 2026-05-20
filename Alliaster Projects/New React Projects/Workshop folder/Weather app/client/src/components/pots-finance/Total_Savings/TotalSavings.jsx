import React from "react";

import "./SavingsStyle.css";
import potImage from "./pot_icon/iconPot.svg";

function TotalSaved() {
    return (  
        <div className="tempBox">
            <div>
                <img src={potImage} alt="" />
            </div>
            <div>
                <p className="tempTitle">Total Saved</p>
                <p className="tempNumber">$850</p>
            </div>
        </div>   
    )

}

export default TotalSaved;