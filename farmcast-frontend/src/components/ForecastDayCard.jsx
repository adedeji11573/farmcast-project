import React from "react";
import { checkFavourable, describeCode } from "../api/weather";
import { formatDay, todayIso } from "../api/dates";

const ForecastDayCard = ({ day, saved, onSave }) => {
  const { label, icon } = describeCode(day.code);
  const { ok, reasons } = checkFavourable(day);

  return (
    <div className={`tile day${ok ? " day--good" : ""}`}>
      <div className="row row--between">
        <div>
          <p className="eyebrow">
            {day.date === todayIso()
              ? "Today"
              : formatDay(day.date).split(",")[0]}
          </p>
          <h3 className="title" style={{ marginTop: 4 }}>
            {formatDay(day.date)}
          </h3>
        </div>
        <span className="wx-icon wx-icon--sm" aria-hidden="true">
          {icon}
        </span>
      </div>

      <div>
        <p style={{ fontSize: 26, fontWeight: 650, letterSpacing: "-0.03em" }}>
          {day.tmax}°{" "}
          <span className="meta" style={{ fontSize: 16 }}>
            / {day.tmin}°
          </span>
        </p>
        <p className="meta">{label}</p>
      </div>

      <div className="day__stats">
        <div>
          <span className="eyebrow">Rain chance</span>
          <strong>{day.rainChance}%</strong>
        </div>
        <div>
          <span className="eyebrow">Rainfall</span>
          <strong>{day.rainSum} mm</strong>
        </div>
        <div>
          <span className="eyebrow">Humidity</span>
          <strong>{day.humidity ?? "–"}%</strong>
        </div>
        <div>
          <span className="eyebrow">Wind</span>
          <strong>{day.wind} km/h</strong>
        </div>
      </div>

      {ok ? (
        <span className="chip chip--ink" style={{ alignSelf: "flex-start" }}>
          ✓ Favourable
        </span>
      ) : (
        <p className="hint" style={{ marginTop: 0 }}>
          Not ideal: {reasons.join(", ")}
        </p>
      )}

      {saved ? (
        <button className="btn btn-line btn--sm btn--block" disabled>
          ✓ In your calendar
        </button>
      ) : (
        <button
          className={`btn btn--sm btn--block ${ok ? "btn-ink" : "btn-line"}`}
          data-bs-toggle="modal"
          data-bs-target="#noteModal"
          onClick={() => onSave(day)}
        >
          Save this date
        </button>
      )}
    </div>
  );
};

export default ForecastDayCard;
