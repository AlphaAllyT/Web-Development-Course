import React from "react"
import SmallerSaved from "./Smaller_Savings/SmallerSaved";
import "./potsStyle.css";
import "./potStyleMedia.css";

function Bills() {   

    return (
        <div className="potContainer">
            <div className="potFlex">
                <h1>Recurring Bills</h1>
                <p>See details ›</p>
            </div>
            <div className="moneyFlex">  
                <SmallerSaved />
                <SmallerSaved />
                <SmallerSaved />                  
            </div>           
        </div>
    )
}

export default Bills;