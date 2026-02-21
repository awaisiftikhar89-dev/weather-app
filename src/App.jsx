import { useState } from "react";
import SearchBar from "./components/SearchBar";
import Weather from "./components/Weather";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "9bcec7b91f25f8eac8c848bfafd1ac77";

  const fetchWeather = async (city) => {
    if (!city) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      //  error handling
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("City not found. Please enter a valid city.");
        } else if (response.status === 429) {
          throw new Error("API limit exceeded. Try again later.");
        } else if (response.status === 401) {
          throw new Error("Invalid API key. Please check your API key.");
        } else {
          throw new Error(`Error: ${response.status}`);
        }

      }

      const data = await response.json();
      setWeather(data);

    } catch (err) {
      if (err.message === "Failed to fetch") {
        setError("Network error. Please check your internet connection.");
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1> Weather App</h1>

      <SearchBar onSearch={fetchWeather} />

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {weather && <Weather data={weather} />}
    </div>
  );
}

export default App;