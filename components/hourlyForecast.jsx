import Image from 'next/image'

export default function HourlyForecast({ dayOptions, selectedDay, setSelectedDay, hourlyData, tempUnit }) {
    return (
        <section className="hourly">
            <div className="hourly__content">
                <div className="hourly__header">
                    <h2 className="section__title hourly__title">Hourly forecast</h2>
                    <select
                        className="dropdown hourly__select"
                        name="hourly__select"
                        id="ddlDay"
                        value={selectedDay}
                        onChange={(e) => setSelectedDay(e.target.value)}
                    >
                        {dayOptions.map(day => (
                            <option key={day.value} className="hourly__select-day" value={day.value}>
                                {day.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="hourly__hours">
                    {hourlyData.map((hour) => (
                        <div key={hour.id} id={`dvForecastHour${hour.id}`} className="hourly__hour">
                            <Image
                                className="hourly__hour-icon"
                                src={`/assets/images/icon-${hour.weatherCodeName}.webp`}
                                alt={hour.weatherCodeName}
                                width="320"
                                height="320"
                            />
                            <p className="hourly__hour-time">{hour.hour}</p>
                            <p className="hourly__hour-temp">{hour.temp}°{tempUnit}</p>

                        </div>
                    ))}
                </div>
            </div>
        </section>)
}
