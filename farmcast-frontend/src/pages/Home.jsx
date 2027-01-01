import React from "react";
import { Link } from "react-router-dom";

const Home = ({ token }) => {
  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Weather for farmers</p>
        <h1 className="display">
          Know the right day to plant, spray and harvest.
        </h1>
        <p className="lede">
          FarmCast reads the forecast for your exact farm, flags the days that
          are good for field work, and keeps the ones you pick in a calendar
          with your own notes.
        </p>

        <div className="row" style={{ marginTop: 24 }}>
          {token ? (
            <>
              <Link to={"/dashboard"} className="btn btn-ink">
                Open dashboard
              </Link>
              <Link to={"/forecast"} className="btn btn-line">
                7-day forecast
              </Link>
            </>
          ) : (
            <>
              <Link to={"/register"} className="btn btn-ink">
                Create a farmer account
              </Link>
              <Link to={"/login"} className="btn btn-line">
                Log in
              </Link>
            </>
          )}
        </div>
      </header>

      <hr className="rule" />

      <div className="grid grid--auto">
        <div className="tile">
          <p className="eyebrow">01</p>
          <h2 className="title" style={{ marginTop: 10 }}>
            Live weather
          </h2>
          <p className="meta" style={{ marginTop: 6 }}>
            Temperature, humidity, wind and rain right now at your farm.
          </p>
        </div>

        <div className="tile">
          <p className="eyebrow">02</p>
          <h2 className="title" style={{ marginTop: 10 }}>
            7-day forecast
          </h2>
          <p className="meta" style={{ marginTop: 6 }}>
            Highs, lows, rain chance and wind for the week, with favourable days
            marked.
          </p>
        </div>

        <div className="tile">
          <p className="eyebrow">03</p>
          <h2 className="title" style={{ marginTop: 10 }}>
            Saved dates
          </h2>
          <p className="meta" style={{ marginTop: 6 }}>
            Save good days to your calendar, add notes, delete them when done.
          </p>
        </div>

        <div className="tile">
          <p className="eyebrow">04</p>
          <h2 className="title" style={{ marginTop: 10 }}>
            Your farm, anywhere
          </h2>
          <p className="meta" style={{ marginTop: 6 }}>
            Search a town or use GPS — update your farm location whenever you
            move.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
