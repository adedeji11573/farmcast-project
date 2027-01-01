import { useFormik } from "formik";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import api, { BASE_URL } from "../api/client";
import { searchPlaces } from "../api/weather";
import { setProfile } from "../redux/farmSlice";

const Profile = () => {
  const profile = useSelector((state) => state.profile);
  const savedCount = useSelector((state) => state.savedDates.length);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [query, setquery] = useState("");
  const [results, setresults] = useState([]);
  const [searching, setsearching] = useState(false);
  const [searchError, setsearchError] = useState(null);
  const [status, setstatus] = useState(null);

  const firstTime = profile && !profile.location;

  const formik = useFormik({
    enableReinitialize: true,

    initialValues: {
      farmname: profile?.farmname || "",
      location: profile?.location || null,
    },

    onSubmit: async (values) => {
      setstatus(null);

      try {
        const response = await api.put("/profile", values);
        const { message, data } = response.data;

        dispatch(setProfile(data));
        setstatus({ ok: true, message });

        if (firstTime) setTimeout(() => navigate("/dashboard"), 1200);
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
    },

    validationSchema: yup.object({
      farmname: yup
        .string()
        .required("Farm name is required")
        .min(2, "Minimum Character is 2"),
      location: yup.object().nullable().required("Pick your farm location"),
    }),
  });

  const invalid = (name) => formik.touched[name] && formik.errors[name];

  const search = async (e) => {
    e.preventDefault();
    if (query.trim().length < 2) return;

    setsearching(true);
    setsearchError(null);
    try {
      const places = await searchPlaces(query.trim());
      setresults(places);
      if (places.length === 0)
        setsearchError(
          `No place called "${query}" found. Try the nearest town.`,
        );
    } catch (error) {
      console.log(error);
      setsearchError("Search failed. Check your internet connection.");
    } finally {
      setsearching(false);
    }
  };

  const pickPlace = (place) => {
    formik.setFieldTouched("location", true, false);
    formik.setFieldValue("location", {
      name: place.name,
      region: place.region,
      country: place.country,
      latitude: place.latitude,
      longitude: place.longitude,
    });
  };

  const locateMe = () => {
    if (!navigator.geolocation) {
      setsearchError("Your browser cannot share its location.");
      return;
    }

    setsearching(true);
    setsearchError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setsearching(false);
        setresults([]);
        pickPlace({
          name: "My farm (GPS)",
          region: "",
          country: "",
          latitude: Number(position.coords.latitude.toFixed(4)),
          longitude: Number(position.coords.longitude.toFixed(4)),
        });
      },
      (error) => {
        console.log(error);
        setsearching(false);
        setsearchError(
          "Location permission was denied. Search for your town instead.",
        );
      },
    );
  };

  const loc = formik.values.location;
  const sameAsSaved =
    profile?.location &&
    loc &&
    profile.location.latitude === loc.latitude &&
    profile.location.longitude === loc.longitude;

  if (!profile) {
    return (
      <div className="page">
        <div className="skeleton" style={{ height: 140 }} />
        <div className="skeleton" style={{ height: 320, marginTop: 16 }} />
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-head">
        <p className="eyebrow">
          {firstTime ? "Step 02 — Farm location" : "Farmer"}
        </p>
        <h1 className="display" style={{ fontSize: 30 }}>
          Farm profile
        </h1>
        <p className="lede">
          {firstTime
            ? "Almost there. Tell us where your farm is and every forecast will be for that spot."
            : "Your details and the location every forecast is based on. Moved fields? Update it anytime."}
        </p>
      </div>

      <div className="panel">
        <div className="panel__head">
          <span className="eyebrow">Identity</span>
          <span className="chip">{savedCount} saved dates</span>
        </div>
        <div className="panel__body">
          <div className="row" style={{ gap: 18 }}>
            <span className="avatar avatar--lg">
              {profile.firstname?.charAt(0)}
              {profile.lastname?.charAt(0)}
            </span>
            <div>
              <h2 className="title" style={{ fontSize: 24 }}>
                {profile.firstname} {profile.lastname}
              </h2>
              <p className="mono" style={{ color: "var(--muted)" }}>
                {profile.email}
              </p>
              {profile.location && (
                <p className="meta" style={{ marginTop: 4 }}>
                  ⌖ {profile.farmname ? `${profile.farmname} — ` : ""}
                  {profile.location.name}
                  {profile.location.country && `, ${profile.location.country}`}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <hr className="rule" />

      {status && (
        <div
          className={`notice ${status.ok ? "notice--ok" : "notice--bad"}`}
          role="status"
        >
          <span className="notice__tag">{status.ok ? "Done" : "Failed"}</span>
          <span>
            {status.message}
            {status.ok && firstTime && (
              <>
                <br />
                Opening your dashboard…
              </>
            )}
          </span>
        </div>
      )}

      <div className="panel">
        <div className="panel__head">
          <span className="eyebrow">Farm details</span>
          {loc && (
            <span className="chip">
              {loc.latitude.toFixed(2)}, {loc.longitude.toFixed(2)}
            </span>
          )}
        </div>

        <div className="panel__body">
          <label className="field">
            <span className="field__label">Farm name</span>
            <input
              type="text"
              className={`input${invalid("farmname") ? " input--invalid" : ""}`}
              placeholder="e.g. Green Acres"
              name="farmname"
              value={formik.values.farmname}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              aria-invalid={invalid("farmname") ? "true" : "false"}
            />
            {invalid("farmname") && (
              <small className="err">{formik.errors.farmname}</small>
            )}
          </label>

          <div className="field" style={{ marginBottom: 0 }}>
            <span className="field__label">
              Farm location
              <button
                type="button"
                className="btn btn-ghost btn--sm"
                onClick={locateMe}
                disabled={searching}
              >
                ⌖ Use my GPS
              </button>
            </span>

            <form
              className="row"
              style={{ flexWrap: "nowrap" }}
              onSubmit={search}
            >
              <input
                type="text"
                className="input"
                placeholder="Search your town or village, e.g. Ibadan"
                value={query}
                onChange={(e) => setquery(e.target.value)}
              />
              <button
                type="submit"
                className="btn btn-line"
                disabled={searching || query.trim().length < 2}
              >
                {searching ? "…" : "Search"}
              </button>
            </form>

            {searchError && <small className="err">{searchError}</small>}

            {results.length > 0 && (
              <div className="stack" style={{ gap: 6, marginTop: 10 }}>
                {results.map((place) => (
                  <button
                    type="button"
                    key={place.id}
                    className={`place${loc?.latitude === place.latitude && loc?.longitude === place.longitude ? " place--active" : ""}`}
                    onClick={() => pickPlace(place)}
                  >
                    <strong>{place.name}</strong>
                    <span className="meta">
                      {" "}
                      ·{" "}
                      {[place.region, place.country].filter(Boolean).join(", ")}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {loc ? (
              <div className="tile" style={{ marginTop: 12 }}>
                <div className="row row--between">
                  <div>
                    <p className="eyebrow">
                      {sameAsSaved
                        ? "Current farm location"
                        : "New location — not saved yet"}
                    </p>
                    <p style={{ fontWeight: 600, marginTop: 4 }}>
                      {loc.name}
                      {loc.region && `, ${loc.region}`}
                      {loc.country && `, ${loc.country}`}
                    </p>
                  </div>
                  {!sameAsSaved && (
                    <span className="chip chip--ink">Unsaved</span>
                  )}
                </div>
              </div>
            ) : (
              invalid("location") && (
                <small className="err">{formik.errors.location}</small>
              )
            )}
          </div>
        </div>

        <div className="panel__foot">
          <button
            type="button"
            className="btn btn-line"
            onClick={() => {
              formik.resetForm();
              setresults([]);
              setstatus(null);
            }}
            disabled={formik.isSubmitting || !formik.dirty}
          >
            Undo changes
          </button>
          <button
            type="submit"
            className="btn btn-ink"
            onClick={formik.handleSubmit}
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? "Saving…" : "Save farm details"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
