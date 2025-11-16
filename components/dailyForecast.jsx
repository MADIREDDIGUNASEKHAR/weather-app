import Image from "next/image";
import { getWeatherCodeName } from "../utils";

const renderDailyForecast = (weatherData, tempUnit) => {
    if (!weatherData) return null;

    const daily = weatherData.daily;
    const days = [];

    for (let i = 0; i < 7; i++) {
        const date = new Date(daily.time[i]);
        const dayOfWeek = new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(date);
        const weatherCodeName = getWeatherCodeName(daily.weather_code[i]);
        const dailyHigh = Math.round(daily.temperature_2m_max[i]);
        const dailyLow = Math.round(daily.temperature_2m_min[i]);

        days.push(
            <div key={i} id={`dvForecastDay${i + 1}`} className="block daily__day">
                <p className="daily__day-title">{dayOfWeek}</p>
                <Image
                    className="daily__day-icon"
                    src={`/assets/images/icon-${weatherCodeName}.webp`}
                    alt={weatherCodeName}
                    width="320"
                    height="320"
                />
                <div className="daily__day-temps">
                    <p className="daily__day-high">{dailyHigh}°{tempUnit}</p>
                    <p className="daily__day-low">{dailyLow}°{tempUnit}</p>
                </div>
            </div>
        );
    }

    return days;
};

export default function DailyForecast({ weatherData, tempUnit }) {
    return (
        <section className="daily">
            <h2 className="section__title daily__title">Daily forecast</h2>
            <div className="daily__forecast">
                {weatherData && renderDailyForecast(weatherData, tempUnit)}
            </div>
        </section>
    );
}
