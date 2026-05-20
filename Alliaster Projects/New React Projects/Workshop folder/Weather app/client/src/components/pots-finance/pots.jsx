import React from "react"
import TotalSaved from "./Total_Savings/TotalSavings";
import SmallerSaved from "./Smaller_Savings/SmallerSaved";
import "./potsStyle.css";
import "./potStyleMedia.css";

function Pots() {   

    return (
        <div className="potContainer">
            <div className="potFlex">
                <h1>Pots</h1>
                <p>See details ›</p>
            </div>
            <div className="moneyFlex">          
                <div>
                    <TotalSaved />
                </div>
                <div className="gridmoneyContainer">
                    <SmallerSaved />
                    <SmallerSaved />
                    <SmallerSaved />
                    <SmallerSaved />
                </div>   
            </div>           
        </div>
    )
}

export default Pots;