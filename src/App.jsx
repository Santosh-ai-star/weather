import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import "./App.css";
import { getWeatherData } from "./services/weather.service";

function App() {
  const [cityName, setCityName] = useState("");

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["weather-data", cityName],
    queryFn: () => getWeatherData(cityName),
    enabled: false,
  });

  return (
    <div className="flex justify-center items-center h-[100vh] flex-col gap-5 bg-gray-500">
      <div className="bg-white p-10">
        <input
          type="text"
          placeholder="Enter city name"
          id="cityName"
          onChange={(e) => setCityName(e.target.value)}
          className="border p-4 rounded-md weather-input"
        />
        <button
          className="bg-red-500 text-white ms-4 p-4 rounded weather-btn"
          onClick={() => {
            if (cityName) refetch();
          }}
        >
          Search Weather
        </button>

        {isLoading && <p>Loading Weather Data....</p>}
        {isError && <p>Couldn't find that city. Try again.</p>}

        {data && (
          <div>
            <p className="weather-city">City Name: {data?.name}</p>
            <p className="weather-condition">
              Weather details:{" "}
              {data?.weather?.map((item, index) => (
                <span key={index}>{item?.main}</span>
              ))}
            </p>
            <p className="weather-country">Country: {data?.sys?.country}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;