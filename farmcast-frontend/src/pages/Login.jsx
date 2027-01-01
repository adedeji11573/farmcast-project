import { useFormik } from "formik";
import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as yup from "yup";
import api, { BASE_URL } from "../api/client";
import { saveSession, saveToken } from "../api/session";

const Login = () => {
  const [showPassword, setshowPassword] = useState(false);
  const [status, setstatus] = useState(null);

  const navigate = useNavigate();
  const redirectTimer = useRef(null);

  useEffect(() => () => clearTimeout(redirectTimer.current), []);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    onSubmit: async (values) => {
      setstatus(null);

      try {
        const response = await api.post("/login", values);
        const { message, data } = response.data;

        console.log("logged in", data);

        saveToken(data.token);
        saveSession(data);

        setstatus({ ok: true, message: message || "User log in successful" });

        redirectTimer.current = setTimeout(() => navigate("/dashboard"), 1400);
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
      email: yup
        .string()
        .required("Email is required")
        .email("Invalid email address"),
      password: yup.string().required("Password is required"),
    }),
  });

  const invalid = (name) => formik.touched[name] && formik.errors[name];

  return (
    <div className="auth">
      <aside className="auth__aside">
        <div className="brand">
          <span className="brand__mark">F</span>
          <span className="brand__word" style={{ color: "inherit" }}>
            FarmCast
          </span>
        </div>

        <div>
          <p className="eyebrow">Welcome back</p>
          <h1 className="display" style={{ marginTop: 8 }}>
            See what the sky is planning for your farm.
          </h1>
          <p className="lede" style={{ marginTop: 14 }}>
            Live weather, a 7-day forecast and every good field day you have
            saved — in one place.
          </p>
        </div>
      </aside>

      <section className="auth__panel">
        <div className="auth__form">
          <div className="page-head">
            <p className="eyebrow">Authentication</p>
            <h2 className="display" style={{ fontSize: 30 }}>
              Log in
            </h2>
            <p className="meta" style={{ marginTop: 8 }}>
              New here?{" "}
              <Link to={"/register"} style={{ textDecoration: "underline" }}>
                Create a farmer account
              </Link>
            </p>
          </div>

          {status && (
            <div
              className={`notice ${status.ok ? "notice--ok" : "notice--bad"}`}
              role="status"
            >
              <span className="notice__tag">
                {status.ok ? "Done" : "Failed"}
              </span>
              <span>
                {status.message}
                {status.ok && (
                  <>
                    <br />
                    Taking you to your dashboard…
                  </>
                )}
              </span>
            </div>
          )}

          <div className="panel">
            <div className="panel__body">
              <label className="field">
                <span className="field__label">Email address</span>
                <input
                  type="text"
                  className={`input${invalid("email") ? " input--invalid" : ""}`}
                  placeholder="you@example.com"
                  name="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  aria-invalid={invalid("email") ? "true" : "false"}
                />
                {invalid("email") && (
                  <small className="err">{formik.errors.email}</small>
                )}
              </label>

              <label className="field" style={{ marginBottom: 0 }}>
                <span className="field__label">
                  Password
                  <button
                    type="button"
                    className="btn btn-ghost btn--sm"
                    onClick={() => setshowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  className={`input${invalid("password") ? " input--invalid" : ""}`}
                  placeholder="••••••••"
                  name="password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  aria-invalid={invalid("password") ? "true" : "false"}
                />
                {invalid("password") && (
                  <small className="err">{formik.errors.password}</small>
                )}
              </label>
            </div>

            <div className="panel__foot">
              <button
                type="submit"
                className="btn btn-ink btn--block"
                onClick={formik.handleSubmit}
                disabled={formik.isSubmitting}
              >
                {formik.isSubmitting ? "Signing in…" : "Continue"}
              </button>
            </div>
          </div>

          <div className="divider">
            <span className="eyebrow">or</span>
          </div>

          <Link to={"/register"} className="btn btn-line btn--block">
            Register as a new farmer
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Login;
