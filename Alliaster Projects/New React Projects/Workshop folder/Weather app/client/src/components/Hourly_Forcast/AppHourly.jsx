import react from 'react'
import HourlyForcast from './HourlyForcast';
import HourlyTemp from './HourlyTemp';

const box = {
    background: "#fff",
    borderRadius: "7px",
    boxShadow: "0 2px 5px #ccc",
    width: "300px",
    padding: "20px"
};

function AppHourly() {
    return (
        <div style={box}>
            <div style={{display: "flex", justifyContent: "space-between"}}>
                <p>Hourly forecast</p>
                <HourlyForcast />
            </div>
            <div>
                <HourlyTemp />
                <HourlyTemp />
                <HourlyTemp />
                <HourlyTemp />
                <HourlyTemp />
                <HourlyTemp />
                <HourlyTemp />
            </div>
        </div>
    )
}

export default AppHourly;