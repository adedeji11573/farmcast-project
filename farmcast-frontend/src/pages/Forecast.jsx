import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import api, { BASE_URL } from "../api/client";
import { checkFavourable, getForecast, RULES } from "../api/weather";
import { addSavedDate } from "../redux/farmSlice";
import { formatLong } from "../api/dates";
import ForecastDayCard from "../components/ForecastDayCard";
import NoteModal from "../components/NoteModal";

const Forecast = () => {
  const profile = useSelector((state) => state.profile);
  const savedDates = useSelector((state) => state.savedDates);
  const location = profile?.location;
  const dispatch = useDispatch();

  const [forecast, setforecast] = useState(null);
  const [error, seterror] = useState(null);
  const [lastChecked, setlastChecked] = useState(null);
  const [refreshing, setrefreshing] = useState(false);
  const [attempt, setattempt] = useState(0);

  const latitude = location?.latitude;
  const longitude = location?.longitude;

  useEffect(() => {
    if (latitude === undefined || longitude === undefined) return;

    const fetchWeather = async () => {
      try {
        console.log("fetching weather");

        let data = await getForecast({ latitude, longitude });
        console.log(data);
        setforecast(data);
        seterror(null);
        setlastChecked(new Date());
      } catch (error) {
        console.log(error);
        seterror(
          "Could not load the weather right now. Check your internet connection.",
        );
      }
      setrefreshing(false);
    };

    fetchWeather();

    const timer = setInterval(fetchWeather, 15 * 60 * 1000);

    return () => clearInterval(timer);
  }, [latitude, longitude, attempt]);

  const refresh = () => {
    setrefreshing(true);
    setattempt(attempt + 1);
  };
  const [onlyGood, setonlyGood] = useState(false);
  const [currentDay, setcurrentDay] = useState(null);
  const [status, setstatus] = useState(null);

  const saveDate = async (note) => {
    setstatus(null);

    const { date, ...weather } = currentDay;

    try {
      const response = await api.post("/dates", { date, note, weather });
      const { message, data } = response.data;

      dispatch(addSavedDate(data));
      setstatus({ ok: true, message: `${formatLong(date)} — ${message}` });
    } catch (error) {
      console.log(error);
      if (error.response) {
        setstatus({
          ok: false,
          message:
            error.response.data?.message ||
            `Request failed with status ${error.response.status}`,
        });
      } else {
        setstatus({
          ok: false,
          message: `Cannot reach the API at ${BASE_URL} — is the server running?`,
        });
      }
    }
  };

  if (profile && !location) {
    return (
      <div className="page page--narrow">
        <div className="empty">
          <p className="eyebrow">No farm location</p>
          <p style={{ marginTop: 8 }}>
            Tell us where your farm is to see its forecast.
          </p>
          <Link
            to={"/profile"}
            className="btn btn-ink"
            style={{ marginTop: 18 }}
          >
            Set farm location
          </Link>
        </div>
      </div>
    );
  }

  const days = forecast
    ? forecast.days.filter((day) => !onlyGood || checkFavourable(day).ok)
    : [];
  const goodCount = forecast
    ? forecast.days.filter((day) => checkFavourable(day).ok).length
    : 0;

  return (
    <div className="page page--wide">
      <div
        className="page-head row row--between"
        style={{ alignItems: "flex-end" }}
      >
        <div>
          <p className="eyebrow">Forecast · {location?.name || "…"}</p>
          <h1 className="display" style={{ fontSize: 30 }}>
            Next 7 days
          </h1>
          <p className="lede">
            {lastChecked && (
              <>
                Checked{" "}
                {lastChecked.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
                , updates every 15 min.{" "}
              </>
            )}
            Favourable = rain chance ≤ {RULES.maxRainChance}%, wind ≤{" "}
            {RULES.maxWind} km/h and a high between {RULES.minTemp}° and{" "}
            {RULES.maxTemp}°.
          </p>
        </div>

        {forecast && (
          <div className="row" style={{ gap: 8 }}>
            <button
              className="btn btn-line btn--sm"
              onClick={refresh}
              disabled={refreshing}
              title="Updates automatically every 15 min"
            >
              {refreshing ? "Refreshing…" : "↻ Refresh"}
            </button>
            <div className="seg">
              <button
                className={`btn btn--sm${!onlyGood ? " is-active" : ""}`}
                onClick={() => setonlyGood(false)}
              >
                All 7
              </button>
              <button
                className={`btn btn--sm${onlyGood ? " is-active" : ""}`}
                onClick={() => setonlyGood(true)}
              >
                Favourable ({goodCount})
              </button>
            </div>
          </div>
        )}
      </div>

      {status && (
        <div
          className={`notice ${status.ok ? "notice--ok" : "notice--bad"}`}
          role="status"
        >
          <span className="notice__tag">{status.ok ? "Saved" : "Failed"}</span>
          <span>
            {status.message}
            {status.ok && (
              <>
                {" "}
                <Link
                  to={"/saved"}
                  style={{ color: "inherit", textDecoration: "underline" }}
                >
                  View saved dates
                </Link>
              </>
            )}
          </span>
        </div>
      )}

      {error && forecast && (
        <div className="notice notice--bad" role="status">
          <span className="notice__tag">Offline</span>
          <span>
            Couldn't update the forecast — showing the last one we loaded.
          </span>
        </div>
      )}

      {error && !forecast ? (
        <div className="empty">
          <p className="eyebrow">Weather unavailable</p>
          <p style={{ marginTop: 8 }}>{error}</p>
          <button
            className="btn btn-ink"
            style={{ marginTop: 18 }}
            onClick={refresh}
            disabled={refreshing}
          >
            {refreshing ? "Trying…" : "Try again"}
          </button>
        </div>
      ) : !forecast ? (
        <div className="grid grid--auto">
          {[0, 1, 2, 3, 4, 5, 6].map((n) => (
            <div className="skeleton" key={n} style={{ height: 330 }} />
          ))}
        </div>
      ) : days.length === 0 ? (
        <div className="empty">
          <p className="eyebrow">No favourable days</p>
          <p style={{ marginTop: 8 }}>
            None of the next 7 days pass the farm rules. Check again tomorrow.
          </p>
        </div>
      ) : (
        <div className="grid grid--auto">
          {days.map((day) => (
            <ForecastDayCard
              key={day.date}
              day={day}
              saved={savedDates.some((s) => s.date === day.date)}
              onSave={setcurrentDay}
            />
          ))}
        </div>
      )}

      <NoteModal
        formKey={currentDay?.date}
        title="Save to your calendar"
        subtitle={currentDay ? formatLong(currentDay.date) : ""}
        saveLabel="Save date"
        onSave={saveDate}
      />
    </div>
  );
};

export default Forecast;
