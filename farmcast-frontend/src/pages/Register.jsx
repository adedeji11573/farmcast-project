import { useFormik } from "formik";
import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as yup from "yup";
import api, { BASE_URL } from "../api/client";
import { saveSession, saveToken } from "../api/session";

const Register = () => {
  const [showPassword, setshowPassword] = useState(false);
  const [status, setstatus] = useState(null);

  const navigate = useNavigate();
  const redirectTimer = useRef(null);

  useEffect(() => () => clearTimeout(redirectTimer.current), []);

  const formik = useFormik({
    initialValues: {
      firstname: "",
      lastname: "",
      email: "",
      password: "",
      confirmpassword: "",
    },

    onSubmit: async (values, { resetForm }) => {
      setstatus(null);

      const payload = {
        firstname: values.firstname,
        lastname: values.lastname,
        email: values.email,
        password: values.password,
      };

      try {
        const response = await api.post("/register", payload);
        const { message, data } = response.data;

        console.log("registered", data);

        saveToken(data.token);
        saveSession(data);

        setstatus({
          ok: true,
          message: message || "user registered successfully",
        });
        resetForm();

        redirectTimer.current = setTimeout(() => navigate("/profile"), 1400);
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
      firstname: yup
        .string()
        .required("Firstname is required")
        .min(3, "Minimum Character is 3"),
      lastname: yup
        .string()
        .required("Lastname is required")
        .min(3, "Minimum Character is 3"),
      email: yup
        .string()
        .required("Email is required")
        .email("Invalid email address"),
      password: yup
        .string()
        .required("Password is required")
        .matches(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
          "Password to weak",
        ),
      confirmpassword: yup
        .string()
        .required("Confirm your password")
        .oneOf([yup.ref("password")], "Passwords do not match"),
    }),
  });

  const invalid = (name) => formik.touched[name] && formik.errors[name];

  const clearForm = () => {
    setstatus(null);
    formik.handleReset();
  };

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
          <p className="eyebrow">Create account</p>
          <h1 className="display" style={{ marginTop: 8 }}>
            Plan field work around the weather, not the other way round.
          </h1>
          <p className="lede" style={{ marginTop: 14 }}>
            Create a free account, pin your farm on the map and start saving the
            best days to plant, spray and harvest.
          </p>
        </div>

        <ul className="ladder">
          <li>
            <span className="n">01</span>
            <span className="lede">Create your farmer account</span>
          </li>
          <li>
            <span className="n">02</span>
            <span className="lede">Set your farm location</span>
          </li>
          <li>
            <span className="n">03</span>
            <span className="lede">Save favourable days with notes</span>
          </li>
        </ul>
      </aside>

      <section className="auth__panel">
        <div className="auth__form">
          <div className="page-head">
            <p className="eyebrow">Step 01 — Account</p>
            <h2 className="display" style={{ fontSize: 30 }}>
              Register
            </h2>
            <p className="meta" style={{ marginTop: 8 }}>
              Already have an account?{" "}
              <Link to={"/login"} style={{ textDecoration: "underline" }}>
                Log in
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
                    Next, let's set your farm location…
                  </>
                )}
              </span>
            </div>
          )}

          <div className="panel">
            <div className="panel__body">
              <div className="grid grid--2" style={{ gap: 0, columnGap: 16 }}>
                <label className="field">
                  <span className="field__label">
                    First name
                    {invalid("firstname") && (
                      <span className="mono">required</span>
                    )}
                  </span>
                  <input
                    type="text"
                    className={`input${invalid("firstname") ? " input--invalid" : ""}`}
                    placeholder="First name"
                    name="firstname"
                    value={formik.values.firstname}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    aria-invalid={invalid("firstname") ? "true" : "false"}
                  />
                  {invalid("firstname") && (
                    <small className="err">{formik.errors.firstname}</small>
                  )}
                </label>

                <label className="field">
                  <span className="field__label">
                    Last name
                    {invalid("lastname") && (
                      <span className="mono">required</span>
                    )}
                  </span>
                  <input
                    type="text"
                    className={`input${invalid("lastname") ? " input--invalid" : ""}`}
                    placeholder="Last name"
                    name="lastname"
                    value={formik.values.lastname}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    aria-invalid={invalid("lastname") ? "true" : "false"}
                  />
                  {invalid("lastname") && (
                    <small className="err">{formik.errors.lastname}</small>
                  )}
                </label>
              </div>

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

              <label className="field">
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
                {invalid("password") ? (
                  <small className="err">{formik.errors.password}</small>
                ) : (
                  <small className="hint">
                    8+ characters with upper, lower, number and symbol.
                  </small>
                )}
              </label>

              <label className="field" style={{ marginBottom: 0 }}>
                <span className="field__label">Confirm password</span>
                <input
                  type={showPassword ? "text" : "password"}
                  className={`input${invalid("confirmpassword") ? " input--invalid" : ""}`}
                  placeholder="••••••••"
                  name="confirmpassword"
                  value={formik.values.confirmpassword}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  aria-invalid={invalid("confirmpassword") ? "true" : "false"}
                />
                {invalid("confirmpassword") && (
                  <small className="err">{formik.errors.confirmpassword}</small>
                )}
              </label>
            </div>

            <div className="panel__foot">
              <button
                type="button"
                className="btn btn-line"
                onClick={clearForm}
                disabled={formik.isSubmitting}
              >
                Clear
              </button>
              <button
                type="submit"
                className="btn btn-ink"
                onClick={formik.handleSubmit}
                disabled={formik.isSubmitting}
              >
                {formik.isSubmitting ? "Creating account…" : "Create account"}
              </button>
            </div>
          </div>

          <p className="hint" style={{ marginTop: 14, textAlign: "center" }}>
            Weather data by Open-Meteo. Your notes stay private to your account.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Register;
