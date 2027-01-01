import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { checkFavourable, describeCode, getForecast } from "../api/weather";
import { getUser } from "../api/session";
import { formatLong, isPast, weekday } from "../api/dates";
import CurrentWeather from "../components/CurrentWeather";
import SavedDateCard from "../components/SavedDateCard";

const Dashboard = () => {
  const user = getUser();
  const profile = useSelector((state) => state.profile);
  const savedDates = useSelector((state) => state.savedDates);
  const loaded = useSelector((state) => state.loaded);
  const location = profile?.location;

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

  const upcoming = savedDates.filter((d) => !isPast(d.date));
  const today = forecast?.days[0];
  const nextGood = forecast?.days.find((day) => checkFavourable(day).ok);

  return (
    <div className="page page--wide">
      <header className="page-head">
        <p className="eyebrow">
          Dashboard{profile?.farmname ? ` · ${profile.farmname}` : ""}
        </p>
        <h1 className="display" style={{ fontSize: 34 }}>
          Good day, {user?.firstname || "farmer"}.
        </h1>
        {forecast && (
          <p className="lede">
            {nextGood ? (
              <>
                Next favourable field day:{" "}
                <strong style={{ color: "var(--ink)" }}>
                  {formatLong(nextGood.date)}
                </strong>
                .
              </>
            ) : (
              "No favourable field days in the next 7 days — keep an eye on the forecast."
            )}
          </p>
        )}
      </header>

      {profile && !location ? (
        <div className="empty">
          <p className="eyebrow">Step 02 — Farm location</p>
          <p style={{ marginTop: 8 }}>
            Set where your farm is so we can show its weather.
          </p>
          <Link
            to={"/profile"}
            className="btn btn-ink"
            style={{ marginTop: 18 }}
          >
            Set farm location
          </Link>
        </div>
      ) : (
        <div className="split">
          <div className="stack">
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
            ) : !forecast || !location ? (
              <>
                <div className="skeleton" style={{ height: 250 }} />
                <div className="skeleton" style={{ height: 130 }} />
              </>
            ) : (
              <>
                {error && (
                  <div className="notice notice--bad" role="status">
                    <span className="notice__tag">Offline</span>
                    <span>
                      Couldn't update the weather — showing what we had at{" "}
                      {lastChecked?.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                      .
                    </span>
                  </div>
                )}

                <CurrentWeather
                  current={forecast.current}
                  location={location}
                  today={today}
                  lastChecked={lastChecked}
                  refreshing={refreshing}
                  onRefresh={refresh}
                />

                <div className="panel">
                  <div className="panel__head">
                    <span className="eyebrow">This week</span>
                    <Link to={"/forecast"} className="btn btn-ghost btn--sm">
                      Full forecast →
                    </Link>
                  </div>
                  <div className="panel__body">
                    <div className="day-strip">
                      {forecast.days.map((day) => {
                        const good = checkFavourable(day).ok;
                        return (
                          <Link
                            to={"/forecast"}
                            key={day.date}
                            className={`tile${good ? " day--good" : ""}`}
                            title={describeCode(day.code).label}
                          >
                            <p className="eyebrow">{weekday(day.date)}</p>
                            <p
                              style={{
                                fontSize: 22,
                                margin: "6px 0",
                                filter: "grayscale(1)",
                              }}
                            >
                              {describeCode(day.code).icon}
                            </p>
                            <p style={{ fontWeight: 600 }}>{day.tmax}°</p>
                            <p
                              className="mono"
                              style={{ color: "var(--muted)" }}
                            >
                              {day.rainChance}% ☂
                            </p>
                          </Link>
                        );
                      })}
                    </div>
                    <p className="hint">
                      Outlined days are favourable for field work.
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="panel">
            <div className="panel__head">
              <span className="eyebrow">Upcoming saved dates</span>
              <span className="chip">{upcoming.length}</span>
            </div>

            <div
              className="panel__body"
              style={{ paddingTop: 4, paddingBottom: 4 }}
            >
              {!loaded ? (
                <div
                  className="skeleton"
                  style={{ height: 120, margin: "14px 0" }}
                />
              ) : upcoming.length === 0 ? (
                <div style={{ padding: "28px 0", textAlign: "center" }}>
                  <p className="meta">No upcoming dates saved yet.</p>
                  <Link
                    to={"/forecast"}
                    className="btn btn-ink btn--sm"
                    style={{ marginTop: 14 }}
                  >
                    Find a good day
                  </Link>
                </div>
              ) : (
                <div className="list-flush">
                  {upcoming.slice(0, 5).map((saved) => (
                    <SavedDateCard key={saved._id} saved={saved} compact />
                  ))}
                </div>
              )}
            </div>

            <div
              className="panel__foot"
              style={{ justifyContent: "space-between" }}
            >
              <span className="meta">{savedDates.length} saved in total</span>
              <Link to={"/saved"} className="btn btn-line btn--sm">
                Manage all
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
