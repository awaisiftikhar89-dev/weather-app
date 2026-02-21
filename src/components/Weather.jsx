function Weather({ data }) {
    return (
        <div className="weather-card">
            <h2>{data.name}</h2>
            <p><strong>Temperature:</strong> {data.main.temp}°C</p>
            <p><strong>Humidity:</strong> {data.main.humidity}%</p>
            <p><strong>Condition:</strong> {data.weather[0].description}</p>
            <p><strong>Wind Speed:</strong> {data.wind.speed} m/s</p>
        </div>
    );
}

export default Weather;