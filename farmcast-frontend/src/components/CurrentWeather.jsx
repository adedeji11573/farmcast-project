import React from "react";
import { describeCode } from "../api/weather";

const CurrentWeather = ({
  current,
  location,
  today,
  lastChecked,
  refreshing,
  onRefresh,
}) => {
  const { label, icon } = describeCode(current.code);

  const updated = new Date(current.time).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="panel">
      <div className="panel__head">
        <span className="eyebrow">Right now · {location.name}</span>
        <span className="chip" title="Time of the latest weather reading">
          reading {updated}
        </span>
      </div>

      <div className="panel__body">
        <div className="wx-hero">
          <span className="wx-icon" aria-hidden="true">
            {icon}
          </span>
          <div>
            <div className="wx-temp">{current.temp}°</div>
            <p className="meta" style={{ marginTop: 6 }}>
              {label} · feels like {current.feels}°
              {today && (
                <>
                  {" "}
                  · high {today.tmax}° / low {today.tmin}°
                </>
              )}
            </p>
          </div>
        </div>

        <div className="stat-row">
          <div>
            <span className="eyebrow">Humidity</span>
            <strong>{current.humidity}%</strong>
          </div>
          <div>
            <span className="eyebrow">Wind</span>
            <strong>{current.wind} km/h</strong>
          </div>
          <div>
            <span className="eyebrow">Rain chance</span>
            <strong>{today ? `${today.rainChance}%` : "–"}</strong>
          </div>
          <div>
            <span className="eyebrow">Rain now</span>
            <strong>{current.rain} mm</strong>
          </div>
        </div>
      </div>

      <div className="panel__foot" style={{ justifyContent: "space-between" }}>
        <span className="meta">
          {lastChecked && (
            <>
              Checked{" "}
              {lastChecked.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}{" "}
              ·{" "}
            </>
          )}
          updates automatically every 15 min
        </span>
        {onRefresh && (
          <button
            className="btn btn-line btn--sm"
            onClick={onRefresh}
            disabled={refreshing}
          >
            {refreshing ? "Refreshing…" : "↻ Refresh"}
          </button>
        )}
      </div>
    </div>
  );
};

export default CurrentWeather;
