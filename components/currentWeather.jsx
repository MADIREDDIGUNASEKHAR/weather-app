import Image from "next/image";
import { getWeatherCodeName } from "../utils";
export default function CurrentWeather({ cityName, countryName, currentDate, weatherData, tempUnit }) {
    return (
        <section className="current">
            <h2 className="visually-hidden">Current Location Temperature</h2>

            <div className="current__weather">
                <div className="current__location">
                    <div id="dvCityCountry" className="current__city">
                        {cityName}, {countryName}
                    </div>
                    <div id="dvCurrDate" className="current__date">
                        {currentDate}
                    </div>
                </div>
                <div className="current__info">
                    <Image
                        className="current__icon"
                        src={weatherData ? `/assets/images/icon-${getWeatherCodeName(weatherData.current.weather_code)}.webp` : "/assets/images/icon-sunny.webp"}
                        alt=""
                        width="320"
                        height="320"
                    />
                    <div className="current__temp">
                        <span id="dvCurrTemp">
                            {weatherData ? Math.round(weatherData.current.temperature_2m) : '20'}
                        </span>°{tempUnit}
                    </div>
                </div>
            </div>

            <div className="current__conditions">
                <div className="block current__condition">
                    <p className="current__condition-title">Feels Like</p>
                    <p className="current__condition-value">
                        <span id="pFeelsLike">
                            {weatherData ? Math.round(weatherData.current.apparent_temperature) : ''}
                        </span>°{tempUnit}
                    </p>
                </div>
                <div className="block current__condition">
                    <p className="current__condition-title">Humidity</p>
                    <p className="current__condition-value">
                        <span id="pHumidity">
                            {weatherData ? weatherData.current.relative_humidity_2m : ''}
                        </span>%
                    </p>
                </div>
                <div className="block current__condition">
                    <p className="current__condition-title">Wind</p>
                    <p id="pWind" className="current__condition-value">
                        {weatherData ? `${weatherData.current.wind_speed_10m} ${weatherData.current_units.wind_speed_10m.replace("mp/h", "mph")}` : ''}
                    </p>
                </div>
                <div className="block current__condition">
                    <p className="current__condition-title">Precipitation</p>
                    <p id="pPrecipitation" className="current__condition-value">
                        {weatherData ? `${weatherData.current.precipitation} ${weatherData.current_units.precipitation.replace("inch", "in")}` : ''}
                    </p>
                </div>
            </div>
        </section>

    )
}
