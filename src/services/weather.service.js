// https://api.openweathermap.org/data/4.0/onecall/current?lat={lat}&lon={lon}&appid={API key}
import axios from "axios";
const ApI_URL = "https://api.openweathermap.org/data/2.5/weather";
const APP_ID = "b5b7a9b3b0962d8e7258c462a9de93ff"
export async function getWeatherData(cityName) {
    const response = await axios.get(`${ApI_URL}?q=${cityName}&appid=${APP_ID}`);
    return response.data
}