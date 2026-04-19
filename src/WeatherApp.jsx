import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";
export default function WeatherApp() {
    const [WeatherInfo, setWeatherInfo] = useState({
   
        city: "Delhi",
        temp: 34.05,
        feelsLike: 32.86,
        tempMin: 34.05,
        tempMax: 34.05,
        humidity: 1005,
        weather: "haze",
    });
    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    };
    return (
        <div>
            <h1 style={{ color: "black" }}>Weather App</h1>
             
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={WeatherInfo } />

           
        </div>
    );
}