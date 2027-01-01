import React from "react";
import { describeCode } from "../api/weather";
import {
  compactDay,
  dayNumber,
  formatLong,
  isPast,
  monthShort,
  nextDay,
} from "../api/dates";

const googleCalendarLink = (saved) => {
  const w = saved.weather;
  let details = "";
  if (w)
    details += `${describeCode(w.code).label}, ${w.tmin}°–${w.tmax}°C, rain ${w.rainChance}%, wind ${w.wind} km/h\n`;
  if (saved.note) details += `Note: ${saved.note}`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Farm day${saved.location ? ` — ${saved.location}` : ""}`,
    dates: `${compactDay(saved.date)}/${compactDay(nextDay(saved.date))}`,
    details,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

const SavedDateCard = ({
  saved,
  onEdit,
  onDelete,
  deleting,
  compact = false,
}) => {
  const past = isPast(saved.date);
  const w = saved.weather;

  return (
    <div
      className="saved-item"
      style={{ padding: compact ? "14px 0" : "18px 20px" }}
    >
      <div className={`datebox${past ? " datebox--past" : ""}`}>
        <span className="eyebrow">{monthShort(saved.date)}</span>
        <div className="datebox__day">{dayNumber(saved.date)}</div>
      </div>

      <div style={{ minWidth: 0 }}>
        <div className="row" style={{ gap: 8 }}>
          <h3 className="card-title" style={{ fontSize: 15 }}>
            {formatLong(saved.date)}
          </h3>
          {past && <span className="chip">past</span>}
        </div>

        {w && (
          <p className="meta" style={{ marginTop: 2 }}>
            {describeCode(w.code).icon} {describeCode(w.code).label} · {w.tmin}
            °–{w.tmax}° · rain {w.rainChance}% · wind {w.wind} km/h · humidity{" "}
            {w.humidity ?? "–"}%
          </p>
        )}

        {saved.note ? (
          <p className="note" style={{ marginTop: 8 }}>
            {saved.note}
          </p>
        ) : (
          !compact && <p className="hint">No note yet.</p>
        )}
      </div>

      {!compact && (
        <div className="row" style={{ gap: 6, justifyContent: "flex-end" }}>
          <a
            className="btn btn-ghost btn--sm"
            href={googleCalendarLink(saved)}
            target="_blank"
            rel="noreferrer"
          >
            + Google Calendar
          </a>
          <button
            className="btn btn-line btn--sm"
            data-bs-toggle="modal"
            data-bs-target="#noteModal"
            onClick={() => onEdit(saved)}
          >
            {saved.note ? "Edit note" : "Add note"}
          </button>
          <button
            className="btn btn-danger btn--sm"
            onClick={() => onDelete(saved)}
            disabled={deleting}
          >
            {deleting ? "Deleting…" : "Delete"}
          </button>
        </div>
      )}
    </div>
  );
};

export default SavedDateCard;
