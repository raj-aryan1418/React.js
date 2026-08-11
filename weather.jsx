import axios from  "axios";
import { useState, useEffect } from "react";
import moment from "moment";

export function Weather(){
    const api_key ="6ad261ba57c6dfb4e7e71968a7b0bf67";
    const [city, setCity]= useState('Jhansi');
    const api_url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`; 
    const [weatherObj, setWeatherObj]= useState({weather:[{description:''}], main:{temp:0}, name:''});
    const [today] = useState(new Date());

    function LoadWeather(){
        axios.get(api_url)
        .then (response =>{
            setWeatherObj(response.data);
        })
    }


    useEffect(()=>{
        LoadWeather()
    },[city])
    return(
        <div className="container-fluid">
            <div className="card">
                <div className="card-header">
                    <div className="fw-bold fs-1">{weatherObj.name}</div>
                    <div>{moment(today).format('DD dddd-MMMM-YYYY')}</div>
                </div>
                <div className="card-body">
                    <div className="fs-2 fw-bold">{weatherObj.main.temp.toFixed(0)}&deg;C</div>
                </div>
                <div className="card-footer">

                    <div className="fs-4 fw-bold">{weatherObj.weather[0].description.toUpperCase()}</div>

                </div>
            </div>

        </div>
    )

}