import express from "express";
import axios from "axios";

const port = 3000;
const app = express();

app.use(express.static("public"));
app.use(express.urlencoded({extended: true}));

app.set("view engine", "ejs")

app.get("/", (req, res)=> {
    res.render("index",{
        //current
        feel: null, humid: null, placeCountry: null, placeName: null, time : null , temperature : null , wind :  "waiting",
        //hourly
        hourly : null,
        //daily
        daily : null, 
    });
});

app.post("/submit", async (req, res)=> {

    const placeName = req.body.search;

    const responseCor = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${placeName}&count=10&language=en&format=json`);

    const results = responseCor.data.results[0];
    //console.log(results);
    const latiTude = results.latitude;
    const longiTude = results.longitude;

    const responseWeather = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${latiTude}&longitude=${longiTude}&daily=temperature_2m_max,wind_speed_10m_max&hourly=temperature_2m&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m`);

    //console.log(responseWeather.data);

    //units
    const tempUnit = responseWeather.data.current_units.temperature_2m;
    const percUnit = responseWeather.data.current_units.relative_humidity_2m;
    const kmUnit = responseWeather.data.current_units.wind_speed_10m;

    //current const
    const responseWeatherTime = responseWeather.data.current.time;  
    //format time
    const date = new Date(responseWeatherTime);
    const formattedDate = new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
    }).format(date);

    const responseWeatherTemp = responseWeather.data.current.temperature_2m;     
    const responseWeatherWind = responseWeather.data.current.wind_speed_10m; 
    const responseWeatherFeel = responseWeather.data.current.apparent_temperature; 
    const responseWeatherHumid = responseWeather.data.current.relative_humidity_2m; 

    const responseWeatherDay = responseWeather.data.daily.time; 
    const changedayFormat = responseWeatherDay.map(mapDate =>  {
        const dayDate = new Date(mapDate);
        return new Intl.DateTimeFormat("en-US", {weekday: "long"}).format(dayDate)});   
          
    console.log(changedayFormat);
    
    const responseWeatherDayTemp = responseWeather.data.daily.temperature_2m_max; 
    const responseWeatherDayWind = responseWeather.data.daily.wind_speed_10m_max; 

    //hourly const
    const responseWeatherHourly = responseWeather.data.hourly.time.slice(0, 23);
        const timeAmPm = responseWeatherHourly.map(time => 
            new Date(time).toLocaleTimeString("en-US", { hour: "numeric", hour12: true })
        );
    const responseWeatherHourTemp = responseWeather.data.hourly.temperature_2m.slice(0, 23);

    //daily


    res.render("index",{
        //place name
        placeName : results.name, placeCountry: results.country,
        //current
        time : formattedDate , temperature : responseWeatherTemp+tempUnit, wind : responseWeatherWind+kmUnit, feel: responseWeatherFeel+tempUnit, humid: responseWeatherHumid+percUnit,
        //hourly
        hourly : timeAmPm[0], hourlyTemp : responseWeatherHourTemp[0]+tempUnit,
        hourly2 : timeAmPm[1], hourlyTemp2 : responseWeatherHourTemp[1]+tempUnit,
        hourly3 : timeAmPm[2], hourlyTemp3 : responseWeatherHourTemp[2]+tempUnit,
        hourly4 : timeAmPm[3], hourlyTemp4 : responseWeatherHourTemp[3]+tempUnit,
        hourly5 : timeAmPm[4], hourlyTemp5 : responseWeatherHourTemp[4]+tempUnit,
        hourly6 : timeAmPm[5], hourlyTemp6 : responseWeatherHourTemp[5]+tempUnit,
        hourly7 : timeAmPm[6], hourlyTemp7 : responseWeatherHourTemp[6]+tempUnit,
        hourly8 : timeAmPm[7], hourlyTemp8 : responseWeatherHourTemp[7]+tempUnit,
        hourly9 : timeAmPm[8], hourlyTemp9 : responseWeatherHourTemp[8]+tempUnit,
        hourly10 : timeAmPm[9], hourlyTemp10 : responseWeatherHourTemp[9]+tempUnit,
        hourly11 : timeAmPm[10], hourlyTemp11 : responseWeatherHourTemp[10]+tempUnit,
        hourly12 : timeAmPm[11], hourlyTemp12 : responseWeatherHourTemp[11]+tempUnit,        

        //daily
        daily : changedayFormat[0],
        dailyWind : responseWeatherDayWind[0]+tempUnit,
        dailyTemp : responseWeatherDayTemp[0]+kmUnit,
        daily2 : changedayFormat[1],
        dailyWind2 : responseWeatherDayWind[1]+tempUnit,
        dailyTemp2 : responseWeatherDayTemp[1]+kmUnit,
        daily3 : changedayFormat[2],
        dailyWind3 : responseWeatherDayWind[2]+tempUnit,
        dailyTemp3 : responseWeatherDayTemp[2]+kmUnit,
        daily4 : changedayFormat[3],
        dailyWind4 : responseWeatherDayWind[3]+tempUnit,
        dailyTemp4 : responseWeatherDayTemp[3]+kmUnit,
        daily5 : changedayFormat[4],
        dailyWind5 : responseWeatherDayWind[4]+tempUnit,
        dailyTemp5 : responseWeatherDayTemp[4]+kmUnit,
        daily6 : changedayFormat[5],
        dailyWind6 : responseWeatherDayWind[5]+tempUnit,
        dailyTemp6 : responseWeatherDayTemp[5]+kmUnit,
        daily7 : changedayFormat[6],
        dailyWind7 : responseWeatherDayWind[6]+tempUnit,
        dailyTemp7 : responseWeatherDayTemp[6]+kmUnit,

    });

});

app.listen(port, ()=>{
    console.log(`Sever running on port ${port}`)
});