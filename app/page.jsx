'use client'
import Link from 'next/link';
import { useState, useEffect } from 'react';
import Header from "../components/header";
import Hero from "../components/hero";
import HourlyForecast from "../components/hourlyForecast";
import DailyForecast from "../components/dailyForecast";
import CurrentWeather from "../components/currentWeather";
import { getWeatherCodeName } from "../utils";

export default function WeatherApp() {
  // SETTINGS
  const [tempUnit, setTempUnit] = useState("C");   // C or F
  const [windUnit, setWindUnit] = useState("kmh"); // kmh or mph
  const [precipUnit, setPrecipUnit] = useState("mm"); // mm or inch

  // LOCATION
  const [lat, setLat] = useState(null);
  const [lon, setLon] = useState(null);

  // WEATHER UI STATES
  const [selectedDay, setSelectedDay] = useState(0);
  const [searchText, setSearchText] = useState('');
const [cityName, setCityName] = useState('Bengaluru');
const [countryName, setCountryName] = useState('IN');

  const [currentDate, setCurrentDate] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [dayOptions, setDayOptions] = useState([]);

  // GENERATE NEXT 7 DAYS
  const populateDayOfWeek = () => {
    const days = [];
    let currDate = new Date();

    for (let i = 0; i < 7; i++) {
      const currDay = new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(currDate);
      days.push({ value: i, label: currDay });
      currDate.setDate(currDate.getDate() + 1);
    }
    setDayOptions(days);
  };

  // GEO SEARCH
  const getGeoData = async (search) => {
    const url = `https://nominatim.openstreetmap.org/search?q=${search}&format=jsonv2&addressdetails=1`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      const latitude = result[0].lat;
      const longitude = result[0].lon;

      setLat(latitude);
      setLon(longitude);

      loadLocationData(result);
      getWeatherData(latitude, longitude);

    } catch (error) {
      console.error(error.message);
    }
  };

  // SET CITY + DATE
  const loadLocationData = (locationData) => {
    const location = locationData[0].address;
    setCityName(location.city || location.town || location.village);
    setCountryName(location.country_code.toUpperCase());

    const dateOptions = {
      year: "numeric",
      month: "short",
      day: "numeric",
      weekday: "long",
    };

    const currDate = new Intl.DateTimeFormat("en-US", dateOptions).format(new Date());
    setCurrentDate(currDate);
  };

  // WEATHER FETCH
  const getWeatherData = async (latitude, longitude) => {
    let tempType = tempUnit === "F" ? "fahrenheit" : "celsius";
    let windType = windUnit === "mph" ? "mph" : "kmh";
    let precipType = precipUnit === "inch" ? "inch" : "mm";

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,weather_code&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,precipitation,wind_speed_10m&temperature_unit=${tempType}&wind_speed_unit=${windType}&precipitation_unit=${precipType}`;

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Response status: ${response.status}`);

      const data = await response.json();
      setWeatherData(data);

    } catch (error) {
      console.error(error.message);
    }
  };

  // SEARCH
  const handleSearch = (value = searchText) => {
    if (value) getGeoData(value);
  };

  // MULTI-UNIT SETTINGS HANDLER
  const handleUnitsChange = (setting, value) => {
    if (setting === "temp") setTempUnit(value);
    if (setting === "wind") setWindUnit(value);
    if (setting === "precip") setPrecipUnit(value);

    if (lat && lon) getWeatherData(lat, lon);
  };

  // HOURLY DATA BUILDER
  const loadHourlyForecast = () => {
    if (!weatherData) return [];

    const dayIndex = parseInt(selectedDay, 10);
    const start = 24 * dayIndex;
    const end = start + 24;

    return Array.from({ length: 24 }, (_, i) => {
      const idx = start + i;
      const weatherCodeName = getWeatherCodeName(weatherData.hourly.weather_code[idx]);
      const temp = Math.round(weatherData.hourly.temperature_2m[idx]);
      const hour = new Date(weatherData.hourly.time[idx]).toLocaleString("en-US", {
        hour: "numeric",
        hour12: true
      });

      return { weatherCodeName, temp, hour, id: i + 1 };
    });
  };

  const hourlyData = loadHourlyForecast();

  // ON LOAD
  useEffect(() => {
    populateDayOfWeek();
    handleSearch("Bengaluru");
  }, []);

  // UPDATE HOURLY WHEN DAY CHANGES
  useEffect(() => {
    if (weatherData) loadHourlyForecast();
  }, [selectedDay, weatherData]);

  return (
    <>
      <Link href="#main" className="visually-hidden skip-link">Skip to main content</Link>

      <Header
        tempUnit={tempUnit}
        windUnit={windUnit}
        precipUnit={precipUnit}
        handleUnitsChange={handleUnitsChange}
      />

      <main id="main" className="main wrapper">
        <Hero handleSearch={handleSearch} searchText={searchText} setSearchText={setSearchText} />

        <div className="dashboard">
          <CurrentWeather 
  cityName={cityName} 
  countryName={countryName} 
  currentDate={currentDate} 
  weatherData={weatherData}
  tempUnit={tempUnit}
/>

          <DailyForecast weatherData={weatherData} tempUnit={tempUnit} />

          <HourlyForecast 
  dayOptions={dayOptions} 
  hourlyData={hourlyData} 
  selectedDay={selectedDay} 
  setSelectedDay={setSelectedDay}
  tempUnit={tempUnit}
/>

        </div>
      </main>
    </>
  );
}
