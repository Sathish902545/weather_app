import React, { useEffect, useState } from 'react'
import './App.css'
import searchIcon from './assets/search.png'
import humidityIcon from './assets/humidity.png'
import windIcon from './assets/wind.png'
import cloudIcon from './assets/cloudy-day-1.svg'
import clearIcon from './assets/animated/day.svg'
import drizzleIcon from './assets/animated/rainy-1.svg'
import rainIcon from './assets/animated/rainy-7.svg'
import snowIcon from './assets/animated/snowy-6.svg'





const WeatherDetails = ({icon,temp,city,country,lat,log,humidity,wind}) => {
  return(<>
    <div className="image" >
      <img src={icon} alt="Image" />
    </div>
    <div className="temp">{temp}°C</div>
    <div className="location">{city}</div>
    <div className="country">{country}</div>
    <div className="cord">
      <div>
        <span className='lat'>latitude</span>
        <span>{lat}</span>
      </div>
      <div>
        <span className='log'>longitude</span>
        <span>{log}</span>
      </div>
    </div>
    <div className="data-container">
      <div className="element">
        <img src={humidityIcon} alt="humidity" className='icon'/>
        <div className="data">
          <div className="humidity-percent">{humidity}%</div>
          <div className="text">Humidity</div>
        </div>
      </div>
      <div className="element">
        <img src={windIcon} alt="wind" className='icon'/>
        <div className="data">
          <div className="wind-percent">{wind} km/h</div>
          <div className="text">Humidity</div>
      </div>
    </div>
    </div>
  </>)
}

const App = () => {

  let api_key = '0ce08a216c5964dcefab8e4946890756'
  const [text,setText] = useState('Chennai');

  const [icon,setIcon] = useState(snowIcon);
  const [temp,setTemp] = useState(0);
  const [city,setCity] = useState("Chennai");
  const [country,setCountry] = useState('IN');
  const [lat,setLat] = useState(0);
  const [log,setLog] = useState(0);
  const [humidity,setHumidity] = useState(0);
  const [wind,setWind] = useState(0);

  const [cityNotFound,setCityNotFound] = useState(false);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState(null);

  const weatherIconMap = {
    "01d": clearIcon,
    "01n": clearIcon,
    "02d": cloudIcon,
    "02n": cloudIcon,
    "03d": drizzleIcon,
    "03n": drizzleIcon,
    "04d": drizzleIcon,
    "04n": drizzleIcon,
    "09d": rainIcon,
    "09n": rainIcon,
    "10n": rainIcon,
    "10n": rainIcon,
    "13d": snowIcon,
    "13n": snowIcon,

  }

  const search = async () => {
    setLoading(true)

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}&units=Metric`
    try{
      let res = await fetch(url);
      let data = await res.json();
      //console.log(data)
      if(data.cod === '404'){
        console.log("City not found");
        setCityNotFound(true);
        setLoading(false)
      }

      setHumidity(data.main.humidity);
      setWind(data.wind.speed);
      setTemp(Math.floor(data.main.temp));
      setCity(data.name);
      setCountry(data.sys.country)
      setLog(data.coord.lon);
      setLat(data.coord.lat);
      const weatherIconCode = data.weather[0].icon;
      setIcon(weatherIconCode[weatherIconCode] || clearIcon)
      setCityNotFound(false)

    }catch(error){
      console.error("An error occurred:",error.message);
      setError('an error occurred while fetching wearther data.');
    }finally{
      setLoading(false);
    }
  
  };

  const handleCity = (e) => {
    setText(e.target.value)
  }

  const handleKeyDown = (e) => {
    if(e.key==="Enter"){
      search();
    }
  }

  useEffect ( function () {
    search();
  },[])

  return (
    <>
      <div className="container">
        <div className="input-container">
          <input type="text" className='cityInput' placeholder='Search City' value={text} onChange={handleCity} onKeyDown={handleKeyDown}/>
          <div className="search-icon" onClick={() => search()}>
            <img src={searchIcon} alt="Search" width='37px' className='search-icon'/>
          </div>
        </div>

        {loading && !cityNotFound && <div className="loading-message">Loading...</div>}
        {error && <div className="error-message">{error}</div>}
        {cityNotFound && <div className="city-not-found">City not found</div>}

          {!loading && <WeatherDetails icon={icon} temp={temp} city={city} country={country}
           lat={lat} log={log} humidity={humidity} wind={wind}/>}


      <p className='copyright'>Designed by <span>Sathish S</span></p>
      </div>
    </>
  )
}

export default App
