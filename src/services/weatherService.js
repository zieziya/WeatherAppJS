import axios from "axios";

const API_KEY = "11b642c5cf0b69af6ee4a9393679d909";

export const getWeather = async (city) => {
  const res = await axios.get(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  );
  return res.data;
};