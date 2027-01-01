import axios from "axios";

const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const GEOCODE_URL = "https://geocoding-api.open-meteo.com/v1/search";

export const getForecast = async ({ latitude, longitude }) => {
  const res = await axios.get(FORECAST_URL, {
    params: {
      latitude,
      longitude,
      current:
        "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m",
      daily:
        "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,wind_speed_10m_max",
      hourly: "relative_humidity_2m",
      timezone: "auto",
      forecast_days: 7,
    },
  });

  return shapeForecast(res.data);
};

const shapeForecast = (data) => {
  const { current, daily, hourly } = data;

  const humidityByDay = {};
  hourly.time.forEach((time, i) => {
    const day = time.slice(0, 10);
    humidityByDay[day] = humidityByDay[day] || [];
    humidityByDay[day].push(hourly.relative_humidity_2m[i]);
  });

  const days = daily.time.map((date, i) => {
    const values = humidityByDay[date] || [];
    const humidity = values.length
      ? Math.round(values.reduce((a, b) => a + b, 0) / values.length)
      : null;

    return {
      date,
      code: daily.weather_code[i],
      tmax: Math.round(daily.temperature_2m_max[i]),
      tmin: Math.round(daily.temperature_2m_min[i]),
      rainChance: daily.precipitation_probability_max[i] ?? 0,
      rainSum: daily.precipitation_sum[i] ?? 0,
      wind: Math.round(daily.wind_speed_10m_max[i]),
      humidity,
    };
  });

  return {
    current: {
      time: current.time,
      temp: Math.round(current.temperature_2m),
      feels: Math.round(current.apparent_temperature),
      humidity: current.relative_humidity_2m,
      rain: current.precipitation,
      wind: Math.round(current.wind_speed_10m),
      code: current.weather_code,
    },
    days,
    timezone: data.timezone,
  };
};

export const searchPlaces = async (name) => {
  const res = await axios.get(GEOCODE_URL, {
    params: { name, count: 6, language: "en", format: "json" },
  });

  return (res.data.results || []).map((place) => ({
    id: place.id,
    name: place.name,
    region: place.admin1 || "",
    country: place.country || "",
    latitude: place.latitude,
    longitude: place.longitude,
  }));
};

export const describeCode = (code) => {
  if (code === 0) return { label: "Clear sky", icon: "☀️" };
  if (code <= 2) return { label: "Partly cloudy", icon: "⛅" };
  if (code === 3) return { label: "Overcast", icon: "☁️" };
  if (code <= 48) return { label: "Fog", icon: "🌫️" };
  if (code <= 57) return { label: "Drizzle", icon: "🌦️" };
  if (code <= 67) return { label: "Rain", icon: "🌧️" };
  if (code <= 77) return { label: "Snow", icon: "❄️" };
  if (code <= 82) return { label: "Rain showers", icon: "🌧️" };
  if (code <= 86) return { label: "Snow showers", icon: "🌨️" };
  return { label: "Thunderstorm", icon: "⛈️" };
};

export const RULES = {
  maxRainChance: 40,
  maxWind: 20,
  minTemp: 18,
  maxTemp: 35,
};

export const checkFavourable = (day) => {
  const reasons = [];

  if (day.rainChance > RULES.maxRainChance)
    reasons.push(`${day.rainChance}% rain chance`);
  if (day.wind > RULES.maxWind) reasons.push(`windy (${day.wind} km/h)`);
  if (day.tmax > RULES.maxTemp) reasons.push(`too hot (${day.tmax}°)`);
  if (day.tmax < RULES.minTemp) reasons.push(`too cold (${day.tmax}°)`);

  return { ok: reasons.length === 0, reasons };
};
