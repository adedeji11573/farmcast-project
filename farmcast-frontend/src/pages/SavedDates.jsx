import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import api, { BASE_URL } from "../api/client";
import { removeSavedDate, updateSavedDate } from "../redux/farmSlice";
import { compactDay, formatLong, isPast, nextDay } from "../api/dates";
import { describeCode } from "../api/weather";
import CalendarMonth from "../components/CalendarMonth";
import SavedDateCard from "../components/SavedDateCard";
import NoteModal from "../components/NoteModal";

const downloadIcs = (savedDates) => {
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//FarmCast//EN"];

  savedDates.forEach((saved) => {
    let details = "";
    if (saved.weather)
      details += `${describeCode(saved.weather.code).label}, ${saved.weather.tmin}-${saved.weather.tmax}°C, rain ${saved.weather.rainChance}%\\n`;
    if (saved.note) details += `Note: ${saved.note}`;

    lines.push(
      "BEGIN:VEVENT",
      `UID:${saved._id}@farmcast`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
      `DTSTART;VALUE=DATE:${compactDay(saved.date)}`,
      `DTEND;VALUE=DATE:${compactDay(nextDay(saved.date))}`,
      `SUMMARY:Farm day${saved.location ? ` - ${saved.location}` : ""}`,
      `DESCRIPTION:${details.replace(/,/g, "\\,").replace(/;/g, "\\;")}`,
      "END:VEVENT",
    );
  });
  lines.push("END:VCALENDAR");

  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "farm-dates.ics";
  link.click();
};

const SavedDates = () => {
  const savedDates = useSelector((state) => state.savedDates);
  const loaded = useSelector((state) => state.loaded);
  const dispatch = useDispatch();

  const [filter, setfilter] = useState("upcoming");
  const [editing, setediting] = useState(null);
  const [deletingId, setdeletingId] = useState(null);
  const [status, setstatus] = useState(null);

  const visible = savedDates.filter((d) =>
    filter === "all"
      ? true
      : filter === "past"
        ? isPast(d.date)
        : !isPast(d.date),
  );

  const saveNote = async (note) => {
    setstatus(null);
    try {
      const response = await api.patch(`/dates/${editing._id}`, { note });
      dispatch(updateSavedDate(response.data.data));
      setstatus({
        ok: true,
        message: `${formatLong(editing.date)} — ${response.data.message}`,
      });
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

  const deleteDate = async (saved) => {
    if (
      !window.confirm(`Remove ${formatLong(saved.date)} from your saved dates?`)
    )
      return;

    setstatus(null);
    setdeletingId(saved._id);
    try {
      const response = await api.delete(`/dates/${saved._id}`);
      dispatch(removeSavedDate(saved._id));
      setstatus({ ok: true, message: response.data.message });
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
    } finally {
      setdeletingId(null);
    }
  };

  const pickFromCalendar = (saved) => {
    setfilter("all");
    setTimeout(() => {
      document
        .getElementById(`saved-${saved._id}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 50);
  };

  return (
    <div className="page page--wide">
      <div
        className="page-head row row--between"
        style={{ alignItems: "flex-end" }}
      >
        <div>
          <p className="eyebrow">Calendar</p>
          <h1 className="display" style={{ fontSize: 30 }}>
            Saved dates
          </h1>
          <p className="lede">
            Every favourable day you picked, with the weather it was forecast to
            have and your notes.
          </p>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <button
            className="btn btn-line btn--sm"
            onClick={() => downloadIcs(savedDates)}
            disabled={savedDates.length === 0}
          >
            Export .ics
          </button>
          <Link to={"/forecast"} className="btn btn-ink btn--sm">
            + Save another date
          </Link>
        </div>
      </div>

      {status && (
        <div
          className={`notice ${status.ok ? "notice--ok" : "notice--bad"}`}
          role="status"
        >
          <span className="notice__tag">{status.ok ? "Done" : "Failed"}</span>
          <span>{status.message}</span>
        </div>
      )}

      <div className="split" style={{ gridTemplateColumns: "1fr 1.4fr" }}>
        <CalendarMonth savedDates={savedDates} onPick={pickFromCalendar} />

        <div className="panel">
          <div className="panel__head">
            <div className="seg">
              {["upcoming", "past", "all"].map((f) => (
                <button
                  key={f}
                  className={`btn btn--sm${filter === f ? " is-active" : ""}`}
                  onClick={() => setfilter(f)}
                  style={{ textTransform: "capitalize" }}
                >
                  {f}
                </button>
              ))}
            </div>
            <span className="chip">
              {visible.length} of {savedDates.length}
            </span>
          </div>

          {!loaded ? (
            <div className="panel__body">
              <div className="skeleton" style={{ height: 160 }} />
            </div>
          ) : visible.length === 0 ? (
            <div className="panel__body">
              <div className="empty" style={{ padding: "40px 20px" }}>
                <p className="eyebrow">Empty</p>
                <p style={{ marginTop: 8 }}>
                  {savedDates.length === 0
                    ? "You have not saved any dates yet."
                    : `No ${filter} dates.`}
                </p>
                <Link
                  to={"/forecast"}
                  className="btn btn-ink btn--sm"
                  style={{ marginTop: 16 }}
                >
                  Open the forecast
                </Link>
              </div>
            </div>
          ) : (
            <div className="list-flush">
              {visible.map((saved) => (
                <div id={`saved-${saved._id}`} key={saved._id}>
                  <SavedDateCard
                    saved={saved}
                    onEdit={setediting}
                    onDelete={deleteDate}
                    deleting={deletingId === saved._id}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <NoteModal
        formKey={editing?._id}
        title={editing?.note ? "Edit note" : "Add a note"}
        subtitle={editing ? formatLong(editing.date) : ""}
        initialNote={editing?.note}
        saveLabel="Save note"
        onSave={saveNote}
      />
    </div>
  );
};

export default SavedDates;
