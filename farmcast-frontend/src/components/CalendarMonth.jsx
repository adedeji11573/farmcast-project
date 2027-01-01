import React, { useState } from "react";
import { toIsoDay, todayIso } from "../api/dates";

const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const CalendarMonth = ({ savedDates, onPick }) => {
  const now = new Date();
  const [month, setmonth] = useState(
    new Date(now.getFullYear(), now.getMonth(), 1),
  );

  const year = month.getFullYear();
  const m = month.getMonth();
  const daysInMonth = new Date(year, m + 1, 0).getDate();
  const offset = (month.getDay() + 6) % 7;

  const savedByDay = {};
  savedDates.forEach((d) => {
    savedByDay[d.date] = d;
  });

  const cells = [];
  for (let i = 0; i < offset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++)
    cells.push(toIsoDay(new Date(year, m, d)));

  const savedThisMonth = cells.filter((c) => c && savedByDay[c]).length;

  return (
    <div className="panel">
      <div className="panel__head">
        <div>
          <span className="eyebrow">Calendar</span>
          <h3 className="title" style={{ marginTop: 2 }}>
            {month.toLocaleDateString("en-GB", {
              month: "long",
              year: "numeric",
            })}
          </h3>
        </div>
        <div className="row" style={{ gap: 6 }}>
          <span className="chip">{savedThisMonth} saved</span>
          <div className="seg">
            <button
              className="btn btn--sm"
              onClick={() => setmonth(new Date(year, m - 1, 1))}
              aria-label="Previous month"
            >
              ‹
            </button>
            <button
              className="btn btn--sm"
              onClick={() =>
                setmonth(new Date(now.getFullYear(), now.getMonth(), 1))
              }
            >
              Today
            </button>
            <button
              className="btn btn--sm"
              onClick={() => setmonth(new Date(year, m + 1, 1))}
              aria-label="Next month"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      <div className="panel__body">
        <div className="cal">
          {DOW.map((d) => (
            <div className="cal__dow" key={d}>
              {d}
            </div>
          ))}

          {cells.map((iso, index) => {
            if (!iso)
              return (
                <div className="cal__cell cal__cell--blank" key={`b${index}`} />
              );

            const saved = savedByDay[iso];
            const classes = [
              "cal__cell",
              saved ? "cal__cell--saved" : "",
              iso === todayIso() ? "cal__cell--today" : "",
            ].join(" ");

            return saved ? (
              <button
                key={iso}
                className={classes}
                style={{ font: "inherit" }}
                title={saved.note || "Saved date"}
                onClick={() => onPick(saved)}
              >
                {Number(iso.slice(8))}
              </button>
            ) : (
              <div key={iso} className={classes}>
                {Number(iso.slice(8))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CalendarMonth;
